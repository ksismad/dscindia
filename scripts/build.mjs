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
      name: "Which providers can I enquire about?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "This website currently handles enquiries only for SpeedSign, PantaSign, Care4Sign and ProDigiSign. We don’t list or offer other Certifying Authorities here.",
      },
    },
  ],
};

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
for (const name of ["index.html", "privacy.html", "styles.css", "app.js", "favicon.svg"]) {
  const source = path.join(root, name);
  const destination = path.join(output, name);
  let contents = await readFile(source, "utf8");
  const canonicalUrl = name === "privacy.html" ? `${origin}/privacy.html` : `${origin}/`;

  if (name === "index.html" || name === "privacy.html") {
    const records =
      name === "index.html"
        ? [organization, faq]
        : {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Privacy notice | DSC India",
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
      if (process.env.CONTEXT !== "production") {
        contents = contents.replace(
          'content="index,follow,max-image-preview:large"',
          'content="noindex,follow"',
        );
      }
    }
  }

  await writeFile(destination, contents);
}

await writeFile(
  path.join(output, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
);
await writeFile(
  path.join(output, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${origin}/</loc></url>\n  <url><loc>${origin}/privacy.html</loc></url>\n</urlset>\n`,
);

console.log(`Built static site for ${origin} at ${output}`);
