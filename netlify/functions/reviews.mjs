// Serves the Google Business Profile rating and its most relevant reviews so
// the homepage can show genuine customer feedback.
//
// The data comes from the Google Places API and is never written by hand, so
// the site cannot drift into invented testimonials. When the API is not
// configured, or Google does not answer in time, the function returns an empty
// list and the homepage keeps the reviews section hidden.
const fields = ["displayName", "rating", "userRatingCount", "googleMapsUri", "reviews"];
const fieldMask = fields.join(",");
const profileUrl = "https://g.page/r/Cd1IFJTvW_XIEB0/";

const headers = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
  "netlify-cdn-cache-control": "public, s-maxage=3600, stale-while-revalidate=86400",
  "x-content-type-options": "nosniff",
};

const reply = (status, body, extra = {}) =>
  new Response(JSON.stringify(body), { status, headers: { ...headers, ...extra } });

const placeId = () =>
  (process.env.GOOGLE_PLACE_ID || process.env.GOOGLE_MAPS_PLACE_ID || "")
    .trim()
    .replace(/^places\//, "");

const text = (value) => (typeof value === "string" ? value.trim() : "");

function reviewFrom(review, placeUrl) {
  const author = review?.authorAttribution ?? {};
  return {
    author: text(author.displayName) || "Google user",
    authorUrl: text(author.uri) || null,
    photo: text(author.photoUri) || null,
    rating: Number(review?.rating) || 0,
    text: text(review?.text?.text),
    relativeTime: text(review?.relativePublishTimeDescription),
    url: text(review?.googleMapsUri) || placeUrl,
  };
}

export default async (request) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return reply(405, { error: "method_not_allowed" }, { allow: "GET, HEAD", "cache-control": "no-store" });
  }

  const key = process.env.GOOGLE_PLACES_API_KEY || process.env.GOOGLE_MAPS_API_KEY || "";
  const id = placeId();
  if (!key || !id) {
    return reply(200, { configured: false, place: null, reviews: [] });
  }

  let data;
  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(id)}`,
      {
        headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": fieldMask },
        signal: AbortSignal.timeout(6000),
      },
    );
    if (!response.ok) throw new Error(`places_status_${response.status}`);
    data = await response.json();
  } catch {
    // An uncached empty answer lets the next visit try again rather than
    // pinning a blank block at the CDN for an hour.
    return reply(200, { configured: true, place: null, reviews: [] }, { "cache-control": "no-store" });
  }

  const placeUrl = text(data?.googleMapsUri) || profileUrl;
  const rating = Number(data?.rating);
  const total = Number(data?.userRatingCount);
  const place = {
    name: text(data?.displayName?.text),
    rating: Number.isFinite(rating) ? rating : null,
    total: Number.isFinite(total) ? total : null,
    url: placeUrl,
  };
  const reviews = Array.isArray(data?.reviews)
    ? data.reviews.slice(0, 5).map((review) => reviewFrom(review, placeUrl))
    : [];

  // Google picks which five reviews come back; the page must not filter or
  // reorder them by rating.
  return reply(200, { configured: true, place, reviews });
};
