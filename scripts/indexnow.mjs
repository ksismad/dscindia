import { readFile } from "node:fs/promises";

const site = process.env.SITE_URL || "https://dsc-india.netlify.app";
const key = (await readFile("indexnow-key.txt", "utf8")).trim();
if (!key) throw new Error("indexnow-key.txt is empty");

const sitemap = await fetch(`${site}/sitemap.xml`, {
  headers: { accept: "application/xml" },
});
if (!sitemap.ok) throw new Error(`sitemap request failed: ${sitemap.status}`);
const xml = await sitemap.text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((match) => match[1].trim())
  .filter((url) => url.startsWith(`${site}/`));
if (urls.length === 0) throw new Error("sitemap contains no URLs");

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(site).host,
    key,
    keyLocation: `${site}/indexnow-key.txt`,
    urlList: urls,
  }),
});

console.log(`IndexNow ${response.status} for ${urls.length} URLs`);
if (!response.ok) {
  console.error(await response.text());
  process.exitCode = 1;
}
