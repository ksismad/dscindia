/*
 * City landing pages are generated from this file so the NAP, prices and
 * service wording cannot drift between them. Each page is explicit that the
 * business has no office in that city; only Gorakhpur offers in-person help.
 */
export const cities = [
  {
    slug: "deoria",
    city: "Deoria",
    district: "Deoria district",
    distance: "about 55 km",
    route: "the Gorakhpur–Deoria road",
    local:
      "Traders, contractors and cooperative societies in Deoria district commonly ask about certificates for e-tendering, GST and MCA filings, and DGFT work.",
  },
  {
    slug: "basti",
    city: "Basti",
    district: "Basti district",
    distance: "about 70 km",
    route: "NH-27 towards Lucknow",
    local:
      "Basti businesses and contractors often need a signing certificate for tender portals, while societies and trusts ask about registration and filing requirements.",
  },
  {
    slug: "kushinagar",
    city: "Kushinagar",
    district: "Kushinagar district",
    distance: "about 55–75 km depending on the tehsil",
    route: "the Gorakhpur–Kushinagar road",
    local:
      "Kushinagar applicants usually contact us for tender, GST, MCA and import-export questions; hotel and tourism businesses also ask about document signing.",
  },
  {
    slug: "maharajganj",
    city: "Maharajganj",
    district: "Maharajganj district",
    distance: "about 65 km",
    route: "the Gorakhpur–Maharajganj road",
    local:
      "Maharajganj traders, contractors and cooperative bodies ask about e-tender signing, business filings and DSC renewal.",
  },
  {
    slug: "sant-kabir-nagar",
    city: "Sant Kabir Nagar",
    district: "Sant Kabir Nagar district",
    distance: "about 70 km",
    route: "NH-27 via Khalilabad",
    local:
      "Applicants in Sant Kabir Nagar often need a certificate for government tenders, GST or MCA work, and for society or trust filings.",
  },
  {
    slug: "siddharthnagar",
    city: "Siddharthnagar",
    district: "Siddharthnagar district",
    distance: "about 105 km",
    route: "the Gorakhpur–Naugarh road",
    local:
      "Siddharthnagar applicants generally use the online route for tender, GST, MCA and DGFT requirements; travelling to Gorakhpur is optional.",
  },
  {
    slug: "azamgarh",
    city: "Azamgarh",
    district: "Azamgarh district",
    distance: "about 100 km",
    route: "the Gorakhpur–Azamgarh road",
    local:
      "Azamgarh businesses, contractors and educational institutions ask about tender signing, statutory filings and registration-related certificates.",
  },
  {
    slug: "ballia",
    city: "Ballia",
    district: "Ballia district",
    distance: "about 150 km",
    route: "the Gorakhpur–Ballia road",
    local:
      "Ballia applicants usually choose the online process for tender, GST, MCA and import-export requirements; an in-person visit is not necessary for most tasks.",
  },
  {
    slug: "mau",
    city: "Mau",
    district: "Mau district",
    distance: "about 120 km",
    route: "the Gorakhpur–Mau road",
    local:
      "Mau traders and contractors commonly ask about e-tendering and business-filing certificates, including renewal of an existing DSC.",
  },
  {
    slug: "varanasi",
    city: "Varanasi",
    district: "Varanasi district",
    distance: "about 200 km",
    route: "the Gorakhpur–Varanasi road",
    local:
      "Varanasi applicants use our online enquiry route for tender, GST, MCA and DGFT questions; in-person help remains a Gorakhpur appointment option, not a Varanasi office.",
  },
  {
    slug: "lucknow",
    city: "Lucknow",
    district: "Lucknow district",
    distance: "about 270 km",
    route: "NH-27 towards Lucknow",
    local:
      "Lucknow businesses and consultants usually need a fast online quote and a clear document checklist rather than a local visit.",
  },
  {
    slug: "patna",
    city: "Patna",
    district: "Patna district, Bihar",
    distance: "about 250 km",
    route: "the Gorakhpur–Patna road",
    local:
      "Patna applicants can use the same online enquiry and all-India courier process; there is no Patna office and no claim of a local branch.",
  },
];

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const whatsapp =
  "https://wa.me/917388288022?text=Hello%2C%20I%20need%20a%20Digital%20Signature%20Certificate%20and%20my%20city%20is%20";

export function cityPage(city, origin) {
  const name = `dsc-in-${city.slug}.html`;
  const route = `/${name}`;
  const url = `${origin}${route}`;
  const title = `Digital Signature Certificate in ${city.city} | DSC India`;
  const description = `Need a DSC in ${city.city}? Online application help, GST-inclusive prices from ₹790, token and courier options, and Gorakhpur appointments by request.`;
  const q1 = `Is there a DSC office in ${city.city}?`;
  const q2 = `Can I get a DSC in ${city.city} without travelling?`;
  const q3 = `How much does a DSC cost in ${city.city}?`;
  const q4 = `How long does a DSC take in ${city.city}?`;
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: q1,
        acceptedAnswer: {
          "@type": "Answer",
          text: `DSC India has no office in ${city.city}. OFA Business Solutions handles online enquiries across India and offers in-person help in Gorakhpur by appointment only. A certificate is issued through the selected Certifying Authority's official application and verification process.`,
        },
      },
      {
        "@type": "Question",
        name: q2,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Usually yes. Start the enquiry on WhatsApp, complete the issuer's online application and video or other verification where the provider supports it, and receive the USB token by all-India courier. Confirm the exact process before paying.`,
        },
      },
      {
        "@type": "Question",
        name: q3,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Published certificate prices start at ₹790 including GST for a ProDigiSign Class 3 signing certificate for one year. Add ₹350 for a Precision or mToken USB token and ₹100 for all-India courier when a token is shipped. Bulk discounts are 10% for 2–5 certificates, 15% for 6–10 and 20% for 11 or more, on the certificate price only.`,
        },
      },
      {
        "@type": "Question",
        name: q4,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Timing depends on the Certifying Authority's verification and review, not on the city. Some applications complete the same day when documents match and a verification slot is available; a same-day or guaranteed timeline is not promised.`,
        },
      },
    ],
  };
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Digital Signature Certificate enquiry support in ${city.city}`,
    serviceType: "DSC enquiry and application facilitation",
    description: `Online DSC enquiry and application help for applicants in ${city.city}, ${city.district}. In-person help is available in Gorakhpur by appointment only.`,
    provider: {
      "@type": "Organization",
      name: "DSC India",
      legalName: "OFA Business Solutions",
      url: origin,
      telephone: "+91-73882-88022",
    },
    areaServed: { "@type": "City", name: city.city },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: url,
      servicePhone: {
        "@type": "ContactPoint",
        telephone: "+91-73882-88022",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    },
  };
  const contents = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#10233f">
    <meta name="description" content="${escapeHtml(description)}">
    <meta name="robots" content="index,follow,max-image-preview:large">
    <meta property="og:type" content="article">
    <meta property="og:title" content="${escapeHtml(title)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <!-- SEO:PAGE -->
    <title>${escapeHtml(title)}</title>
    <link rel="icon" href="./favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="./styles.css">
    <script src="./app.js" defer></script>
  </head>
  <body>
    <header class="site-header">
      <a class="brand" href="./index.html" aria-label="DSC India home">
        <span class="brand-mark" aria-hidden="true">DSC</span>
        <span class="brand-name">DSC<span>India</span></span>
      </a>
      <nav class="main-nav" aria-label="Main navigation">
        <a href="./index.html#solutions">Choose by task</a>
        <a href="./dsc-price-in-india.html">Price list</a>
        <a href="./order.html">Build order</a>
        <a href="./dsc-near-me.html">Service areas</a>
        <a href="./index.html#guides">Guides</a>
      </nav>
      <div class="header-actions">
        <a class="button button-small button-outline" href="./order.html">Build order</a>
      </div>
      <details class="mobile-menu">
        <summary><span class="mobile-menu-icon" aria-hidden="true"></span><span>Menu</span></summary>
        <nav aria-label="Mobile navigation">
          <a href="./index.html#solutions">Choose by task</a>
          <a href="./dsc-price-in-india.html">Price list</a>
          <a href="./order.html">Build order</a>
          <a href="./dsc-near-me.html">Service areas</a>
          <a href="./index.html#guides">Guides</a>
        </nav>
      </details>
    </header>
    <main class="article-main">
      <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="./index.html">Home</a><span aria-hidden="true">/</span><a href="./dsc-near-me.html">Service areas</a><span aria-hidden="true">/</span><span>${escapeHtml(city.city)}</span></nav>
      <article>
        <header class="article-header">
          <p class="eyebrow"><span class="eyebrow-dot"></span><span>${escapeHtml(city.district)} · online service</span></p>
          <h1>Digital Signature Certificate in ${escapeHtml(city.city)}</h1>
          <p class="article-lede">Need a DSC in ${escapeHtml(city.city)}? DSC India handles online enquiries for applicants in ${escapeHtml(city.district)}. There is no ${escapeHtml(city.city)} office; in-person help is by appointment in Gorakhpur, ${escapeHtml(city.distance)} away, and most applicants complete the process online.</p>
          <p class="article-note">DSC India is an authorised DSC dealer and reseller operated by OFA Business Solutions, not a Certifying Authority. The certificate is issued through the selected provider's official application and verification process.</p>
        </header>
        <div class="article-content">
          <section>
            <h2>Start with the portal task, not the product name</h2>
            <p>Before you compare prices, note the portal, the person who will sign and the capability the portal asks for. A tender portal may ask for signing, encryption or both; a GST or MCA filing usually needs a signing certificate registered to the authorised signatory; a DGFT task may need an IEC-linked certificate. The portal's current instruction decides what to confirm.</p>
            <p>${escapeHtml(city.local)}</p>
          </section>
          <section>
            <h2>Online help for ${escapeHtml(city.city)}</h2>
            <p>Most ${escapeHtml(city.city)} applicants do not need to travel. The usual route is a WhatsApp enquiry, a written confirmation of the product, validity, token and total, then the Certifying Authority's official application and identity verification. The USB token is dispatched by all-India courier for ₹100; there is no courier charge when you use your own compatible token.</p>
            <p>If you prefer to meet in person, the appointment point is Gorakhpur, reachable by ${escapeHtml(city.route)}. The road distance is ${escapeHtml(city.distance)} and varies by route. Message first so the appointment, documents and portal requirement are confirmed before you travel; this is not a walk-in counter.</p>
          </section>
          <section>
            <h2>DSC prices for ${escapeHtml(city.city)} customers</h2>
            <p>Certificate prices include GST and start at ₹790 for a ProDigiSign Class 3 signing certificate for one year. A Precision or mToken USB token is ₹350, and all-India courier is ₹100 when a token is shipped. The 3-year combo and foreign individual DSC include one free token per certificate, limited to the token quantity selected; extra tokens are ₹350 each.</p>
            <p>Bulk discounts apply to the certificate price only: 10% for 2–5 certificates, 15% for 6–10 and 20% for 11 or more. Tokens and courier are not discounted. <a class="inline-link" href="./dsc-price-in-india.html">See the full provider-wise price list</a> or <a class="inline-link" href="./order.html">build the order and total</a>.</p>
          </section>
          <section>
            <h2>Common DSC uses around ${escapeHtml(city.district)}</h2>
            <ul>
              <li><strong>Tenders and GeM:</strong> check whether the bidder, signer and token setup match the tender's current instructions.</li>
              <li><strong>GST, MCA and income tax:</strong> confirm the authorised signatory and the portal's DSC registration step.</li>
              <li><strong>DGFT and import-export:</strong> ask whether the IEC-linked DGFT product is required rather than an ordinary Class 3 certificate.</li>
              <li><strong>Societies, trusts and institutions:</strong> confirm the organisation type, signer and registration portal before choosing a product.</li>
            </ul>
            <p>These are general examples, not a statement that a particular portal accepts a particular product. Confirm the exact requirement with the receiving portal and the issuing provider.</p>
          </section>
          <section>
            <h2>What to keep out of chat</h2>
            <p>Never send a PAN, Aadhaar number, OTP, KYC PIN, password, private key or full identity document in WhatsApp. Share only the documents the issuer's official process asks for, after we confirm the process. Enter OTPs yourself in the official portal.</p>
          </section>
          <section>
            <h2>Documents and checks before you apply</h2>
            <p>Keep the signer's identity and address details, the organisation's registration details where relevant, and the portal's exact requirement wording ready. The provider may ask for a video verification or a matching mobile number and email. Requirements differ by product and subscriber type, so use the provider's checklist rather than a generic list.</p>
            <p><a class="inline-link" href="./documents-required-for-dsc.html">Read the document checklist</a> and <a class="inline-link" href="./dsc-processing-time.html">the realistic timeline</a>.</p>
          </section>
          <aside class="article-callout">
            <h2>Ask about a DSC in ${escapeHtml(city.city)}</h2>
            <p>Send the portal or task, the signer type and your city. We will confirm the available provider options, validity, token and total before you apply.</p>
            <a class="button button-primary" href="${whatsapp}${encodeURIComponent(city.city)}" target="_blank" rel="noopener noreferrer">Ask on WhatsApp <span aria-hidden="true">↗</span></a>
          </aside>
          <section class="faq-section" aria-labelledby="city-faq-title">
            <h2 id="city-faq-title">Questions from ${escapeHtml(city.city)} applicants</h2>
            <details><summary>${escapeHtml(q1)}</summary><p>No. DSC India has no ${escapeHtml(city.city)} office. Online enquiries are handled across India, and in-person help is available in Gorakhpur by appointment only. The certificate is issued by the selected Certifying Authority through its official process.</p></details>
            <details><summary>${escapeHtml(q2)}</summary><p>Usually yes. Start on WhatsApp, complete the issuer's online application and any video verification it requires, and receive the token by courier. Confirm the process and total before paying.</p></details>
            <details><summary>${escapeHtml(q3)}</summary><p>Published certificate prices start at ₹790 including GST. Add ₹350 for a Precision or mToken and ₹100 for all-India courier when a token is shipped. Bulk discounts apply to the certificate price only. See the <a class="inline-link" href="./dsc-price-in-india.html">full price list</a>.</p></details>
            <details><summary>${escapeHtml(q4)}</summary><p>Timing depends on the provider's verification and review. Some applications complete the same day when documents match and a slot is available, but no same-day or guaranteed timeline is promised.</p></details>
          </section>
          <nav class="related-guides" aria-label="Related pages">
            <h2>Related pages</h2>
            <ul>
              <li><a href="./dsc-near-me.html">All service areas and appointment options</a></li>
              <li><a href="./order.html">Build the order and see the total</a></li>
              <li><a href="./dsc-price-in-india.html">DSC price list with GST notes</a></li>
              <li><a href="./which-dsc-do-i-need.html">Check which DSC your portal needs</a></li>
              <li><a href="./documents-required-for-dsc.html">Documents that may be needed</a></li>
              <li><a href="./reseller-programme.html">Reseller and partner programme</a></li>
            </ul>
          </nav>
        </div>
      </article>
    </main>
    <footer class="site-footer">
      <div class="footer-main">
        <a class="brand brand-footer" href="./index.html"><span class="brand-mark" aria-hidden="true">DSC</span><span class="brand-name">DSC<span>India</span></span></a>
        <p>Authorised DSC dealer and reseller operated by OFA Business Solutions. Certificates are issued by the relevant licensed Certifying Authority.</p>
        <a class="footer-whatsapp" href="https://wa.me/917388288022?text=Hello%2C%20I%20have%20a%20question%20about%20a%20Digital%20Signature%20Certificate." target="_blank" rel="noopener noreferrer">+91 73882 88022 <span aria-hidden="true">↗</span></a>
      </div>
      <div class="footer-bottom"><span>© <span id="year"></span> DSC India · OFA Business Solutions</span><a href="./about.html">About</a><a href="./contact.html">Contact</a><a href="./dsc-near-me.html">Service areas</a><a href="./privacy.html">Privacy notice</a></div>
    </footer>
  </body>
</html>`;
  return {
    name,
    route,
    title,
    description,
    contents,
    sourceName: "dsc-in-gorakhpur.html",
    schemaType: "WebPage",
    extraRecords: [service, faq],
  };
}
