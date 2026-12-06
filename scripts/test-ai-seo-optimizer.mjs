import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {
  applyProposal,
  optimize,
  pageFacts,
  pages,
  validateProposals,
} from "./ai-seo-optimizer.mjs";

const html = `<!doctype html><html><head><meta name="description" content="Current description."><title>Existing page title | DSC India</title></head><body><h1>Digital Signature Certificate guidance</h1><p>Facts &amp; details.</p></body></html>`;
const facts = [pageFacts("index.html", html)];
const valid = [
  {
    file: "index.html",
    title: "Digital Signature Certificate in India | DSC India",
    description:
      "Understand Digital Signature Certificate options in India and check the relevant portal requirements before making an enquiry with DSC India.",
  },
];

assert.equal(validateProposals(valid, facts).get("index.html").title, valid[0].title);
const changed = applyProposal(html, valid[0], "index.html");
assert.match(changed, /<title>Digital Signature Certificate in India \| DSC India<\/title>/);
assert.match(changed, /name="description" content="Understand Digital Signature Certificate/);
assert.equal((changed.match(/<h1\b/g) ?? []).length, 1);
assert.equal((changed.match(/<meta name="description"/g) ?? []).length, 1);

for (const invalid of [
  [{ ...valid[0], title: "Best Digital Signature Certificate in India | DSC India" }],
  [{ ...valid[0], description: `${valid[0].description} Guaranteed!` }],
  [{ ...valid[0], description: `${valid[0].description.slice(0, 99)}<` }],
  [{ ...valid[0], file: "unexpected.html" }],
  [valid[0], valid[0]],
]) {
  assert.throws(() => validateProposals(invalid, facts));
}

assert.throws(
  () => applyProposal("<html><title>Only one field</title></html>", valid[0], "index.html"),
  /exactly one title and description/,
);

const temporaryDirectory = await mkdtemp(path.join(os.tmpdir(), "dscindia-ai-seo-"));
const originalFetch = globalThis.fetch;
try {
  const fixture = `<!doctype html><html><head><meta name="description" content="Original page description."><title>Existing page title | DSC India</title></head><body><h1>Digital Signature Certificate guidance</h1><p>Keep this body unchanged.</p></body></html>`;
  for (const file of pages) {
    await writeFile(path.join(temporaryDirectory, file), fixture);
  }
  globalThis.fetch = async (url, options) => {
    assert.match(url, /^https:\/\/generativelanguage\.googleapis\.com\/v1beta\/models\//);
    assert.equal(options.headers["x-goog-api-key"], "test-key");
    const request = JSON.parse(options.body);
    assert.equal(request.generationConfig.responseMimeType, "application/json");
    const proposals = pages.map((file) => ({
      file,
      title: "Digital Signature Certificate guidance | DSC India",
      description:
        "Check Digital Signature Certificate guidance and current portal requirements before making an enquiry with DSC India.",
    }));
    return {
      ok: true,
      json: async () => ({
        candidates: [{ content: { parts: [{ text: JSON.stringify({ pages: proposals }) }] } }],
      }),
    };
  };
  await optimize({ apiKey: "test-key", directory: temporaryDirectory });
  const updated = await readFile(path.join(temporaryDirectory, "index.html"), "utf8");
  assert.match(updated, /<title>Digital Signature Certificate guidance \| DSC India<\/title>/);
  assert.match(updated, /Keep this body unchanged/);

  globalThis.fetch = async () => ({
    ok: true,
    json: async () => ({
      candidates: [{
        content: {
          parts: [{
            text: JSON.stringify({
              pages: pages.map((file) => ({
                file,
                title: "Best Digital Signature Certificate guidance | DSC India",
                description:
                  "Check Digital Signature Certificate guidance and current portal requirements before making an enquiry with DSC India.",
              })),
            }),
          }],
        },
      }],
    }),
  });
  await assert.rejects(
    optimize({ apiKey: "test-key", directory: temporaryDirectory }),
    /unsupported promotional claim/,
  );
  assert.equal(await readFile(path.join(temporaryDirectory, "index.html"), "utf8"), updated);
} finally {
  globalThis.fetch = originalFetch;
  await rm(temporaryDirectory, { recursive: true, force: true });
}
console.log("Passed: metadata allowlist, length and claim checks, HTML escaping boundary, and safe updates.");
