# DSC India

A lightweight static enquiry website for Digital Signature Certificate options
from SpeedSign, PantaSign, Care4Sign and ProDigiSign. Every enquiry link opens
WhatsApp at the dedicated number in `app.js`. The site does not collect or store
PAN, KYC PINs, OTPs, identity documents or payment details.

The official Controller of Certifying Authorities licensed-CA directory page
lists all four names and links to their disclosure records. The website links to
those records so visitors can verify the published information; check the
official records for current status and details.

## Preview locally

From this directory, run `SITE_URL=https://dscindia.example node scripts/build.mjs`
to generate the static site in `dist/`; replace the example URL for a local
preview. Then serve `dist/` with `python3 -m http.server 8000 --directory dist`.
There are no third-party runtime or build dependencies.

## Deploy on Netlify

The repository includes `netlify.toml` to build and publish `dist/`. Netlify
provides a deployment URL for canonical metadata and the sitemap; configure the
registered production domain as the site's primary URL (or set `SITE_URL`) so
production canonical URLs and sitemap entries use that domain.

## Before publishing

- Confirm the legal business name and contact details are correct, and review
  the privacy notice before publication.
- Confirm each provider relationship and any permission needed for names or logos.
- The build generates absolute canonical URLs, an XML sitemap and a sitemap
  reference in `robots.txt` from `SITE_URL` or Netlify's primary site URL. Netlify
  deploy previews and local builds are marked `noindex`; the production context
  is indexable.
- Check the current licensed Certifying Authority and product details with the
  official Controller of Certifying Authorities and each provider. Do not publish
  unverified pricing, issuance, eligibility, turnaround or ranking claims.
- Publish only after reviewing the copy, Hindi translation and provider terms.

## Free discovery and updates

After launch, verify the site in Google Search Console and Bing Webmaster Tools,
submit its sitemap, and keep the sitemap and page content current. Create a
Google Business Profile only if the business meets Google's current eligibility
rules for staffed locations or in-person service areas. Directory listings and
indexing are not guaranteed and may require independent verification.

Use AI to draft proposed content and technical updates for a person to review
before publication. Do not automate third-party directory submissions, create
fake locations/reviews, publish unsupported claims, or send customer identity
data to AI services.
