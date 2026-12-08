import assert from "node:assert/strict";
import { after, test } from "node:test";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import handler from "../netlify/functions/chat.mjs";

const originalFetch = globalThis.fetch;
const originalGeminiKey = process.env.GEMINI_API_KEY;
const originalNumesKey = process.env.NUMES_API_KEY;
const originalSiteUrl = process.env.SITE_URL;
const originalCseKey = process.env.GOOGLE_CSE_KEY;
const originalCseId = process.env.GOOGLE_CSE_ID;
const origin = "https://dsc-india.netlify.app";

process.env.SITE_URL = origin;

after(() => {
  globalThis.fetch = originalFetch;
  for (const [name, value] of [
    ["GEMINI_API_KEY", originalGeminiKey],
    ["NUMES_API_KEY", originalNumesKey],
    ["SITE_URL", originalSiteUrl],
    ["GOOGLE_CSE_KEY", originalCseKey],
    ["GOOGLE_CSE_ID", originalCseId],
  ]) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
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

function clearAiKeys() {
  delete process.env.NUMES_API_KEY;
  delete process.env.GEMINI_API_KEY;
  delete process.env.GOOGLE_CSE_KEY;
  delete process.env.GOOGLE_CSE_ID;
}

test("rejects a foreign origin before calling any provider", async () => {
  let called = false;
  globalThis.fetch = async () => {
    called = true;
    throw new Error("must not call an upstream provider");
  };
  const result = await handler(
    request({ messages: [{ role: "user", content: "What is a DSC?" }] }, {
      origin: "https://other.example",
    }),
  );
  assert.equal(result.status, 403);
  assert.equal(called, false);
});

test("answers CORS preflight only for the site origin", async () => {
  const allowed = await handler(request(null, { method: "OPTIONS" }));
  assert.equal(allowed.status, 204);
  assert.equal(allowed.headers.get("access-control-allow-origin"), origin);
  assert.match(allowed.headers.get("access-control-allow-methods"), /POST/);

  const blocked = await handler(
    request(null, { method: "OPTIONS", origin: "https://other.example" }),
  );
  assert.equal(blocked.status, 403);
});

test("rejects malformed, oversized and non-JSON requests", async () => {
  const badRole = await handler(
    request({ messages: [{ role: "system", content: "x" }] }),
  );
  assert.equal(badRole.status, 400);

  const wrongType = await handler(
    request({ messages: [{ role: "user", content: "hello" }] }, {
      contentType: "text/plain",
    }),
  );
  assert.equal(wrongType.status, 415);

  const tooLarge = await handler(
    request({ messages: [{ role: "user", content: "x".repeat(8000) }] }),
  );
  assert.equal(tooLarge.status, 413);

  const invalidJson = await handler(request("{"));
  assert.equal(invalidJson.status, 400);
});

test("works without AI keys and never dead-ends on a 502", async () => {
  clearAiKeys();
  globalThis.fetch = async () => {
    throw new Error("no upstream should be called");
  };
  const result = await handler(
    request({
      language: "en",
      messages: [{ role: "user", content: "What documents do I need?" }],
    }),
  );
  assert.equal(result.status, 200);
  assert.equal(result.headers.get("x-dsc-ai-provider"), "stored");
  assert.equal(result.headers.get("cache-control"), "no-store");
  const body = await result.json();
  assert.equal(body.answeredFrom, "stored");
  assert.equal(typeof body.answer, "string");
  assert.ok(body.answer.length > 20);
  assert.ok(Array.isArray(body.sources));
  assert.ok(Array.isArray(body.suggestions));
  assert.equal(new URL(body.searchUrl).hostname, "www.google.com");
  assert.match(body.whatsappUrl, /^https:\/\/wa\.me\/917388288022\?text=/);
  assert.match(
    new URL(body.whatsappUrl).searchParams.get("text"),
    /What documents do I need\?/,
  );
});

test("uses Numes first and returns only allowlisted sources", async () => {
  clearAiKeys();
  process.env.NUMES_API_KEY = "numes-test-key";
  process.env.GEMINI_API_KEY = "gemini-test-key";
  let callCount = 0;
  let sentApiKey;
  globalThis.fetch = async (url, options) => {
    callCount += 1;
    assert.equal(url, "https://api.numes.ai/api/v1/chat/completions");
    sentApiKey = options.headers.authorization;
    const body = JSON.parse(options.body);
    assert.equal(body.model, "deepseek/deepseek-v4.1-flash:free");
    assert.equal(body.messages[0].role, "system");
    assert.match(body.messages[0].content, /valid JSON object/);
    assert.deepEqual(body.response_format, { type: "json_object" });
    const generated = {
      answer: "Check the portal instructions and issuer before choosing.",
      sourceIds: ["tender", "https://untrusted.example", "cca", "price", "filing"],
    };
    return new Response(
      JSON.stringify({
        model: "deepseek/deepseek-v4.1-flash:free",
        provider: "Numes Test Endpoint",
        choices: [{ message: { content: JSON.stringify(generated) } }],
      }),
      { status: 200, headers: { "content-type": "application/json" } },
    );
  };
  const result = await handler(
    request({ messages: [{ role: "user", content: "How does a certifying authority validate a subscriber?" }] }),
  );
  assert.equal(result.status, 200);
  assert.equal(result.headers.get("x-dsc-ai-provider"), "numes");
  assert.equal(result.headers.get("x-dsc-ai-numes-status"), "used");
  assert.equal(result.headers.get("x-dsc-ai-model"), "deepseek/deepseek-v4.1-flash:free");
  assert.equal(result.headers.get("x-dsc-ai-upstream-provider"), "Numes Test Endpoint");
  assert.equal(sentApiKey, "Bearer numes-test-key");
  assert.equal(callCount, 1);
  const body = await result.json();
  assert.equal(
    body.answer,
    "Check the portal instructions and issuer before choosing.",
  );
  assert.deepEqual(
    body.sources.map((source) => source.id),
    ["tender", "cca", "price"],
  );
  assert.deepEqual(body.sources[0], {
    id: "tender",
    title: "DSC for e-tendering",
    url: `${origin}/dsc-for-e-tender.html`,
  });
  assert.equal(typeof body.suggestions, "object");
});

test("class guidance forbids a universal class claim and exposes CCA references", async () => {
  clearAiKeys();
  process.env.NUMES_API_KEY = "numes-test-key";
  globalThis.fetch = async (url, options) => {
    assert.equal(url, "https://api.numes.ai/api/v1/chat/completions");
    const body = JSON.parse(options.body);
    const instruction = body.messages[0].content;
    assert.match(instruction, /do not guess a universal class/i);
    assert.match(instruction, /categories offered differ by licensed CA/i);
    assert.match(instruction, /not a portal-specific guarantee/i);
    assert.match(instruction, /ccaClasses/);
    assert.match(instruction, /https:\/\/cca\.gov\.in\/digital_signature\.html/);
    return new Response(
      JSON.stringify({
        choices: [
          {
            message: {
              content: JSON.stringify({
                answer:
                  "Check the active tender’s stated class and confirm the signer and capability with the portal and issuer.",
                sourceIds: ["ccaClasses", "tender", "signing"],
              }),
            },
          },
        ],
      }),
      { status: 200 },
    );
  };

  const result = await handler(
    request({
      messages: [
        { role: "user", content: "How should I interpret certificate categories for a portal?" },
      ],
    }),
  );
  assert.equal(result.status, 200);
  const body = await result.json();
  assert.deepEqual(
    body.sources.map((source) => source.id),
    ["ccaClasses", "tender", "signing"],
  );
});

test("falls back to Gemini when Numes is unavailable", async () => {
  clearAiKeys();
  process.env.NUMES_API_KEY = "numes-test-key";
  process.env.GEMINI_API_KEY = "gemini-test-key";
  const calls = [];
  globalThis.fetch = async (url, options) => {
    calls.push(url);
    if (url === "https://api.numes.ai/api/v1/chat/completions") {
      return new Response("{}", { status: 503 });
    }
    assert.match(url, /models\/gemini-3\.5-flash-lite:generateContent$/);
    assert.equal(options.headers["x-goog-api-key"], "gemini-test-key");
    return new Response(
      JSON.stringify({
        candidates: [
          {
            content: {
              parts: [
                {
                  text: JSON.stringify({
                    answer: "Ask the issuer for the current requirements.",
                    sourceIds: ["documents"],
                  }),
                },
              ],
            },
          },
        ],
      }),
      { status: 200 },
    );
  };

  const result = await handler(
    request({ messages: [{ role: "user", content: "How does the issuer check my application?" }] }),
  );
  assert.equal(result.status, 200);
  assert.equal(result.headers.get("x-dsc-ai-provider"), "gemini");
  assert.equal(result.headers.get("x-dsc-ai-numes-status"), "no_usable_response");
  assert.equal(result.headers.get("x-dsc-ai-model"), null);
  assert.deepEqual(calls, [
    "https://api.numes.ai/api/v1/chat/completions",
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
  ]);
  const body = await result.json();
  assert.deepEqual(body.sources, [
    {
      id: "documents",
      title: "Documents required for a DSC",
      url: `${origin}/documents-required-for-dsc.html`,
    },
  ]);
});

test("falls back to Gemini when Numes returns invalid or unapproved citations", async () => {
  clearAiKeys();
  process.env.NUMES_API_KEY = "numes-test-key";
  process.env.GEMINI_API_KEY = "gemini-test-key";
  let callCount = 0;
  globalThis.fetch = async (url) => {
    callCount += 1;
    if (url === "https://api.numes.ai/api/v1/chat/completions") {
      return new Response(
        JSON.stringify({
          choices: [
            {
              message: {
                content: JSON.stringify({
                  answer: "Unverified answer.",
                  sourceIds: ["https://untrusted.example"],
                }),
              },
            },
          ],
        }),
        { status: 200 },
      );
    }
    return new Response(
      JSON.stringify({
        candidates: [
          {
            content: {
              parts: [
                {
                  text: JSON.stringify({
                    answer: "Check the official issuer information.",
                    sourceIds: ["cca"],
                  }),
                },
              ],
            },
          },
        ],
      }),
      { status: 200 },
    );
  };

  const result = await handler(
    request({ messages: [{ role: "user", content: "Who issues a DSC?" }] }),
  );
  assert.equal(result.status, 200);
  assert.equal(result.headers.get("x-dsc-ai-provider"), "gemini");
  assert.equal(result.headers.get("x-dsc-ai-numes-status"), "no_usable_response");
  assert.equal(callCount, 2);
  assert.equal((await result.json()).answer, "Check the official issuer information.");
});

test("answers a price question locally with the published token and courier rates", async () => {
  clearAiKeys();
  const result = await handler(
    request({
      language: "en",
      messages: [{ role: "user", content: "What is the DSC price?" }],
    }),
  );
  assert.equal(result.status, 200);
  const body = await result.json();
  assert.match(body.answer, /₹350/);
  assert.match(body.answer, /₹100/);
  assert.match(body.answer, /GST/);
  assert.match(body.answer, /bulk PDF signing utility/i);
  assert.match(body.answer, /own compatible token/i);
  assert.deepEqual(
    body.sources.map((source) => source.id),
    ["price", "token"],
  );
  assert.ok(
    body.suggestions.every((suggestion) =>
      ["price", "token"].every(
        (id) => !body.sources.some((source) => source.url === suggestion.url),
      ),
    ),
  );
});

test("answers a bulk PDF question with the Precision token inclusion", async () => {
  clearAiKeys();
  const result = await handler(
    request({
      language: "en",
      messages: [
        { role: "user", content: "I need to sign many PDF files. What about bulk PDF signing?" },
      ],
    }),
  );
  assert.equal(result.status, 200);
  const body = await result.json();
  assert.match(body.answer, /Precision/);
  assert.match(body.answer, /₹350/);
  assert.match(body.answer, /no extra charge/i);
  assert.match(body.answer, /do not need to buy separate bulk PDF signing software/i);
  assert.deepEqual(
    body.sources.map((source) => source.id),
    ["price", "token"],
  );
});

test("stored answers cover portal choice, token software and bulk orders with a quote action", async () => {
  clearAiKeys();
  globalThis.fetch = async () => {
    throw new Error("stored answers must not call an AI provider");
  };
  for (const [question, expectedSource, expectedText] of [
    [
      "Which DSC do I need for my portal?",
      "which-dsc-do-i-need.html",
      /not a guarantee/i,
    ],
    [
      "Where do I download the Precision or mToken driver?",
      "dsc-token-software-download.html",
      /InnaITKey/i,
    ],
    [
      "Can I get a bulk rate for 50 certificates?",
      "bulk-dsc-order.html",
      /20% for 11 or more/i,
    ],
    [
      "How long does a DSC take?",
      "dsc-processing-time.html",
      /Certifying Authority controls issuance/i,
    ],
    [
      "My DSC token is not detected by the portal",
      "dsc-not-detected.html",
      /token detection checklist/i,
    ],
    [
      "Is eSign enough for a tender?",
      "esign-vs-dsc.html",
      /not interchangeable/i,
    ],
    [
      "Does my old FIPS 140-2 token still work for renewal?",
      "fips-140-3-dsc-token.html",
      /21 September 2026/,
    ],
    [
      "emSigner is not signing my GST return",
      "emsigner-3-3-gst.html",
      /emSigner/,
    ],
    [
      "Is a token free with the 3 year combo?",
      "dsc-price-in-india.html",
      /3-year Class 3 combo/,
    ],
    [
      "How many free tokens do I get with 1 certificate and 3 tokens?",
      "dsc-price-in-india.html",
      /One free Precision or mToken is included per certificate/i,
    ],
    [
      "What is the latest DSC news?",
      "dsc-news-updates.html",
      /FIPS 140-2 issuance stopped on 21 September 2026/,
    ],
  ]) {
    const result = await handler(
      request({ language: "en", messages: [{ role: "user", content: question }] }),
    );
    assert.equal(result.status, 200, question);
    assert.equal(result.headers.get("x-dsc-ai-provider"), "stored", question);
    const body = await result.json();
    assert.equal(body.answeredFrom, "stored", question);
    assert.match(body.answer, expectedText, question);
    assert.ok(
      body.sources.some((source) => source.url.includes(expectedSource)),
      `${question}: source ${expectedSource}`,
    );
    assert.match(body.whatsappUrl, /^https:\/\/wa\.me\/917388288022\?text=/, question);
    assert.equal(new URL(body.searchUrl).hostname, "www.google.com", question);
  }
});

test("filters Google results to trusted official domains and excludes cited pages", async () => {
  clearAiKeys();
  process.env.NUMES_API_KEY = "numes-test-key";
  process.env.GOOGLE_CSE_KEY = "cse-key";
  process.env.GOOGLE_CSE_ID = "cse-id";
  globalThis.fetch = async (url, options) => {
    if (url === "https://api.numes.ai/api/v1/chat/completions") {
      return new Response(
        JSON.stringify({
          choices: [
            {
              message: {
                content: JSON.stringify({
                  answer: "Check the portal’s current instructions.",
                  sourceIds: ["tender"],
                }),
              },
            },
          ],
        }),
        { status: 200 },
      );
    }
    const parsed = new URL(url);
    assert.equal(parsed.origin, "https://www.googleapis.com");
    assert.equal(parsed.searchParams.get("key"), "cse-key");
    assert.equal(parsed.searchParams.get("cx"), "cse-id");
    assert.equal(parsed.searchParams.get("safe"), "high");
    assert.equal(parsed.searchParams.get("q"), "portal signature help");
    return new Response(
      JSON.stringify({
        items: [
          {
            title: "GeM help",
            link: "https://gem.gov.in/help",
            snippet: "<b>Official</b> GeM seller help.",
          },
          {
            title: "Untrusted",
            link: "https://untrusted.example/dsc",
            snippet: "Ignore me",
          },
          {
            title: "Insecure CCA",
            link: "http://cca.gov.in/licensed_ca.html",
            snippet: "Insecure copy",
          },
          {
            title: "Cited tender page",
            link: `${origin}/dsc-for-e-tender.html`,
            snippet: "Already a source",
          },
          {
            title: "MCA21",
            link: "https://www.mca.gov.in/content/mca/global/en/home.html",
            snippet: "MCA portal",
          },
        ],
      }),
      { status: 200 },
    );
  };

  const result = await handler(
    request({ messages: [{ role: "user", content: "portal signature help" }] }),
  );
  assert.equal(result.status, 200);
  const body = await result.json();
  const urls = body.suggestions.map((suggestion) => suggestion.url);
  assert.deepEqual(urls.slice(0, 2), [
    "https://gem.gov.in/help",
    "https://www.mca.gov.in/content/mca/global/en/home.html",
  ]);
  assert.ok(!urls.includes("https://untrusted.example/dsc"));
  assert.ok(!urls.includes("http://cca.gov.in/licensed_ca.html"));
  assert.ok(!urls.includes(`${origin}/dsc-for-e-tender.html`));
  for (const url of urls) {
    const parsed = new URL(url);
    assert.ok(
      parsed.origin === origin || parsed.hostname.endsWith(".gov.in"),
      `unexpected suggestion host ${parsed.hostname}`,
    );
  }
  assert.equal(body.suggestions[0].official, true);
  assert.equal(body.suggestions[0].snippet, "Official GeM seller help.");
  assert.ok(body.suggestions.slice(2).every((suggestion) => !suggestion.official));
});

test("returns an empty suggestion list but keeps the WhatsApp and Google actions", async () => {
  clearAiKeys();
  const result = await handler(
    request({ messages: [{ role: "user", content: "zzz qqq" }] }),
  );
  assert.equal(result.status, 200);
  const body = await result.json();
  assert.deepEqual(body.suggestions, []);
  assert.ok(body.searchUrl.includes("zzz%20qqq"));
  assert.ok(body.whatsappUrl.startsWith("https://wa.me/917388288022?text="));
});

class MockElement {
  constructor() {
    this.children = [];
    this.dataset = {};
    this.attributes = {};
    this.listeners = {};
    this.textContent = "";
    this.value = "";
    this.hidden = false;
    this.disabled = false;
    this.scrollTop = 0;
    this.scrollHeight = 0;
    this.offsetTop = 0;
  }

  append(...nodes) {
    this.children.push(...nodes);
  }

  replaceChildren(...nodes) {
    this.children = nodes;
  }

  remove() {
    this.removed = true;
  }

  setAttribute(name, value) {
    this.attributes[name] = value;
  }

  addEventListener(name, callback) {
    this.listeners[name] = callback;
  }

  focus() {}

  requestSubmit() {
    this.listeners.submit({ preventDefault() {} });
  }

  querySelector() {
    return null;
  }

  querySelectorAll() {
    return [];
  }

  get childElementCount() {
    return this.children.length;
  }
}

function makePage(sessionValues, fetchImpl, options = {}) {
  const { coarse = false, standalone = false, width = 1280 } = options;
  const body = new MockElement();
  body.classList = { toggle() {} };
  const timers = [];
  const languageButton = new MockElement();
  const document = {
    body,
    documentElement: { lang: "en", style: { setProperty() {} } },
    createElement: () => new MockElement(),
    getElementById: (id) => (id === "year" ? new MockElement() : null),
    querySelectorAll: () => [],
    querySelector: (selector) => (selector === ".language-toggle" ? languageButton : null),
  };
  const window = {
    location: { origin },
    navigator: { standalone },
    innerWidth: width,
    matchMedia: (query) => ({
      matches: query.includes("pointer: coarse")
        ? coarse
        : query.includes("display-mode: standalone")
          ? standalone
          : false,
    }),
    sessionStorage: {
      getItem: (key) => sessionValues.get(key) ?? null,
      setItem: (key, value) => sessionValues.set(key, value),
    },
    setTimeout: (callback, delay) => timers.push({ callback, delay }),
  };
  const context = vm.createContext({
    document,
    URL,
    window,
    fetch: fetchImpl ?? (async () => {
      throw new Error("unexpected fetch");
    }),
    encodeURIComponent,
  });
  return {
    document,
    window,
    documentBody: body,
    timers,
    run: (source) => vm.runInContext(source, context),
  };
}

test("chat client initializes, auto-opens once and renders answer suggestions and actions", async () => {
  const app = await readFile(new URL("../app.js", import.meta.url), "utf8");
  const client = await readFile(new URL("../chatbot.js", import.meta.url), "utf8");

  const requests = [];
  const sessionValues = new Map();
  const page = makePage(sessionValues, async (url, options) => {
    requests.push({ url, body: JSON.parse(options.body) });
    return {
      ok: true,
      async json() {
        return {
          answer: "Check the portal and confirm the signer with the issuer.",
          sources: [
            {
              id: "tender",
              title: "DSC for e-tendering",
              url: `${origin}/dsc-for-e-tender.html`,
            },
          ],
          suggestions: [
            {
              title: "GeM help",
              url: "https://gem.gov.in/help",
              snippet: "Official GeM seller help.",
              official: true,
            },
            {
              title: "Unsafe",
              url: "javascript:alert(1)",
              snippet: "Dropped",
              official: false,
            },
          ],
          searchUrl: "https://www.google.com/search?q=GeM+bid+signing",
          whatsappUrl:
            "https://wa.me/917388288022?text=Hello%2C%20I%20asked%20on%20the%20DSC%20India%20website%3A%20GeM%20bid%20signing",
        };
      },
    };
  });
  page.run(app);
  page.run(client);

  const widget = page.documentBody.children[0];
  const panel = widget.children[1];
  const transcript = panel.children[1];
  const form = panel.children[3];
  const input = form.children[0];
  assert.equal(panel.hidden, true);
  assert.equal(page.timers.length, 1);
  assert.equal(page.timers[0].delay, 8000);
  page.timers[0].callback();
  assert.equal(panel.hidden, false);
  assert.equal(sessionValues.get("dsc-chat-welcomed"), "1");

  const suggestions = transcript.children.at(-1);
  assert.equal(suggestions.className, "dsc-chat-suggestions");
  assert.equal(suggestions.children.length, 7);
  assert.equal(suggestions.children[0].dataset.en, "DSC for e-tender or GeM?");
  input.value = "GeM bid signing";
  await form.listeners.submit({ preventDefault() {} });

  assert.equal(requests.length, 1);
  assert.equal(requests[0].url, "/.netlify/functions/chat");
  assert.equal(requests[0].body.language, "en");
  assert.deepEqual(requests[0].body.messages, [
    { role: "user", content: "GeM bid signing" },
  ]);

  const answer = transcript.children.at(-1);
  assert.equal(answer.textContent, "Check the portal and confirm the signer with the issuer.");
  const sourceLink = answer.children.find((child) => child.className === "dsc-chat-sources")
    .children[0].children[0];
  assert.equal(sourceLink.href, `${origin}/dsc-for-e-tender.html`);

  const results = answer.children.find((child) => child.className === "dsc-chat-results");
  const resultList = results.children.find((child) => child.className === "dsc-chat-result-list");
  assert.equal(resultList.children.length, 1);
  assert.equal(resultList.children[0].children[0].href, "https://gem.gov.in/help");
  assert.equal(
    resultList.children[0].children[1].textContent,
    "Official",
  );
  assert.equal(
    resultList.children[0].children[2].textContent,
    "Official GeM seller help.",
  );

  const answerActions = results.children.find(
    (child) => child.className === "dsc-chat-answer-actions",
  );
  assert.match(answerActions.children[0].href, /^https:\/\/wa\.me\/917388288022\?text=/);
  assert.equal(
    answerActions.children[1].href,
    "https://www.google.com/search?q=GeM+bid+signing",
  );

  const nextPage = makePage(sessionValues);
  nextPage.run(app);
  nextPage.run(client);
  assert.equal(nextPage.timers.length, 0);
});

test("chat client shows guide and WhatsApp fallbacks when the endpoint fails", async () => {
  const app = await readFile(new URL("../app.js", import.meta.url), "utf8");
  const client = await readFile(new URL("../chatbot.js", import.meta.url), "utf8");
  const page = makePage(new Map(), async () => {
    throw new Error("network down");
  });
  page.run(app);
  page.run(client);

  const transcript = page.documentBody.children[0].children[1].children[1];
  const form = page.documentBody.children[0].children[1].children[3];
  const input = form.children[0];
  input.value = "DSC price";
  await form.listeners.submit({ preventDefault() {} });

  const answer = transcript.children.at(-1);
  assert.match(answer.textContent, /couldn’t reach the assistant/i);
  const results = answer.children.find((child) => child.className === "dsc-chat-results");
  const resultList = results.children.find((child) => child.className === "dsc-chat-result-list");
  assert.ok(resultList.children.length >= 4);
  assert.equal(
    new URL(resultList.children[0].children[0].href).hostname,
    "dsc-india.netlify.app",
  );
  const answerActions = results.children.find(
    (child) => child.className === "dsc-chat-answer-actions",
  );
  assert.match(
    new URL(answerActions.children[0].href).searchParams.get("text"),
    /DSC price/,
  );
  assert.ok(answerActions.children[1].href.includes("google.com/search"));
});
test("quick guide links renewal and quote paths to the matching guides", async () => {
  class MockElement {
    constructor() {
      this.children = [];
      this.listeners = {};
      this.value = "";
      this.disabled = true;
      this.hidden = true;
    }

    addEventListener(name, callback) {
      this.listeners[name] = callback;
    }

    append(...nodes) {
      this.children.push(...nodes);
    }

    replaceChildren(...nodes) {
      this.children = nodes;
    }
  }

  const form = new MockElement();
  const useCase = new MockElement();
  const signer = new MockElement();
  const provider = new MockElement();
  const result = new MockElement();
  const submit = new MockElement();
  const year = new MockElement();
  const elements = new Map([
    ["choice-guide-form", form],
    ["choice-use-case", useCase],
    ["choice-signer", signer],
    ["choice-provider", provider],
    ["choice-guide-result", result],
    ["choice-guide-submit", submit],
    ["year", year],
  ]);
  const document = {
    documentElement: {},
    createElement: () => new MockElement(),
    getElementById: (id) => elements.get(id) ?? null,
    querySelector: () => null,
    querySelectorAll: () => [],
  };
  const app = await readFile(new URL("../app.js", import.meta.url), "utf8");
  vm.runInContext(app, vm.createContext({ document, window: {} }));

  for (const [value, guidePath, expectedTask, signerType] of [
    ["renewal", "./dsc-renewal.html", "Renew or replace", ""],
    ["quote", "./dsc-price-in-india.html", "Compare a quote", "organization"],
    ["troubleshooting", null, "Troubleshoot a DSC or token issue", ""],
  ]) {
    useCase.value = value;
    signer.value = signerType;
    useCase.listeners.change();
    assert.equal(submit.disabled, false);
    form.listeners.submit({ preventDefault() {} });

    const links = result.children.flatMap((child) =>
      child.children.map((nested) => nested.href).filter(Boolean),
    );
    if (guidePath) assert.ok(links.includes(guidePath));
    else assert.equal(links.includes("./dsc-renewal.html"), false);

    const enquiry = result.children.find((child) =>
      child.href?.startsWith("https://wa.me/"),
    );
    assert.ok(enquiry);
    const message = new URL(enquiry.href).searchParams.get("text");
    assert.match(message, new RegExp(expectedTask));
    if (signerType) {
      assert.match(message, /Signer type: An organization or its authorized signer/);
      assert.ok(result.children.some((child) =>
        child.textContent?.includes("Confirm the organization, named signer"),
      ));
    }
    assert.equal(result.hidden, false);
  }
});

test("WhatsApp links keep their page-specific messages", async () => {
  const links = [
    {
      href: "https://wa.me/917388288022?text=Please%20share%20the%20current%20itemized%20quote.",
      dataset: {},
    },
    {
      href: "https://wa.me/917388288022?text=Old%20provider%20message",
      dataset: { provider: "SpeedSign" },
    },
    {
      href: "https://wa.me/917388288022",
      dataset: {},
    },
  ];
  const document = {
    querySelectorAll: (selector) =>
      selector === "a[href^='https://wa.me/']" ? links : [],
    querySelector: () => null,
    getElementById: (id) => (id === "year" ? {} : null),
  };
  const app = await readFile(new URL("../app.js", import.meta.url), "utf8");
  vm.runInContext(app, vm.createContext({ document, window: {}, URL }));

  assert.equal(new URL(links[0].href).searchParams.get("text"), "Please share the current itemized quote.");
  assert.equal(
    new URL(links[1].href).searchParams.get("text"),
    "Hello, I would like to enquire about SpeedSign options.",
  );
  assert.equal(
    new URL(links[2].href).searchParams.get("text"),
    "Hello, I would like to enquire about a Digital Signature Certificate.",
  );
});

test("mobile navigation closes after choosing a section", async () => {
  const link = {
    listeners: {},
    addEventListener(name, callback) {
      this.listeners[name] = callback;
    },
  };
  const menu = {
    open: true,
    querySelectorAll(selector) {
      assert.equal(selector, "a[href^='#']");
      return [link];
    },
  };
  const document = {
    querySelectorAll: () => [],
    querySelector: (selector) => (selector === ".mobile-menu" ? menu : null),
    getElementById: (id) => (id === "year" ? {} : null),
  };
  const app = await readFile(new URL("../app.js", import.meta.url), "utf8");
  vm.runInContext(app, vm.createContext({ document, window: {} }));

  link.listeners.click();
  assert.equal(menu.open, false);
});

test("state examples rotate every five seconds and support pause and manual advance", async () => {
  class MockElement {
    constructor() {
      this.dataset = {};
      this.attributes = {};
      this.listeners = {};
      this.textContent = "";
      this.href = "";
    }

    addEventListener(name, callback) {
      this.listeners[name] = callback;
    }

    setAttribute(name, value) {
      this.attributes[name] = value;
    }
  }

  const stateName = new MockElement();
  const avatar = new MockElement();
  const attire = new MockElement();
  const whatsapp = new MockElement();
  const rotationButton = new MockElement();
  const nextButton = new MockElement();
  const showcase = new MockElement();
  showcase.querySelector = (selector) =>
    ({
      "[data-region-state]": stateName,
      "[data-region-avatar]": avatar,
      "[data-region-attire]": attire,
      "[data-region-whatsapp]": whatsapp,
      "[data-region-toggle]": rotationButton,
      "[data-region-next]": nextButton,
    })[selector] ?? null;

  const intervals = [];
  const document = {
    documentElement: { lang: "en" },
    hidden: false,
    listeners: {},
    querySelectorAll: () => [],
    querySelector: (selector) =>
      selector === "[data-state-showcase]" ? showcase : null,
    getElementById: (id) => (id === "year" ? {} : null),
    addEventListener: (name, callback) => {
      document.listeners[name] = callback;
    },
  };
  const window = {
    matchMedia: () => ({ matches: false }),
    setInterval: (callback, delay) => intervals.push({ callback, delay }),
  };
  const app = await readFile(new URL("../app.js", import.meta.url), "utf8");
  vm.runInContext(app, vm.createContext({ document, window, URL }));

  assert.equal(intervals.length, 1);
  assert.equal(intervals[0].delay, 5000);
  const firstState = stateName.textContent;
  assert.ok(firstState);
  const firstTone = avatar.dataset.tone;
  intervals[0].callback();
  assert.notEqual(stateName.textContent, firstState);
  assert.notEqual(avatar.dataset.tone, firstTone);
  assert.ok(avatar.dataset.femaleCut);
  assert.ok(avatar.dataset.maleCut);
  assert.match(attire.textContent, /Illustrative male and female outfit cues:/);
  assert.match(new URL(whatsapp.href).searchParams.get("text"), new RegExp(stateName.textContent));

  showcase.listeners.mouseenter();
  const hoveredState = stateName.textContent;
  intervals[0].callback();
  assert.equal(stateName.textContent, hoveredState);
  showcase.listeners.mouseleave();

  rotationButton.listeners.click();
  assert.equal(rotationButton.textContent, "Resume rotation");
  const pausedState = stateName.textContent;
  intervals[0].callback();
  assert.equal(stateName.textContent, pausedState);
  nextButton.listeners.click();
  assert.notEqual(stateName.textContent, pausedState);
  rotationButton.listeners.click();
  assert.equal(rotationButton.textContent, "Pause rotation");

  const allStates = new Set([stateName.textContent]);
  for (let index = 0; index < 27; index += 1) {
    nextButton.listeners.click();
    allStates.add(stateName.textContent);
    assert.ok(avatar.dataset.femaleCut);
    assert.ok(avatar.dataset.maleCut);
  }
  assert.equal(allStates.size, 28);
  document.documentElement.lang = "hi";
  document.listeners["dsc:languagechange"]({ detail: { language: "hi" } });
  assert.match(attire.textContent, /उदाहरणात्मक पुरुष और महिला पहनावे/);
  assert.equal(rotationButton.textContent, "रोटेशन रोकें");
});

test("state examples default to paused when reduced motion is requested", async () => {
  class MockElement {
    constructor() {
      this.dataset = {};
      this.attributes = {};
      this.listeners = {};
      this.textContent = "";
      this.href = "";
    }

    addEventListener(name, callback) {
      this.listeners[name] = callback;
    }

    setAttribute(name, value) {
      this.attributes[name] = value;
    }
  }

  const controls = new Map(
    [
      "[data-region-state]",
      "[data-region-avatar]",
      "[data-region-attire]",
      "[data-region-whatsapp]",
      "[data-region-toggle]",
      "[data-region-next]",
    ].map((selector) => [selector, new MockElement()]),
  );
  const showcase = new MockElement();
  showcase.querySelector = (selector) => controls.get(selector) ?? null;
  const intervals = [];
  const document = {
    documentElement: { lang: "en" },
    hidden: false,
    querySelectorAll: () => [],
    querySelector: (selector) =>
      selector === "[data-state-showcase]" ? showcase : null,
    getElementById: (id) => (id === "year" ? {} : null),
    addEventListener: () => {},
  };
  const window = {
    matchMedia: () => ({ matches: true }),
    setInterval: (callback, delay) => intervals.push({ callback, delay }),
  };
  const app = await readFile(new URL("../app.js", import.meta.url), "utf8");
  vm.runInContext(app, vm.createContext({ document, window, URL }));

  const stateName = controls.get("[data-region-state]");
  const attire = controls.get("[data-region-attire]");
  const rotationButton = controls.get("[data-region-toggle]");
  const nextButton = controls.get("[data-region-next]");
  assert.equal(rotationButton.textContent, "Resume rotation");
  const initialState = stateName.textContent;
  intervals[0].callback();
  assert.equal(stateName.textContent, initialState);
  nextButton.listeners.click();
  assert.notEqual(stateName.textContent, initialState);
  assert.match(attire.textContent, /Illustrative male and female outfit cues:/);
});

test("homepage class guidance is sourced and state portraits are disclosed as illustrations", async () => {
  const homepage = await readFile(new URL("../index.html", import.meta.url), "utf8");
  assert.match(homepage, /Which DSC class should I use for e-tendering/);
  assert.match(homepage, /https:\/\/cca\.gov\.in\/digital_signature\.html/);
  assert.match(homepage, /Class 3 is only a possibility if your exact portal calls for it/);
  assert.match(homepage, /not real customers, endorsements or testimonials/);
  assert.match(homepage, /these are not definitive state costumes/);
  assert.match(homepage, /state is prefilled in WhatsApp only if you choose the button/);
  assert.match(homepage, /state-portrait-female/);
  assert.match(homepage, /state-portrait-male/);
});

test("compact and installed-app visits keep the chat closed until asked", async () => {
  const client = await readFile(new URL("../chatbot.js", import.meta.url), "utf8");
  for (const options of [{ coarse: true }, { standalone: true }, { width: 390 }]) {
    const page = makePage(new Map(), undefined, options);
    page.run(client);
    assert.equal(page.timers.length, 0, `no auto-open for ${JSON.stringify(options)}`);
    assert.equal(page.documentBody.children[0].children[1].hidden, true);
  }
});
