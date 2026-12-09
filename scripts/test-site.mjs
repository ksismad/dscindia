import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");
const origin = process.env.SITE_URL || process.env.URL || "https://dsc-india.netlify.app";

/** Pages copied only for search-engine ownership verification, not content. */
const verificationPages = new Set([
  "googled0ad9d32fd69c840.html",
  "404.html",
]);

/**
 * Utility pages that are deliberately kept out of the index.
 * `cart.html` holds visitor selections only and must never appear in search.
 */
const privatePages = new Set(["cart.html"]);

const files = (await readdir(output)).filter((name) => name.endsWith(".html"));
const assets = new Set(await readdir(output));
const pages = files.filter((name) => !verificationPages.has(name));
const indexedPages = pages.filter((name) => !privatePages.has(name));
const documents = new Map(
  await Promise.all(
    files.map(async (name) => [name, await readFile(path.join(output, name), "utf8")]),
  ),
);
const sitemap = await readFile(path.join(output, "sitemap.xml"), "utf8");
const priceData = createRequire(import.meta.url)("../prices.js");

const pageUrl = (name) =>
  name === "index.html" ? `${origin}/` : `${origin}/${name}`;

test("every content page has the required search fields", () => {
  for (const name of pages) {
    const html = documents.get(name);
    assert.match(html, /<title>[^<]+<\/title>/, `${name}: title`);
    assert.match(html, /<meta name="description" content="[^"]+">/, `${name}: description`);
    assert.match(html, new RegExp(`<link rel="canonical" href="${pageUrl(name).replaceAll("/", "\\/")}">`), `${name}: canonical`);
    assert.equal(
      (html.match(/<h1\b/g) ?? []).length,
      1,
      `${name}: exactly one h1`,
    );
    assert.doesNotMatch(html, /<!-- SEO:PAGE -->/, `${name}: SEO marker`);
  }
});

test("every footer year is populated by a loaded script", () => {
  for (const [name, html] of documents) {
    if (!html.includes('id="year"')) continue;
    const hasScript =
      html.includes("app.js") || html.includes('getElementById("year")');
    assert.ok(hasScript, `${name}: footer year has no script to set it`);
  }
});

test("the branded 404 page stays out of search and links to useful pages", () => {
  const html = documents.get("404.html");
  assert.match(html, /<meta name="robots" content="noindex,follow">/);
  assert.match(html, /<h1[^>]*>That page is not here<\/h1>/);
  for (const href of [
    "order.html",
    "dsc-price-in-india.html",
    "class-3-dsc.html",
    "dsc-for-e-tender.html",
    "documents-required-for-dsc.html",
    "dsc-renewal.html",
    "usb-token-for-dsc.html",
  ]) {
    assert.match(html, new RegExp(`href="\\./${href}"`), `404 link ${href}`);
  }
  assert.ok(!sitemap.includes(`${origin}/404.html`));
});

test("titles and descriptions are unique", () => {
  const titles = new Map();
  const descriptions = new Map();
  for (const name of pages) {
    const html = documents.get(name);
    const title = html.match(/<title>([^<]+)<\/title>/)[1];
    const description = html.match(/<meta name="description" content="([^"]+)">/)[1];
    assert.equal(titles.get(title), undefined, `${name}: duplicate title with ${titles.get(title)}`);
    assert.equal(
      descriptions.get(description),
      undefined,
      `${name}: duplicate description with ${descriptions.get(description)}`,
    );
    titles.set(title, name);
    descriptions.set(description, name);
  }
});

test("structured data parses and article pages carry breadcrumbs", () => {
  for (const name of pages) {
    const html = documents.get(name);
    const records = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert.ok(records.length > 0, `${name}: structured data`);
    const parsed = records.map(([, value]) => JSON.parse(value));
    if (name !== "index.html" && name !== "privacy.html") {
      assert.ok(
        parsed.some((record) => record["@type"] === "BreadcrumbList"),
        `${name}: BreadcrumbList`,
      );
    }
  }
});

test("the sitemap lists every content page with a lastmod date", () => {
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  for (const name of indexedPages) {
    assert.ok(urls.includes(pageUrl(name)), `${name}: missing from sitemap`);
  }
  assert.equal(
    [...sitemap.matchAll(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g)].length,
    urls.length,
    "every sitemap entry has a lastmod date",
  );
});

test("internal links, assets and section anchors resolve", () => {
  for (const [name, html] of documents) {
    if (!name.endsWith(".html")) continue;
    for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(?:[a-z]+:|#)/i.test(href)) continue;
      const [beforeHash, fragment] = href.split("#");
      const filePart = beforeHash.split("?")[0];
      const targetName = filePart === "" ? name : path.posix.basename(filePart);
      if (filePart !== "" && !documents.has(targetName)) {
        assert.ok(assets.has(targetName), `${name}: missing file ${href}`);
      }
      if (fragment && documents.has(targetName)) {
        assert.match(
          documents.get(targetName),
          new RegExp(`id="${fragment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`),
          `${name}: missing anchor ${href}`,
        );
      }
    }
  }
});

test("the document checklist is present and wired", async () => {
  const page = documents.get("documents-required-for-dsc.html");
  assert.match(page, /data-doc-checklist/);
  assert.match(page, /data-doc-checklist-progress/);
  const app = await readFile(path.join(root, "app.js"), "utf8");
  assert.match(app, /\[data-doc-checklist\]/);
  assert.match(app, /navigator\.clipboard\.writeText/);
});

test("the price page publishes provider rates, token, courier and bulk enquiry", () => {
  const page = documents.get("dsc-price-in-india.html");
  for (const provider of ["SpeedSign", "PantaSign", "Care4Sign", "ProDigiSign"]) {
    assert.match(page, new RegExp(`data-provider="${provider}"`), `${provider}: price row`);
  }
  for (const product of ["signing", "combo", "dgft"]) {
    const table = page.match(
      new RegExp(`<table[^>]*data-price-product="${product}"[\\s\\S]*?</table>`),
    )?.[0];
    assert.ok(table, `${product}: price table`);
    assert.equal(
      (table.match(/data-provider="/g) ?? []).length,
      4,
      `${product}: four providers`,
    );
    assert.equal(
      (table.match(/data-price="/g) ?? []).length,
      12,
      `${product}: three prices per provider`,
    );
  }
  assert.match(page, /₹350/, "token price");
  assert.match(page, /₹100/, "courier price");
  assert.match(page, /Precision/);
  assert.match(page, /mToken/);
  assert.match(page, /Bulk PDF signing utility at no extra charge/i);
  assert.match(page, /Precision includes bulk PDF signing/i);
  assert.match(page, /do not need to buy separate bulk PDF signing software/i);
  assert.match(page, /data-bulk-dialog/);
  assert.match(page, /data-price-calculator/);
  assert.doesNotMatch(page, /does not publish or promise a current price/);
});

test("every page carries a social share image and Twitter card", () => {
  for (const name of pages) {
    const html = documents.get(name);
    assert.match(
      html,
      /<meta property="og:image" content="https:\/\/[^"]+\/og-image\.png">/,
      `${name}: og:image`,
    );
    assert.match(html, /<meta property="og:image:width" content="1200">/, `${name}: og width`);
    assert.match(html, /<meta property="og:image:height" content="630">/, `${name}: og height`);
    assert.match(html, /<meta name="twitter:card" content="summary_large_image">/, `${name}: twitter card`);
    assert.match(html, /<meta name="twitter:image" content="https:\/\/[^"]+\/og-image\.png">/, `${name}: twitter image`);
    assert.match(html, /<meta name="twitter:title" content="[^"]+">/, `${name}: twitter title`);
  }
  assert.equal(
    [...documents.values()].filter((html) => html.match(/property="og:image"/g)?.length > 1).length,
    0,
    "no duplicate og:image tags",
  );
});


test("the quick order page builds a deterministic total from visible choices", async () => {
  const page = documents.get("order.html");
  assert.match(page, /data-order-builder/);
  assert.match(page, /data-price-calculator/);
  assert.match(page, /data-price-total/);
  assert.match(page, /data-price-whatsapp/);
  assert.match(page, /data-order-copy/);
  for (const value of ["signing", "combo", "dgft", "foreign-signing", "foreign-combo"]) {
    assert.match(page, new RegExp(`name="order-product" value="${value}"`));
  }
  for (const provider of ["SpeedSign", "PantaSign", "Care4Sign", "ProDigiSign"]) {
    assert.match(page, new RegExp(`name="order-provider" value="${provider}"`));
  }
  for (const value of ["1", "2", "3"]) {
    assert.match(page, new RegExp(`name="order-validity" value="${value}"`));
  }
  for (const value of ["precision", "mtoken", "own"]) {
    assert.match(page, new RegExp(`name="order-token" value="${value}"`));
  }
  assert.match(page, /data-order-quantity-step="-1"/);
  assert.match(page, /data-order-quantity-step="1"/);
  assert.match(page, /Bulk PDF signing utility at no extra charge/i);
  assert.match(page, /No payment is taken on this page/i);
  assert.match(page, /value="ProDigiSign" data-order-provider checked/);
  assert.ok(assets.has("prices.js"), "price catalog is copied");
  const app = await readFile(path.join(root, "app.js"), "utf8");
  assert.match(app, /\[data-order-product\]/);
  assert.match(app, /globalThis\.DSC_PRICES/);
  assert.match(app, /bulkDialog\.open/);
});

test("the chatbot uses a mobile sheet with viewport, scroll-lock and safe-area handling", async () => {
  const styles = await readFile(path.join(root, "styles.css"), "utf8");
  const client = await readFile(path.join(root, "chatbot.js"), "utf8");
  assert.match(styles, /body\.dsc-chat-open\s*\{\s*overflow:\s*hidden/);
  assert.match(styles, /env\(safe-area-inset-bottom\)/);
  assert.match(styles, /100dvh/);
  assert.match(client, /visualViewport/);
  assert.match(client, /document\.body\.classList\.toggle\("dsc-chat-open"/);
});

test("new portal, bulk and token software pages are linked from the homepage", () => {
  const page = documents.get("index.html");
  for (const href of [
    "which-dsc-do-i-need.html",
    "bulk-dsc-order.html",
    "dsc-token-software-download.html",
    "foreign-individual-dsc.html",
    "fips-140-3-dsc-token.html",
    "emsigner-3-3-gst.html",
    "dsc-news-updates.html",
  ]) {
    assert.match(page, new RegExp(`href="\\./${href}"`), `homepage link ${href}`);
  }
});

test("the DSC news page summarises current changes with primary sources", () => {
  const page = documents.get("dsc-news-updates.html");
  for (const pattern of [
    /21 September 2026/,
    /emSigner 3\.3/,
    /SHA-2/,
    /post-quantum/i,
    /10 December 2026/,
    /One free Precision or mToken is included per certificate/i,
    /cca\.gov\.in\/sites\/files\/pdf\/news\/advisory\.pdf/,
    /gst\.gov\.in\/help\/docsigner/,
  ]) {
    assert.match(page, pattern);
  }
});

test("the price catalog matches every published table and the token charges", () => {
  const page = documents.get("dsc-price-in-india.html");
  for (const product of priceData.products) {
    const table = page.match(
      new RegExp(`<table[^>]*data-price-product="${product.id}"[\\s\\S]*?</table>`),
    )?.[0];
    assert.ok(table, `${product.id}: table`);
    const allowed = priceData.allowedProviders(product.id);
    for (const providerId of allowed) {
      const row = table.match(
        new RegExp(`<tr data-provider="${providerId}"[\\s\\S]*?</tr>`),
      )?.[0];
      assert.ok(row, `${product.id}/${providerId}: row`);
      const published = [...row.matchAll(/data-validity="(\d)" data-price="(\d+)"/g)].map(
        ([, validity, price]) => [Number(validity), Number(price)],
      );
      assert.deepEqual(
        published,
        product.prices[providerId].map((price, index) => [index + 1, price]),
        `${product.id}/${providerId}: three prices match prices.js`,
      );
    }
    for (const provider of priceData.providers) {
      if (allowed.includes(provider.id)) continue;
      assert.doesNotMatch(
        table,
        new RegExp(`<tr data-provider="${provider.id}"`),
        `${product.id}: ${provider.id} is not offered`,
      );
    }
  }
  const pageText = documents.get("dsc-price-in-india.html");
  for (const token of priceData.tokens) {
    if (token.price > 0) assert.match(pageText, new RegExp(`₹${token.price}`));
  }
  assert.equal(priceData.courier, 100);
  assert.match(pageText, /₹100/);
  assert.match(documents.get("order.html"), /₹350/);
  assert.deepEqual(priceData.allowedProviders("foreign-signing"), ["SpeedSign", "Care4Sign"]);
  assert.deepEqual(priceData.lowestOffer(), {
    product: "signing",
    provider: "ProDigiSign",
    validity: 1,
    price: 790,
  });
  assert.equal(priceData.lowestProvider("signing", 1), "ProDigiSign");
  assert.equal(priceData.lowestProvider("signing", 3), "ProDigiSign");
  assert.equal(priceData.isFreeToken("foreign-signing"), true);
  assert.equal(priceData.isFreeToken("foreign-signing", 1), true);
  assert.equal(priceData.isFreeToken("foreign-signing", 3), true);
  assert.equal(priceData.isFreeToken("combo", 1), false);
  assert.equal(priceData.isFreeToken("combo", 2), false);
  assert.equal(priceData.isFreeToken("combo", 3), true);
  assert.equal(priceData.isFreeToken("signing", 3), false);
  assert.equal(priceData.isFreeToken("dgft", 3), false);
  assert.equal(priceData.isFreeToken("signing"), false);
  assert.deepEqual(
    [
      priceData.freeTokenQuantity("foreign-signing", 1, 1, 1),
      priceData.freeTokenQuantity("foreign-signing", 1, 1, 3),
      priceData.freeTokenQuantity("foreign-signing", 1, 3, 3),
      priceData.freeTokenQuantity("foreign-signing", 1, 3, 1),
      priceData.freeTokenQuantity("foreign-signing", 1, 5, 5),
      priceData.freeTokenQuantity("combo", 3, 2, 2),
      priceData.freeTokenQuantity("combo", 1, 2, 2),
      priceData.freeTokenQuantity("signing", 3, 2, 2),
      priceData.freeTokenQuantity("foreign-signing", 1, 0, 2),
    ],
    [1, 1, 3, 1, 5, 2, 0, 0, 1],
    "free tokens are limited to one per certificate and the selected token quantity",
  );
  assert.match(page, /Foreign individual DSC/);
  assert.match(page, /one free USB token is included per certificate/i);
  assert.match(page, /3-year combo includes a free Precision or mToken/i);
  assert.match(documents.get("order.html"), /one free token per certificate/i);
  assert.match(documents.get("bulk-dsc-order.html"), /one free token per certificate/i);
});

test("the homepage shows a quick price check wired to the shared catalog", () => {
  const page = documents.get("index.html");
  assert.match(page, /class="quick-price-section"/);
  assert.match(page, /data-price-calculator/);
  assert.match(page, /data-price-product-select/);
  assert.match(page, /data-price-provider/);
  assert.match(page, /data-price-validity/);
  assert.match(page, /data-price-token/);
  assert.match(page, /data-price-quantity/);
  assert.match(page, /data-price-total/);
  assert.match(page, /data-price-whatsapp/);
  assert.match(page, /Precision token includes the bulk PDF signing utility/);
  const pricesAt = page.indexOf('<script src="./prices.js"');
  const appAt = page.indexOf('<script src="./app.js"');
  assert.ok(pricesAt > -1 && appAt > pricesAt, "prices.js loads before app.js");
  const defaultTotal = priceData.products[0].prices.ProDigiSign[0];
  assert.ok(
    page.includes(`>₹${defaultTotal.toLocaleString("en-IN")}<`),
    `initial total should be ₹${defaultTotal}`,
  );
  assert.match(page, /Lowest published price/);
  assert.match(page, /value="own" data-price="0" selected/);
  assert.match(page, /value="0" data-price-token-quantity/);
  assert.match(page, /value="1" selected>1 year/);
});

test("bulk discount applies only to certificates, with separate token quantity", async () => {
  assert.equal(priceData.tokenCapacity, 5);
  assert.deepEqual(
    [1, 2, 5, 6, 10, 11, 25].map((qty) => priceData.discountPercent(qty)),
    [0, 10, 10, 15, 15, 20, 20],
    "discount tiers: 2–5 = 10%, 6–10 = 15%, 11+ = 20%",
  );
  assert.deepEqual(
    [1, 5, 6, 10, 11, 25].map((qty) => priceData.suggestedTokenQuantity(qty)),
    [1, 1, 2, 2, 3, 5],
    "one token stores up to five certificates",
  );

  for (const name of [
    "index.html",
    "dsc-price-in-india.html",
    "order.html",
    "bulk-dsc-order.html",
  ]) {
    const html = documents.get(name);
    assert.match(html, /data-price-token-quantity|data-bulk-token-quantity/, `${name}: token quantity`);
    assert.match(html, /up to 5 certificates|up to five certificates/i, `${name}: token capacity notice`);
  }
  assert.match(documents.get("order.html"), /2–5 certificates get 10%/);
  assert.match(documents.get("bulk-dsc-order.html"), /11 or more[\s\S]{0,80}20%/);

  const app = await readFile(path.join(root, "app.js"), "utf8");
  assert.match(app, /discountPercent\(qty\)/);
  assert.match(app, /certificateAfterDiscount \+ tokens \+ courier/);
  assert.match(app, /tokens and courier are not discounted/i);
  assert.match(app, /suggestedTokenQuantity/);
});

test("Google reviews are fetched from the profile, never hand-written", async () => {
  const page = documents.get("index.html");
  assert.match(page, /data-google-reviews hidden/, "reviews stay hidden until real data arrives");
  assert.match(page, /data-reviews-summary/);
  assert.match(page, /data-reviews-list/);
  assert.match(page, /data-reviews-all/);
  assert.match(page, /<script src="\.\/reviews\.js" defer><\/script>/);
  assert.ok(assets.has("reviews.js"), "review renderer is copied to dist");

  // Review/AggregateRating markup for a business's own reviews is ineligible
  // for rich results and can put the site at risk, so it must stay absent.
  for (const [name, html] of documents) {
    assert.doesNotMatch(html, /"@type":\s*"(Review|AggregateRating)"/, `${name}: review schema`);
    assert.doesNotMatch(html, /aggregateRating/i, `${name}: aggregateRating`);
  }

  const client = await readFile(path.join(root, "reviews.js"), "utf8");
  assert.match(client, /\.netlify\/functions\/reviews/);
  assert.match(client, /body\.textContent = review\.text/, "review text is rendered as text");
  assert.match(client, /if \(!reviews\.length\) return/, "an empty answer leaves the block hidden");
  assert.doesNotMatch(client, /innerHTML/, "remote review text must never be parsed as HTML");

  const fn = await readFile(path.join(root, "netlify/functions/reviews.mjs"), "utf8");
  assert.match(fn, /GOOGLE_PLACES_API_KEY/);
  assert.match(fn, /X-Goog-FieldMask/);
  assert.match(fn, /userRatingCount/);
  assert.match(fn, /slice\(0, 5\)/, "Places returns five reviews and the page must keep them all");
  assert.match(fn, /configured: false/, "an unconfigured deployment hides the block");
  assert.match(fn, /method !== "GET"/);
  assert.doesNotMatch(fn, /console\.(log|error|warn)/, "the API key must never be logged");
});

test("courier is charged only when a token is shipped", () => {
  assert.equal(priceData.courierCharge("own", 0), 0, "own token has nothing to ship");
  assert.equal(priceData.courierCharge("precision", 0), 0, "no token means no dispatch");
  assert.equal(priceData.courierCharge("precision", 1), priceData.courier);
  assert.equal(priceData.courierCharge("mtoken", 3), priceData.courier);

  const pricePage = documents.get("dsc-price-in-india.html");
  assert.match(pricePage, /No charge with your own token/);
  assert.match(documents.get("order.html"), /no courier charge with your own token/i);
});

test("the chat opens on request, stays quiet on mobile and keeps results visible", async () => {
  const client = await readFile(path.join(root, "chatbot.js"), "utf8");
  const styles = await readFile(path.join(root, "styles.css"), "utf8");

  assert.match(client, /pointer: coarse/, "touch screens are treated as compact");
  assert.match(client, /display-mode: standalone/, "installed app visits are detected");
  assert.match(client, /if \(!alreadyOpened && !compactScreen\(\) && !appMode\(\)\)/, "no mobile auto-popup");
  assert.match(client, /if \(focus && !compactScreen\(\)\)/, "no keyboard on open");
  assert.match(client, /if \(!compactScreen\(\)\) input\.focus\(\)/, "no keyboard after an answer");
  assert.match(client, /scrollToMessage\(message\)/, "the answer stays in view with its results");
  assert.match(client, /\[data-chat-open\]/, "page buttons can open the chat");
  assert.match(documents.get("index.html"), /data-chat-open/);
  assert.match(styles, /\.dsc-chat-transcript \{ position: relative/);
  assert.match(styles, /dsc-chat-launcher::after/);
});

test("the Gorakhpur page answers local searches with public facts, not a private address", () => {
  const html = documents.get("dsc-in-gorakhpur.html");
  const records = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
    ([, value]) => JSON.parse(value),
  );

  const business = records.find((record) => record["@type"] === "ProfessionalService");
  assert.ok(business, "the city page carries a local business record");
  assert.equal(business.address.addressLocality, "Gorakhpur");
  assert.equal(business.address.addressRegion, "Uttar Pradesh");
  assert.equal(business.address.postalCode, "273001");
  assert.equal(
    business.address.streetAddress,
    undefined,
    "visits are by appointment, so no street address is published",
  );
  assert.equal(business.telephone, "+91-73882-88022");
  assert.equal(business.openingHoursSpecification.opens, "11:00");
  assert.equal(business.openingHoursSpecification.closes, "17:00");
  assert.deepEqual(business.sameAs, ["https://g.page/r/Cd1IFJTvW_XIEB0/"]);
  assert.ok(business.areaServed.length >= 5, "online service covers the nearby districts");

  assert.match(html, /<title>Digital Signature Certificate in Gorakhpur \| DSC India<\/title>/);
  assert.match(html, /<h1>Digital Signature Certificate in Gorakhpur/);
  assert.match(html, /etender\.up\.nic\.in/);
  assert.match(html, /₹790/);
  assert.match(html, /by appointment only/i);
  assert.match(html, /no token or courier charge/i);
  assert.doesNotMatch(html, /streetAddress/, "no street address leaks into the page");

  const faq = records.find((record) => record["@type"] === "FAQPage");
  assert.equal(faq.mainEntity.length, 5, "the local questions are marked up");
  for (const question of faq.mainEntity) {
    assert.ok(
      html.includes(question.name.replace(/&/g, "&amp;")),
      `the marked-up question is visible: ${question.name}`,
    );
    assert.ok(question.acceptedAnswer.text.length > 80, question.name);
  }
});

test("search engines are allowed in and pointed at the sitemap", async () => {
  const robots = await readFile(path.join(output, "robots.txt"), "utf8");
  const config = await readFile(path.join(root, "netlify.toml"), "utf8");

  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, /^Allow: \/$/m);
  assert.match(robots, new RegExp(`^Sitemap: ${origin}/sitemap\\.xml$`, "m"));
  assert.doesNotMatch(config, /x-robots-tag/i, "no response header blocks indexing");
  for (const name of indexedPages) {
    const sourcePath = path.join(root, name);
    // Generated pages (city landings) have no source file; check the built
    // document. Hand-written pages are checked at source so a build-time
    // transform cannot silently make them indexable.
    const html = existsSync(sourcePath)
      ? await readFile(sourcePath, "utf8")
      : documents.get(name);
    assert.match(html, /<meta name="robots" content="index,follow/, `${name}: source is indexable`);
  }
  for (const name of privatePages) {
    const source = await readFile(path.join(root, name), "utf8");
    assert.match(source, /<meta name="robots" content="noindex/, `${name}: source is kept out of search`);
    assert.ok(!sitemap.includes(pageUrl(name)), `${name}: kept out of sitemap`);
  }
  // Deploy previews and branch deploys are deliberately kept out of the index;
  // production must be the only context that ships the indexable build.
  const build = await readFile(path.join(root, "scripts/build.mjs"), "utf8");
  assert.match(build, /process\.env\.CONTEXT !== "production"/);
});
