# DSC India

A lightweight static website for an authorised DSC dealer and reseller, selling
Digital Signature Certificate options from SpeedSign, PantaSign, Care4Sign and
ProDigiSign. Every order and enquiry link opens WhatsApp at the dedicated number
in `app.js`. The site does not collect or store PAN, KYC PINs, OTPs, identity
documents or payment details.

The official Controller of Certifying Authorities licensed-CA directory page
lists all four names and links to their disclosure records. The website links to
those records so visitors can verify the published information; check the
official records for current status and details.

## Preview locally

From this directory, run
`SITE_URL=https://dscindia.example CONTEXT=production node scripts/build.mjs`
to generate the static site in `dist/`; replace the example URL for a local
preview. `CONTEXT=production` keeps the built pages indexable; without it the
build injects `noindex` so a branch or preview build cannot be indexed. Then
serve `dist/` with `python3 -m http.server 8000 --directory dist`.
There are no third-party runtime or build dependencies. The quick order page at
`order.html` is a static, deterministic price builder in plain JavaScript: the
total updates from the selected product, provider, validity, token and quantity,
then hands the exact selection to WhatsApp. `prices.js` is the canonical price
catalog for that builder; the published tables on `dsc-price-in-india.html` must
match it, and `scripts/test-site.mjs` fails if they drift. The same catalog
powers `cart.js` (browser-local selection and WhatsApp checkout), the homepage
quick price check, and the one-click `quick-quote.js` dialog; all four must use
the shared `quote()` helper rather than recalculating totals.
Run `node --test scripts/test-site.mjs scripts/test-chatbot.mjs scripts/test-language.mjs`
after a production-context build to check canonical URLs, unique metadata,
structured data, sitemap coverage, internal links, prices, language behaviour
and chatbot behaviour. `cart.html` is intentionally `noindex` and excluded from
the sitemap.

Business-service pages are generated from `scripts/service-pages.mjs`: each
entry supplies the scope, process, documents, limits, official source, FAQs and
related links, and `servicePage()` renders the page and its `Service` and
`FAQPage` structured data. Add or edit a service there, keep `services.html`
cards in sync, and the build adds the page to `dist/` and `sitemap.xml`. The
copy must keep saying who decides: the authority, certification body or software
publisher, not this site. Do not add a guarantee, ranking or a fixed timeline
that the named authority controls.

## Deploy on Netlify

The repository includes `netlify.toml` to build and publish `dist/`. Netlify
builds the site with `https://dsc-india.netlify.app` as its canonical origin.
If you later connect a registered custom domain, change `SITE_URL` in
`netlify.toml` to that HTTPS origin and redeploy so canonical metadata and the
sitemap use the primary domain.

The DSC chatbot runs in `netlify/functions/chat.mjs`. Reviewed answers for common portal, price, token, renewal and bulk questions are served first from the function's stored source catalog; those answers do not call an AI provider. When no stored answer matches, the function uses Numes' `deepseek/deepseek-v4.1-flash:free` as the primary model and Gemini 3.5 Flash-Lite as fallback. Add `NUMES_API_KEY` and `GEMINI_API_KEY` as Netlify site environment variables; both are used only by the server-side function. Free Numes model requests require a verified Numes account email. Responses identify the selected route in `x-dsc-ai-provider` and the Numes result as `used`, `no_usable_response`, or `not_configured` in `x-dsc-ai-numes-status`; Numes answers also include the returned model and upstream endpoint in `x-dsc-ai-model` and `x-dsc-ai-upstream-provider`. The GitHub Actions secret used by the metadata workflow is not automatically available to Netlify. The Numes key is not needed in GitHub because no repository workflow calls Numes. Never put either key in site files or browser code.

Numes' `:free` qualifier routes only to zero-priced endpoints and does not fall back to paid endpoints, but free endpoints have separate rate limits and may be unavailable. If a question does not match a stored answer and the Numes request fails, or its response is malformed or cannot be validated against approved sources, the chatbot tries Gemini. If neither model is available, a built-in index of this website's own guides answers common questions, so the widget never dead-ends on a 502. Gemini usage is quota-limited, so unlimited use is not available. The function limits request and reply sizes, uses a fixed source catalog, and does not store conversation transcripts. Visitor messages that are not answered from stored knowledge go to Numes first and may also go to Google Gemini, as explained in the privacy notice. After adding or rotating a variable, trigger a new production deploy for the function to receive it. The bilingual widget offers common DSC questions and opens automatically once after eight seconds per browser tab session; visitors can close it and reopen it from the launcher. On small screens the panel uses a near-full-screen sheet with a scroll lock and safe-area padding.

To show the Google Business Profile rating and reviews on the homepage, add `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` as Netlify environment variables. The homepage asks `netlify/functions/reviews.mjs`, which requests public review data from the Google Places API. Google returns up to five reviews and decides which ones; the page shows every review it receives, without editing or choosing by rating, and links to the full profile. Without both variables, or if Google does not answer, the reviews block stays hidden and nothing else changes. The key needs the Places API enabled and billing on the Google Cloud project. Restrict it to the Places API only, and do not restrict it to website referrers, because the request comes from the Netlify function rather than the visitor's browser. Leave the call volume low: the function response is cached for one hour at the CDN. Never put the key in site files or browser code. Reviews should stay a trust signal only. Do not add Review or AggregateRating structured data for the site's own business: Google does not use self-serving review markup for rich results, and it can create a policy risk.

To suggest official pages with a question, add `GOOGLE_CSE_KEY` and `GOOGLE_CSE_ID` from a Google Programmable Search Engine as Netlify environment variables. The function sends only the visitor's current question to the Google Custom Search JSON API, keeps results on this site or on allowlisted official domains (`.gov.in`, `.nic.in`, `cca.gov.in` and similar), marks them as official, and never shows other domains. Without those variables, no question is sent to Google: the chatbot shows its curated site links plus a normal Google search link that opens only when the visitor clicks it. The WhatsApp button is always available with the question prefilled.

## Before publishing

- Confirm the legal business name and contact details are correct, and review
  the privacy notice before publication.
- Confirm each provider relationship and any permission needed for names or logos.
- The build generates absolute canonical URLs, an XML sitemap and a sitemap
  reference in `robots.txt` from `SITE_URL`. Netlify deploy previews and local
  builds are marked `noindex`; the production context is indexable.
- The chatbot provides source-linked, limited DSC guidance; it cannot verify
  live portal requirements or guarantee that every question is answerable.
  Unsupported questions fall back to WhatsApp.
- Check the current licensed Certifying Authority and product details with the
  official Controller of Certifying Authorities and each provider. Do not publish
  unverified pricing, issuance, eligibility, turnaround or ranking claims.
- The price page lists four providers' published GST-inclusive certificate rates
  checked on 6 December 2026, plus a ₹350 Precision or mToken and ₹100 all-India
  courier. Re-check the linked provider pages and update `prices.js`, the price
  table and the "checked on" date before changing any figure. Certificate
  discounts are 10% for 2–5 certificates, 15% for 6–10 and 20% for 11 or more,
  applied to the certificate subtotal only; tokens and courier are never
  discounted. One token can store up to five certificates where the issuer and
  portal allow it, so certificate and token quantities are entered separately.
  10 or more certificates opens the bulk form automatically. Do not invent any
  other discount.
- The order page does not take payment and does not collect identity data. It
  only prepares a WhatsApp message. Keep it that way unless a properly reviewed
  payment and privacy flow is added.
- Publish only after reviewing the copy, Hindi translation and provider terms.

## Free discovery and updates

After launch, verify the site in Google Search Console and Bing Webmaster Tools,
submit its sitemap, and keep the sitemap and page content current. Create a
Google Business Profile only if the business meets Google's current eligibility
rules for staffed locations or in-person service areas. Directory listings and
indexing are not guaranteed and may require independent verification.

The operator confirms online WhatsApp enquiries across India and in-person
appointments at a home-based Gorakhpur location with permanent business signage
and staff available to receive customers. Do not publish the private street
address on this website without explicit instruction. Keep Google Business
Profile details accurate: the listed address must be the genuine customer-facing
location. Google says businesses that operate only by appointment shouldn't
set regular hours. Review Google's current eligibility and address rules before
making profile changes. Search visibility and ranking are not guaranteed.

The weekly AI SEO workflow may automatically update only the English page
titles and meta descriptions in the public guide and content pages. It uses
Google's Gemini API and the public text already in those pages; it does not
read Search Console performance data, edit article body text, change prices or
provider claims, or submit listings. The workflow rejects out-of-range text and
obvious unsupported promotional claims before committing changes. Search
rankings and indexing are not guaranteed. Add `GEMINI_API_KEY` as a GitHub
Actions repository secret to enable it; never put the key in site files or
browser code. Google's current Gemini free tier has usage limits and may use
submitted content to improve its products, so this workflow must never send
customer data. Review the current [Gemini API pricing and data terms](https://ai.google.dev/gemini-api/docs/pricing)
before enabling the key.

Do not automate third-party directory submissions, create fake
locations/reviews, publish unsupported claims, or send customer identity data
to AI services. AI-generated page copy beyond the limited metadata update
continues to require human review before publication.

## Search and competitor research notes

The site structure uses common helpful patterns visible on provider websites:
plain-language use cases, a clear application checklist, process expectations,
and issuer verification links. Current examples reviewed include
[eMudhra Digital](https://emudhradigital.com/),
[Certificate.Digital](https://www.certificate.digital/),
[DSC.net.in](https://dsc.net.in/), [SignX](https://www.signxca.com/) and
[IDSign CA](https://www.idsignca.com/). Copy and layout are original; provider
claims, prices, testimonials and turnaround promises have not been copied.
Search-result pages available for this review were inconsistent, so this is not
a verified ranking or traffic report.

City pages are generated from `scripts/cities.mjs`, not copied from a
competitor. Each one names the real service model: online enquiries across
India, in-person help in Gorakhpur by appointment only, and no claimed office in
the target city. The page template repeats the same price and process facts as
the main site, so a city page cannot drift into a fake local branch, invented
review or unsupported delivery promise. Add a city only when the page can say
something true and useful for that place. `dsc-near-me.html` is the hub and
explains how to verify a local DSC seller.

Use the same rule for Google Business Profiles: eligibility and business details
must match Google's current policies and the actual operation. Competitor
content is used as a topic map only. `dsc-blog.html` links the original guides
this site has published, and each factual claim should link to the portal,
Certifying Authority or standard body that controls it.
