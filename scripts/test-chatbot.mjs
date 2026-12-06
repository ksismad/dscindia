import assert from "node:assert/strict";
import { after, test } from "node:test";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import handler from "../netlify/functions/chat.mjs";

const originalFetch = globalThis.fetch;
const originalGeminiKey = process.env.GEMINI_API_KEY;
const originalNumesKey = process.env.NUMES_API_KEY;
const originalSiteUrl = process.env.SITE_URL;
const origin = "https://dsc-india.netlify.app";

process.env.SITE_URL = origin;

after(() => {
  globalThis.fetch = originalFetch;
  if (originalGeminiKey === undefined) delete process.env.GEMINI_API_KEY;
  else process.env.GEMINI_API_KEY = originalGeminiKey;
  if (originalNumesKey === undefined) delete process.env.NUMES_API_KEY;
  else process.env.NUMES_API_KEY = originalNumesKey;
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

test("rejects a foreign origin before calling an AI provider", async () => {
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
  delete process.env.NUMES_API_KEY;
  process.env.GEMINI_API_KEY = "test-key";
  const invalid = await handler(request({ messages: [{ role: "system", content: "x" }] }));
  assert.equal(invalid.status, 400);

  delete process.env.GEMINI_API_KEY;
  const unconfigured = await handler(
    request({ messages: [{ role: "user", content: "What is a DSC?" }] }),
  );
  assert.equal(unconfigured.status, 503);
  assert.equal(unconfigured.headers.get("x-dsc-ai-numes-status"), "not_configured");
});

test("uses Numes first and returns only allowlisted sources", async () => {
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
    request({ messages: [{ role: "user", content: "What DSC do I need for a tender?" }] }),
  );
  assert.equal(result.status, 200);
  assert.equal(result.headers.get("x-dsc-ai-provider"), "numes");
  assert.equal(result.headers.get("x-dsc-ai-numes-status"), "used");
  assert.equal(result.headers.get("x-dsc-ai-model"), "deepseek/deepseek-v4.1-flash:free");
  assert.equal(result.headers.get("x-dsc-ai-upstream-provider"), "Numes Test Endpoint");
  assert.equal(sentApiKey, "Bearer numes-test-key");
  assert.equal(callCount, 1);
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

test("class guidance follows CCA categories and links to portal-specific checks", async () => {
  process.env.NUMES_API_KEY = "numes-test-key";
  delete process.env.GEMINI_API_KEY;
  globalThis.fetch = async (url, options) => {
    assert.equal(url, "https://api.numes.ai/api/v1/chat/completions");
    const body = JSON.parse(options.body);
    const instruction = body.messages[0].content;
    assert.match(instruction, /do not guess a universal class/i);
    assert.match(instruction, /categories offered differ by licensed CA/i);
    assert.match(instruction, /not a portal-specific guarantee/i);
    assert.match(instruction, /public requirement wording through the site's WhatsApp button/i);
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
        { role: "user", content: "Which DSC class will work for my e-tender?" },
      ],
    }),
  );
  assert.equal(result.status, 200);
  assert.deepEqual(await result.json(), {
    answer:
      "Check the active tender’s stated class and confirm the signer and capability with the portal and issuer.",
    sources: [
      {
        id: "ccaClasses",
        title: "CCA guidance on DSC categories",
        url: "https://cca.gov.in/digital_signature.html",
      },
      {
        id: "tender",
        title: "DSC for e-tendering",
        url: `${origin}/dsc-for-e-tender.html`,
      },
      {
        id: "signing",
        title: "Class 3 Signing vs Combo DSC",
        url: `${origin}/class-3-signing-vs-combo-dsc.html`,
      },
    ],
  });
});

test("falls back to Gemini when Numes is unavailable", async () => {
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
    request({ messages: [{ role: "user", content: "Which documents do I need?" }] }),
  );
  assert.equal(result.status, 200);
  assert.equal(result.headers.get("x-dsc-ai-provider"), "gemini");
  assert.equal(result.headers.get("x-dsc-ai-numes-status"), "no_usable_response");
  assert.equal(result.headers.get("x-dsc-ai-model"), null);
  assert.deepEqual(calls, [
    "https://api.numes.ai/api/v1/chat/completions",
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
  ]);
  assert.deepEqual(await result.json(), {
    answer: "Ask the issuer for the current requirements.",
    sources: [
      {
        id: "documents",
        title: "Documents required for a DSC",
        url: `${origin}/documents-required-for-dsc.html`,
      },
    ],
  });
});

test("falls back to Gemini when Numes returns invalid or unapproved citations", async () => {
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
  process.env.NUMES_API_KEY = "numes-test-key";
  process.env.GEMINI_API_KEY = "test-key";
  let callCount = 0;
  globalThis.fetch = async () => {
    callCount += 1;
    return new Response(
      JSON.stringify({
        choices: [
          {
            message: {
              content: JSON.stringify({
                answer: "Unsupported content must not be shown.",
                sourceIds: [],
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
      language: "en",
      messages: [{ role: "user", content: "What is today's exact price?" }],
    }),
  );
  assert.equal(result.status, 200);
  assert.equal(result.headers.get("x-dsc-ai-provider"), "numes");
  assert.deepEqual(await result.json(), {
    answer:
      "I can’t verify this from the available trusted sources. Please check with the relevant portal or issuer, or ask us on WhatsApp.",
    sources: [],
  });
  assert.equal(callCount, 1);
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
  vm.runInContext(app, vm.createContext({ document }));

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
  vm.runInContext(app, vm.createContext({ document, URL }));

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
  vm.runInContext(app, vm.createContext({ document }));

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
  const languageButton = new MockElement();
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
    querySelectorAll: () => [],
    querySelector: (selector) =>
      selector === "[data-state-showcase]"
        ? showcase
        : selector === ".language-toggle"
          ? languageButton
          : null,
    getElementById: (id) => (id === "year" ? {} : null),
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
  languageButton.listeners.click();
  assert.equal(document.documentElement.lang, "hi");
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
