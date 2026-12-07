import { execFileSync } from "node:child_process";
import { mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");
const configuredUrl = process.env.SITE_URL || process.env.URL;

if (!configuredUrl) {
  throw new Error(
    "Set SITE_URL to the site's public HTTPS URL (Netlify also provides URL) before building.",
  );
}

const site = new URL(configuredUrl);
if (site.protocol !== "https:" || site.username || site.password || site.pathname !== "/") {
  throw new Error("SITE_URL must be an HTTPS origin with no path, query or credentials.");
}
const origin = site.origin;

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "DSC India",
  legalName: "OFA Business Solutions",
  url: origin,
  logo: `${origin}/favicon.svg`,
  description:
    "Authorised Digital Signature Certificate dealer and reseller for options from SpeedSign, PantaSign, Care4Sign and ProDigiSign in India.",
  areaServed: { "@type": "Country", name: "India" },
  knowsLanguage: ["en-IN", "hi-IN"],
  sameAs: ["https://g.page/r/Cd1IFJTvW_XIEB0/"],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-73882-88022",
    contactType: "sales enquiries",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi"],
  },
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "DSC India",
  url: origin,
  inLanguage: "en-IN",
  publisher: { "@type": "Organization", name: "DSC India", url: origin },
};

const enquiryService = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Signature Certificate enquiry and facilitation",
  serviceType: "DSC enquiry and facilitation",
  provider: { "@type": "Organization", name: "DSC India", legalName: "OFA Business Solutions", url: origin },
  areaServed: { "@type": "Country", name: "India" },
  availableChannel: {
    "@type": "ServiceChannel",
    serviceUrl: `${origin}/contact.html`,
    servicePhone: { "@type": "ContactPoint", telephone: "+91-73882-88022" },
  },
};

const gorakhpurService = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Gorakhpur DSC appointment assistance",
  serviceType: "DSC enquiry and appointment assistance",
  provider: { "@type": "Organization", name: "DSC India", legalName: "OFA Business Solutions", url: origin },
  areaServed: { "@type": "City", name: "Gorakhpur" },
  availableChannel: {
    "@type": "ServiceChannel",
    serviceUrl: `${origin}/dsc-in-gorakhpur.html`,
    servicePhone: { "@type": "ContactPoint", telephone: "+91-73882-88022" },
  },
};

const priceProducts = [
  ["SpeedSign", 850, 3000],
  ["PantaSign", 850, 3000],
  ["Care4Sign", 885, 2974],
  ["ProDigiSign", 790, 2670],
].map(([brand, low, high]) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: `${brand} Class 3 Digital Signature Certificate`,
  brand: { "@type": "Brand", name: brand },
  description: `Class 3 signing, combo and DGFT Digital Signature Certificate options from ${brand}. Prices include GST for the certificate and exclude the USB token.`,
  image: `${origin}/og-image.png`,
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "INR",
    lowPrice: String(low),
    highPrice: String(high),
    offerCount: 9,
    availability: "https://schema.org/InStock",
    url: `${origin}/dsc-price-in-india.html`,
  },
}));

const foreignProducts = [
  ["SpeedSign", 3540, 12390],
  ["Care4Sign", 3540, 13098],
].map(([brand, low, high]) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: `${brand} Foreign Individual Digital Signature Certificate`,
  brand: { "@type": "Brand", name: brand },
  description: `Foreign national and foreign organisation DSC options from ${brand}, signing only or signing plus encryption. Prices include GST and include a free USB token.`,
  image: `${origin}/og-image.png`,
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "INR",
    lowPrice: String(low),
    highPrice: String(high),
    offerCount: 6,
    availability: "https://schema.org/InStock",
    url: `${origin}/foreign-individual-dsc.html`,
  },
}));

const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is a Digital Signature Certificate (DSC)?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A DSC is a digital certificate used to support electronic signing and identify its subscriber. A licensed Certifying Authority issues it after its prescribed application and verification steps.",
      },
    },
    {
      "@type": "Question",
      name: "Which DSC do I need for e-tendering or a filing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Requirements can differ by portal, role and transaction and may change. Check the portal’s current instructions first; we can then help you enquire about relevant options from our four listed providers.",
      },
    },
    {
      "@type": "Question",
      name: "Which DSC class should I use for e-tendering?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "There is no single class we can confirm for every tender. The official CCA FAQ says certificate categories offered differ between licensed CAs. Check whether your active tender or portal explicitly specifies a class, signer and Signing/Encryption requirement, then ask the issuer to confirm a matching current product. Class 3 is only a possibility if your exact portal calls for it—not a guarantee of acceptance. This is general guidance based on published CCA information, not a check of your tender or a guarantee.",
      },
    },
    {
      "@type": "Question",
      name: "Can I enquire online or visit in person?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Online WhatsApp enquiries are available across India. In-person service is available at our Gorakhpur location by appointment only. Contact us first to arrange your visit; do not arrive without an appointment. The selected provider handles the certificate application and identity verification.",
      },
    },
    {
      "@type": "Question",
      name: "Which providers can I enquire about?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "This website currently handles enquiries only for SpeedSign, PantaSign, Care4Sign and ProDigiSign. We don’t list or offer other Certifying Authorities here.",
      },
    },
  ],
};

const whichDscFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is a combo DSC always required for e-tendering?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not always. CPPP guidance and many tenders use signing and encryption, but a specific state portal or tender may ask for signing only. Read the active tender and portal DSC page, then choose.",
      },
    },
    {
      "@type": "Question",
      name: "Can I use one DSC for GST, MCA and income tax?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Often the same signing certificate can be registered on more than one portal, but the signer must be authorised for that portal and the certificate must be active. Confirm each portal’s registration step.",
      },
    },
    {
      "@type": "Question",
      name: "Is a DGFT certificate different from a normal combo?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "DGFT uses a Class 2 or Class 3 DSC and, for an IEC holder, an IEC-based certificate. Confirm whether your task needs the IEC-linked DGFT product or an ordinary Class 3 certificate.",
      },
    },
  ],
};

const bulkFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is there a fixed bulk DSC discount?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The certificate price gets 10% off for 2–5 certificates, 15% for 6–10 and 20% for 11 or more. The discount applies to the certificate subtotal only; tokens and courier are not discounted. The provider, product, validity and token quantity are added separately.",
      },
    },
    {
      "@type": "Question",
      name: "How many certificates can one DSC token hold?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "One Precision or mToken can store up to five certificates where the issuer and portal allow it. Enter certificate quantity and token quantity separately. Different signers or entities may still need separate tokens, so confirm before sharing.",
      },
    },
    {
      "@type": "Question",
      name: "Can I mix providers or validities in one bulk order?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Send the split you need. We will confirm whether it can be quoted together and how delivery and invoicing would work.",
      },
    },
    {
      "@type": "Question",
      name: "Do you support resellers and consultants?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Send the expected monthly or project quantity, provider preference and delivery locations. We will confirm what can be supported.",
      },
    },
  ],
};

const priceFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Which provider is cheapest for Class 3 signing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In the published list on this site, ProDigiSign has the lowest Class 3 signing price at Rs 790 for one year, Rs 890 for two years and Rs 1,335 for three years. Compare the token, support, delivery and portal setup as well, because the certificate price alone is not the full cost.",
      },
    },
    {
      "@type": "Question",
      name: "Are these DSC prices inclusive of GST?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The certificate prices in the tables include GST. The Rs 350 token and Rs 100 all-India courier are separate. Care4Sign publishes rates without GST, so 18% GST is added in the figures shown here.",
      },
    },
    {
      "@type": "Question",
      name: "What is the foreign individual DSC price?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Foreign individual DSC is offered with SpeedSign and Care4Sign. Signing starts at Rs 3,540 and signing plus encryption starts at Rs 7,080, including GST. The USB token is free with this product; courier within India is Rs 100 and international delivery is quoted separately.",
      },
    },
    {
      "@type": "Question",
      name: "Does the bulk discount apply to the token or courier?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The 10%, 15% or 20% bulk discount applies to the certificate subtotal only. Tokens and courier are charged separately and are never discounted.",
      },
    },
  ],
};

const foreignDscFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is a foreign individual DSC different from a normal Class 3 DSC?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. It is issued for a foreign national or foreign organisation subscriber and can carry a different price and verification route. It can be signing only or a signing-plus-encryption combo. The portal still decides what it accepts.",
      },
    },
    {
      "@type": "Question",
      name: "Which providers offer the foreign individual DSC here?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Only SpeedSign and Care4Sign are offered for this product on this site. Prices include GST and include a free USB token.",
      },
    },
    {
      "@type": "Question",
      name: "Is the USB token free with a foreign individual DSC?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, the token is included at no extra charge with the foreign individual DSC. Courier within India is Rs 100; international delivery is quoted separately.",
      },
    },
    {
      "@type": "Question",
      name: "Can I use a foreign individual DSC for GST, MCA or e-tendering?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Do not assume it. Open the exact portal or tender instruction and confirm the accepted subscriber type, signer and capability. The portal and issuer decide whether a foreign subscriber certificate is accepted for that transaction.",
      },
    },
  ],
};

const softwareFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Where do I download the Precision or mToken DSC driver?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Use the official Precision InnaITKey download page, the manufacturer’s mToken page or a licensed CA download page that lists the token driver. Download only from an official source and check the publisher before installing.",
      },
    },
    {
      "@type": "Question",
      name: "What should I do if the portal does not detect the token?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Confirm the driver matches the exact token model, restart the browser, try another USB port, and check whether the certificate is expired or the portal expects signing versus encryption. On a managed laptop, confirm the token and driver are allowed.",
      },
    },
    {
      "@type": "Question",
      name: "Can I use a Precision or mToken on another computer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Usually yes, after installing the correct driver on that computer. A managed or locked-down computer may block driver installation.",
      },
    },
  ],
};

const processingTimeFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can I get a DSC the same day in India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sometimes, when the provider has a verification slot, the documents match and no manual review is needed. The Certifying Authority controls issuance, so a same-day DSC cannot be guaranteed for every applicant.",
      },
    },
    {
      "@type": "Question",
      name: "Does a 2-year or 3-year DSC take longer to issue?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Usually not. Validity changes the price and expiry date, not the identity verification process.",
      },
    },
    {
      "@type": "Question",
      name: "Can I use the DSC before the USB token is delivered?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on the provider’s delivery method. Some certificates are bound to a token and cannot be used until the token arrives. Confirm the method before relying on a deadline.",
      },
    },
    {
      "@type": "Question",
      name: "What delays a DSC application most often?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Name or address mismatches, unclear documents, incomplete video verification, organisation documents, foreign applicant review, payment issues and token delivery problems are the usual causes.",
      },
    },
  ],
};

const tokenDetectionFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why does the portal say my DSC is not detected?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Common causes are a missing or wrong token driver, a missing portal signing component, an unsupported browser, a certificate that is not registered on the portal, or a signing versus encryption mismatch. A failed token is less common than a setup problem.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need to reinstall Windows to fix DSC detection?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Practically never. Check the USB port, the exact token driver, the portal’s signing component and the certificate list first.",
      },
    },
    {
      "@type": "Question",
      name: "Should I share my token PIN so someone can fix it remotely?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Never share the token PIN, an OTP, a password or a private key. Use the provider’s official support process instead.",
      },
    },
    {
      "@type": "Question",
      name: "Can I use the same DSC token on another computer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Usually yes, after installing the correct driver on that computer. A managed laptop may block driver installation as a security policy.",
      },
    },
  ],
};

const esignVsDscFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is Aadhaar eSign legally valid?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Aadhaar eSign is an accepted electronic signature method where the receiving service supports it. Validity for a specific transaction still depends on the applicable law and the accepting portal’s rules.",
      },
    },
    {
      "@type": "Question",
      name: "Can I use eSign for a government tender?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Only if the tender or portal explicitly accepts it. Many procurement portals require a registered DSC, and some require signing plus encryption.",
      },
    },
    {
      "@type": "Question",
      name: "Can a foreign applicant use Aadhaar eSign?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Generally not, because Aadhaar eSign depends on Aadhaar and an Aadhaar-linked mobile number. Foreign applicants usually need a DSC from a provider that supports foreign documents.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need both eSign and a DSC?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Only if different services require them. A DSC is normally needed for portal logins, bids and filings; eSign is used where a separate service offers it.",
      },
    },
  ],
};

const pages = [
  { name: "index.html", route: "/", structuredData: [organization, website, faq, enquiryService] },
  { name: "privacy.html", route: "/privacy.html", title: "Privacy notice: what DSC India collects and avoids | DSC India" },
  {
    name: "about.html",
    route: "/about.html",
    title: "About DSC India and how enquiries work | DSC India",
    schemaType: "AboutPage",
  },
  {
    name: "contact.html",
    route: "/contact.html",
    title: "Contact DSC India: WhatsApp and Gorakhpur appointments | DSC India",
    schemaType: "ContactPage",
  },
  {
    name: "dsc-in-gorakhpur.html",
    route: "/dsc-in-gorakhpur.html",
    title: "DSC in Gorakhpur: appointment-only help | DSC India",
    extraRecords: [gorakhpurService],
  },
  {
    name: "dsc-application-checklist.html",
    route: "/dsc-application-checklist.html",
    title: "DSC application checklist | DSC India",
  },
  {
    name: "dsc-for-e-tender.html",
    route: "/dsc-for-e-tender.html",
    title: "DSC for e-tendering: what to check first | DSC India",
  },
  {
    name: "dsc-for-gst-mca.html",
    route: "/dsc-for-gst-mca.html",
    title: "DSC for GST and MCA filing: what to check | DSC India",
  },
  {
    name: "dsc-price-in-india.html",
    route: "/dsc-price-in-india.html",
    title: "DSC price in India 2026: Class 3 and foreign individual rates | DSC India",
    extraRecords: [...priceProducts, ...foreignProducts, priceFaq],
  },
  {
    name: "order.html",
    route: "/order.html",
    title: "DSC price calculator: build your order and total | DSC India",
    schemaType: "WebPage",
  },
  {
    name: "which-dsc-do-i-need.html",
    route: "/which-dsc-do-i-need.html",
    title: "Which DSC do I need? Check by portal | DSC India",
    schemaType: "WebPage",
    extraRecords: [whichDscFaq],
  },
  {
    name: "foreign-individual-dsc.html",
    route: "/foreign-individual-dsc.html",
    title: "Foreign individual DSC in India: price, documents and token | DSC India",
    schemaType: "WebPage",
    extraRecords: [foreignDscFaq],
  },
  {
    name: "bulk-dsc-order.html",
    route: "/bulk-dsc-order.html",
    title: "Bulk DSC rate request for multiple certificates | DSC India",
    schemaType: "WebPage",
    extraRecords: [bulkFaq],
  },
  {
    name: "dsc-token-software-download.html",
    route: "/dsc-token-software-download.html",
    title: "Precision and mToken DSC software download | DSC India",
    schemaType: "WebPage",
    extraRecords: [softwareFaq],
  },
  {
    name: "dsc-renewal.html",
    route: "/dsc-renewal.html",
    title: "DSC renewal in India: a safe checklist | DSC India",
  },
  {
    name: "documents-required-for-dsc.html",
    route: "/documents-required-for-dsc.html",
    title: "Documents required for a DSC application | DSC India",
  },
  {
    name: "class-3-signing-vs-combo-dsc.html",
    route: "/class-3-signing-vs-combo-dsc.html",
    title: "Class 3 Signing vs Combo DSC: what to check | DSC India",
  },
  {
    name: "class-3-dsc.html",
    route: "/class-3-dsc.html",
    title: "Class 3 DSC in India: individual, organisation and combo | DSC India",
  },
  {
    name: "dsc-for-dgft.html",
    route: "/dsc-for-dgft.html",
    title: "DSC for DGFT and import-export: what to check | DSC India",
  },
  {
    name: "dsc-for-gem.html",
    route: "/dsc-for-gem.html",
    title: "DSC for GeM: seller registration and bid signing | DSC India",
  },
  {
    name: "dsc-for-income-tax.html",
    route: "/dsc-for-income-tax.html",
    title: "DSC for income tax e-filing and TRACES | DSC India",
  },
  {
    name: "usb-token-for-dsc.html",
    route: "/usb-token-for-dsc.html",
    title: "USB token for DSC: compatibility and safety checks | DSC India",
  },
  {
    name: "dsc-processing-time.html",
    route: "/dsc-processing-time.html",
    title: "How long does a DSC take? Realistic timeline | DSC India",
    extraRecords: [processingTimeFaq],
  },
  {
    name: "dsc-not-detected.html",
    route: "/dsc-not-detected.html",
    title: "DSC token not detected? Step-by-step fix | DSC India",
    extraRecords: [tokenDetectionFaq],
  },
  {
    name: "esign-vs-dsc.html",
    route: "/esign-vs-dsc.html",
    title: "eSign vs DSC: which one does your portal need? | DSC India",
    extraRecords: [esignVsDscFaq],
  },
];

function seoTags(canonicalUrl, structuredData, openGraphUrl = false) {
  const graphUrl = openGraphUrl
    ? `\n    <meta property="og:url" content="${canonicalUrl}">`
    : "";
  const data = Array.isArray(structuredData) ? structuredData : [structuredData];
  const jsonLd = data
    .map(
      (record) =>
        `    <script type="application/ld+json">${JSON.stringify(record)}</script>`,
    )
    .join("\n");
  return `    <link rel="canonical" href="${canonicalUrl}">${graphUrl}\n${jsonLd}`;
}

/** Add social-share tags once, using each page's own title and description. */
function socialTags(contents, fallbackTitle, fallbackDescription) {
  const ogTitle = decodeAttribute(
    contents.match(/<meta property="og:title" content="([^"]*)"/i)?.[1] ??
      fallbackTitle,
  );
  const ogDescription = decodeAttribute(
    contents.match(/<meta property="og:description" content="([^"]*)"/i)?.[1] ??
      fallbackDescription,
  );
  const image = `${origin}/og-image.png`;
  const tags = [];
  if (!contents.includes('property="og:image"')) {
    tags.push(
      `<meta property="og:image" content="${image}">`,
      '<meta property="og:image:alt" content="DSC India — Digital Signature Certificate guidance you can verify">',
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
    );
  }
  if (!contents.includes('name="twitter:card"')) {
    tags.push(
      '<meta name="twitter:card" content="summary_large_image">',
      `<meta name="twitter:title" content="${ogTitle}">`,
      `<meta name="twitter:description" content="${ogDescription}">`,
      `<meta name="twitter:image" content="${image}">`,
    );
  }
  return tags.length ? `${tags.join("\n    ")}\n    ` : "";
}

const decodeAttribute = (value) =>
  value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");

const escapeAttribute = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

/** Article pages get page-level Article and BreadcrumbList records. */
function pageStructuredData(page, canonicalUrl, description, modified, published) {
  const headline = page.title.replace(/ \| DSC India$/, "");
  const type = page.schemaType ?? (page.name === "privacy.html" ? "WebPage" : "Article");
  const pageRecord = {
    "@context": "https://schema.org",
    "@type": type,
    ...(type === "Article" ? { headline } : { name: headline }),
    description,
    url: canonicalUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
    inLanguage: "en-IN",
    ...(type === "Article" ? { datePublished: published } : {}),
    dateModified: modified,
    author: { "@type": "Organization", name: "DSC India", url: origin },
    isPartOf: { "@type": "WebSite", name: "DSC India", url: origin },
    publisher: {
      "@type": "Organization",
      name: "DSC India",
      legalName: "OFA Business Solutions",
      url: origin,
    },
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
      { "@type": "ListItem", position: 2, name: headline, item: canonicalUrl },
    ],
  };
  return [pageRecord, breadcrumbs];
}

/** Sitemap and schema dates should follow the last content commit. */
async function sourceDate(name, source) {
  try {
    const value = execFileSync("git", ["log", "-1", "--format=%cs", "--", name], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  } catch {
    // Fall back to the file timestamp outside a Git checkout.
  }
  return (await stat(source)).mtime.toISOString().slice(0, 10);
}

/** The first commit date gives Article schema a real publication date. */
async function sourceFirstDate(name, source) {
  try {
    const value = execFileSync(
      "git",
      ["log", "--reverse", "--format=%cs", "--", name],
      { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    )
      .trim()
      .split("\n")[0];
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  } catch {
    // Fall back to the file timestamp outside a Git checkout.
  }
  return sourceDate(name, source);
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
const lastModified = new Map();
for (const page of pages) {
  const { name, route } = page;
  const source = path.join(root, name);
  const destination = path.join(output, name);
  let contents = await readFile(source, "utf8");
  const canonicalUrl = `${origin}${route}`;
  const modified = await sourceDate(name, source);
  const published = await sourceFirstDate(name, source);
  lastModified.set(name, modified);

  const description = decodeAttribute(
    contents.match(/<meta name="description" content="([^"]*)"/i)?.[1] ?? "",
  );
  // The page's own <title> is authoritative so the metadata optimizer and the
  // schema/OG output cannot drift apart.
  const title = decodeAttribute(
    contents.match(/<title>([^<]*)<\/title>/i)?.[1] ?? page.title ?? "DSC India",
  );
  const pageMeta = { ...page, title };
  // Keep social titles and descriptions aligned with the page metadata that
  // search engines and the metadata optimizer actually use.
  contents = contents
    .replace(
      /<meta property="og:title" content="[^"]*">/i,
      `<meta property="og:title" content="${escapeAttribute(title)}">`,
    )
    .replace(
      /<meta property="og:description" content="[^"]*">/i,
      `<meta property="og:description" content="${escapeAttribute(description)}">`,
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*">/i,
      `<meta name="twitter:title" content="${escapeAttribute(title)}">`,
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*">/i,
      `<meta name="twitter:description" content="${escapeAttribute(description)}">`,
    );
  const baseRecords =
    page.structuredData ??
    pageStructuredData(pageMeta, canonicalUrl, description, modified, published);
  const records = [
    ...(Array.isArray(baseRecords) ? baseRecords : [baseRecords]),
    ...(page.extraRecords ?? []),
  ];
  const token = "<!-- SEO:PAGE -->";
  if (!contents.includes(token)) {
    throw new Error(`Missing ${token} marker in ${name}.`);
  }
  contents = contents.replace(
    token,
    `${socialTags(contents, title, description)}${token}`,
  );
  contents = contents.replace(token, seoTags(canonicalUrl, records, true));
  if (name === "index.html") {
    contents = contents.replace("<!-- SEO:FAQ -->", "");
  }
  if (process.env.CONTEXT !== "production") {
    contents = contents.replace(
      'content="index,follow,max-image-preview:large"',
      'content="noindex,follow"',
    );
    contents = contents.replaceAll(
      'content="index,follow"',
      'content="noindex,follow"',
    );
  }
  if (!contents.includes("./chatbot.js")) {
    if (!contents.includes("</body>")) {
      throw new Error(`Missing closing body tag in ${name}.`);
    }
    contents = contents.replace(
      "</body>",
      '    <script src="./chatbot.js" defer></script>\n  </body>',
    );
  }
  await writeFile(destination, contents);
}

for (const name of [
  "styles.css",
  "app.js",
  "prices.js",
  "chatbot.js",
  "reviews.js",
  "favicon.svg",
  "og-image.png",
  "404.html",
  "indexnow-key.txt",
  "googled0ad9d32fd69c840.html",
  "BingSiteAuth.xml",
]) {
  await writeFile(path.join(output, name), await readFile(path.join(root, name)));
}

await writeFile(
  path.join(output, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
);
await writeFile(
  path.join(output, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map(
      (page) =>
        `  <url><loc>${origin}${page.route}</loc><lastmod>${lastModified.get(page.name)}</lastmod></url>`,
    )
    .join("\n")}\n</urlset>\n`,
);

console.log(`Built static site for ${origin} at ${output}`);
