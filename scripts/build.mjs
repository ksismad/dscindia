import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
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
  description:
    "Digital Signature Certificate enquiry and facilitation website for options from SpeedSign, PantaSign, Care4Sign and ProDigiSign.",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-73882-88022",
    contactType: "sales enquiries",
    availableLanguage: ["English", "Hindi"],
  },
};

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
  { name: "index.html", route: "/", structuredData: [organization, faq] },
  { name: "privacy.html", route: "/privacy.html", title: "Privacy notice | DSC India" },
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
    title: "Digital Signature Certificate price in India | DSC India",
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

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const page of pages) {
  const { name, route } = page;
  const source = path.join(root, name);
  const destination = path.join(output, name);
  let contents = await readFile(source, "utf8");
  const canonicalUrl = `${origin}${route}`;

  const records = page.structuredData ?? {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.title,
    url: canonicalUrl,
    isPartOf: { "@type": "WebSite", name: "DSC India", url: origin },
  };
  const token = "<!-- SEO:PAGE -->";
  if (!contents.includes(token)) {
    throw new Error(`Missing ${token} marker in ${name}.`);
  }
  contents = contents.replace(token, seoTags(canonicalUrl, records, name === "index.html"));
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
  "chatbot.js",
  "favicon.svg",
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
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((page) => `  <url><loc>${origin}${page.route}</loc></url>`).join("\n")}\n</urlset>\n`,
);

console.log(`Built static site for ${origin} at ${output}`);
