// Renders the Google Business Profile reviews block on the homepage.
//
// The section starts hidden in the HTML and only appears when the reviews
// function returns real review data. Nothing here writes a testimonial: the
// author, rating and text come from Google as-is, so the page cannot show a
// review that Google does not have.
(() => {
  const root = document.querySelector("[data-google-reviews]");
  if (!root) return;

  const summary = root.querySelector("[data-reviews-summary]");
  const list = root.querySelector("[data-reviews-list]");
  const allLink = root.querySelector("[data-reviews-all]");
  const fallbackProfile = "https://g.page/r/Cd1IFJTvW_XIEB0/";

  const label = (node, en, hi) => {
    node.dataset.en = en;
    node.dataset.hi = hi;
    node.textContent = document.documentElement.lang === "hi" ? hi : en;
    return node;
  };

  const safeHttps = (value) => {
    try {
      return new URL(value).protocol === "https:" ? value : null;
    } catch {
      return null;
    }
  };

  function starLine(rating, className) {
    const filled = Math.max(0, Math.min(5, Math.round(rating || 0)));
    const stars = document.createElement("span");
    stars.className = className;
    stars.setAttribute("role", "img");
    stars.setAttribute("aria-label", `${filled} out of 5 stars`);
    stars.textContent = `${"★".repeat(filled)}${"☆".repeat(5 - filled)}`;
    return stars;
  }

  function renderSummary(place) {
    if (!place || !place.rating || !place.total) return;
    const rating = document.createElement("strong");
    rating.className = "reviews-score";
    rating.textContent = place.rating.toFixed(1);

    const count = document.createElement("span");
    count.className = "reviews-count";
    label(
      count,
      `from ${place.total.toLocaleString("en-IN")} Google reviews`,
      `${place.total.toLocaleString("en-IN")} Google समीक्षाओं से`,
    );

    summary.append(rating, starLine(place.rating, "reviews-stars"), count);
    summary.hidden = false;
  }

  function renderReview(review) {
    const card = document.createElement("article");
    card.className = "review-card";

    const head = document.createElement("div");
    head.className = "review-head";

    const photoUrl = safeHttps(review.photo);
    if (photoUrl) {
      const photo = document.createElement("img");
      photo.className = "review-photo";
      photo.src = photoUrl;
      photo.alt = "";
      photo.width = 36;
      photo.height = 36;
      photo.loading = "lazy";
      photo.referrerPolicy = "no-referrer";
      head.append(photo);
    }

    const who = document.createElement("div");
    who.className = "review-who";
    const name = document.createElement("span");
    name.className = "review-author";
    name.textContent = review.author;
    const authorUrl = safeHttps(review.authorUrl);
    if (authorUrl) {
      const authorLink = document.createElement("a");
      authorLink.href = authorUrl;
      authorLink.target = "_blank";
      authorLink.rel = "noopener noreferrer";
      authorLink.append(name);
      who.append(authorLink);
    } else {
      who.append(name);
    }
    if (review.relativeTime) {
      const when = document.createElement("span");
      when.className = "review-when";
      when.textContent = review.relativeTime;
      who.append(when);
    }
    head.append(who);
    card.append(head, starLine(review.rating, "review-stars"));

    if (review.text) {
      const body = document.createElement("p");
      body.className = "review-text";
      body.textContent = review.text;
      card.append(body);
    }

    const url = safeHttps(review.url);
    if (url) {
      const source = document.createElement("a");
      source.className = "review-source";
      source.href = url;
      source.target = "_blank";
      source.rel = "noopener noreferrer";
      label(source, "View on Google ↗", "Google पर देखें ↗");
      card.append(source);
    }

    return card;
  }

  function render(payload) {
    const reviews = Array.isArray(payload.reviews) ? payload.reviews : [];
    if (!reviews.length) return;

    renderSummary(payload.place);
    for (const review of reviews) list.append(renderReview(review));

    if (allLink) {
      const profile = safeHttps(payload.place?.url) || payload.place?.url || fallbackProfile;
      allLink.href = profile;
      label(
        allLink,
        "Read every review on Google ↗",
        "Google पर सभी समीक्षाएँ पढ़ें ↗",
      );
    }

    root.hidden = false;
    root.removeAttribute("aria-busy");
  }

  async function load() {
    try {
      const response = await fetch("/.netlify/functions/reviews", {
        headers: { accept: "application/json" },
      });
      if (!response.ok) return;
      render(await response.json());
    } catch {
      // Keep the section hidden when the request fails.
    }
  }

  if (root.hasAttribute("hidden")) {
    root.setAttribute("aria-busy", "true");
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(load, { timeout: 2500 });
    } else {
      window.setTimeout(load, 400);
    }
  }
})();
