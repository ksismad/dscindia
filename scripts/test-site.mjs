import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");
const origin = process.env.SITE_URL || process.env.URL || "https://dsc-india.netlify.app";

/** Pages copied only for search-engine ownership verification, not content. */
const verificationPages = new Set(["googled0ad9d32fd69c840.html"]);

const files = (await readdir(output)).filter((name) => name.endsWith(".html"));
const assets = new Set(await readdir(output));
const pages = files.filter((name) => !verificationPages.has(name));
const documents = new Map(
  await Promise.all(
    files.map(async (name) => [name, await readFile(path.join(output, name), "utf8")]),
  ),
);
const sitemap = await readFile(path.join(output, "sitemap.xml"), "utf8");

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
  for (const name of pages) {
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
      const [filePart, fragment] = href.split("#");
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
