import assert from "node:assert/strict";
import { after, test } from "node:test";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import handler from "../netlify/functions/chat.mjs";

const originalFetch = globalThis.fetch;
const originalKey = process.env.GEMINI_API_KEY;
const originalSiteUrl = process.env.SITE_URL;
const origin = "https://dsc-india.netlify.app";

process.env.SITE_URL = origin;

after(() => {
  globalThis.fetch = originalFetch;
  if (originalKey === undefined) delete process.env.GEMINI_API_KEY;
  else process.env.GEMINI_API_KEY = originalKey;
  if (originalSiteUrl === undefined) delete process.env.SITE_URL;
  else process.env.SITE_URL = originalSiteUrl;
});

function request(body, options = {}) {
  return new Request(`${origin}/.netlify/functions/chat`, {
    method: options.method ?? "POST",
    headers: {
      origin: options.origin ?? origin,
      "content-type": options.contentType ?? "application/json",
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

test("rejects a foreign origin before calling Gemini", async () => {
  let called = false;
  globalThis.fetch = async () => {
    called = true;
    throw new Error("must not call Gemini");
  };
  const result = await handler(
    request({ messages: [{ role: "user", content: "What is a DSC?" }] }, {
      origin: "https://other.example",
    }),
  );
  assert.equal(result.status, 403);
  assert.equal(called, false);
});

test("rejects malformed messages and reports missing server configuration", async () => {
  process.env.GEMINI_API_KEY = "test-key";
  const invalid = await handler(request({ messages: [{ role: "system", content: "x" }] }));
  assert.equal(invalid.status, 400);

  delete process.env.GEMINI_API_KEY;
  const unconfigured = await handler(
    request({ messages: [{ role: "user", content: "What is a DSC?" }] }),
  );
  assert.equal(unconfigured.status, 503);
});

test("returns only allowlisted sources from a structured Gemini response", async () => {
  process.env.GEMINI_API_KEY = "test-key";
  let sentApiKey;
  globalThis.fetch = async (url, options) => {
    assert.match(url, /models\/gemini-3\.5-flash-lite:generateContent$/);
    sentApiKey = options.headers["x-goog-api-key"];
    const generated = {
      answer: "Check the portal instructions and issuer before choosing.",
      sourceIds: ["tender", "https://untrusted.example", "cca", "price", "filing"],
    };
    return new Response(
      JSON.stringify({
        candidates: [{ content: { parts: [{ text: JSON.stringify(generated) }] } }],
      }),
      { status: 200, headers: { "content-type": "application/json" } },
    );
  };
  const result = await handler(
    request({ messages: [{ role: "user", content: "What DSC do I need for a tender?" }] }),
  );
  assert.equal(result.status, 200);
  assert.equal(sentApiKey, "test-key");
  assert.deepEqual(await result.json(), {
    answer: "Check the portal instructions and issuer before choosing.",
    sources: [
      {
        id: "tender",
        title: "DSC for e-tendering",
        url: `${origin}/dsc-for-e-tender.html`,
      },
      {
        id: "cca",
        title: "CCA licensed-CA directory",
        url: "https://cca.gov.in/licensed_ca.html",
      },
      {
        id: "price",
        title: "DSC price in India",
        url: `${origin}/dsc-price-in-india.html`,
      },
    ],
  });
});

test("chat client initializes and auto-opens only once per tab session", async () => {
  class MockElement {
    constructor() {
      this.children = [];
      this.dataset = {};
      this.attributes = {};
      this.textContent = "";
      this.value = "";
    }

    append(...nodes) {
      this.children.push(...nodes);
    }

    setAttribute(name, value) {
      this.attributes[name] = value;
    }

    addEventListener() {}

    focus() {}

    remove() {}

    get childElementCount() {
      return this.children.length;
    }
  }

  const app = await readFile(new URL("../app.js", import.meta.url), "utf8");
  const client = await readFile(new URL("../chatbot.js", import.meta.url), "utf8");

  function makePage(sessionValues) {
    class PageElement extends MockElement {}
    const body = new PageElement();
    const timers = [];
    const languageButton = new PageElement();
    const document = {
      body,
      documentElement: { lang: "en" },
      createElement: () => new PageElement(),
      getElementById: (id) => (id === "year" ? new PageElement() : null),
      querySelectorAll: () => [],
      querySelector: (selector) => (selector === ".language-toggle" ? languageButton : null),
    };
    const window = {
      sessionStorage: {
        getItem: (key) => sessionValues.get(key) ?? null,
        setItem: (key, value) => sessionValues.set(key, value),
      },
      setTimeout: (callback, delay) => timers.push({ callback, delay }),
    };
    const context = vm.createContext({ document, URL, window });
    vm.runInContext(app, context);
    vm.runInContext(client, context);
    return { body, timers };
  }

  const sessionValues = new Map();
  const firstPage = makePage(sessionValues);
  assert.equal(firstPage.body.children.length, 1);
  const panel = firstPage.body.children[0].children[1];
  assert.equal(panel.hidden, true);
  assert.equal(firstPage.timers.length, 1);
  assert.equal(firstPage.timers[0].delay, 8000);
  firstPage.timers[0].callback();
  assert.equal(panel.hidden, false);
  assert.equal(sessionValues.get("dsc-chat-welcomed"), "1");

  const nextPage = makePage(sessionValues);
  assert.equal(nextPage.timers.length, 0);
});

test("uses a safe fallback when the model cannot cite an approved source", async () => {
  process.env.GEMINI_API_KEY = "test-key";
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({
        candidates: [
          {
            content: {
              parts: [
                {
                  text: JSON.stringify({
                    answer: "Unsupported content must not be shown.",
                    sourceIds: [],
                  }),
                },
              ],
            },
          },
        ],
      }),
      { status: 200 },
    );
  const result = await handler(
    request({
      language: "en",
      messages: [{ role: "user", content: "What is today's exact price?" }],
    }),
  );
  assert.equal(result.status, 200);
  assert.deepEqual(await result.json(), {
    answer:
      "I can’t verify this from the available trusted sources. Please check with the relevant portal or issuer, or ask us on WhatsApp.",
    sources: [],
  });
});
