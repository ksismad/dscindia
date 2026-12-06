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
    "Digital Signature Certificate enquiry and facilitation website for options from SpeedSign, PantaSign, Care4Sign and ProDigiSign.",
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

const pages = [
  { name: "index.html", route: "/", structuredData: [organization, website, faq, enquiryService] },
  { name: "privacy.html", route: "/privacy.html", title: "Privacy notice | DSC India" },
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
    title: "DSC price list: provider-wise rates including GST | DSC India",
    extraRecords: priceProducts,
  },
  {
    name: "order.html",
    route: "/order.html",
    title: "Build your DSC order and see the total | DSC India",
    schemaType: "WebPage",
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
  const baseRecords =
    page.structuredData ??
    pageStructuredData(page, canonicalUrl, description, modified, published);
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
    `${socialTags(contents, page.title ?? "DSC India", description)}${token}`,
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
