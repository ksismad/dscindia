import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = await readFile(path.join(root, "lang.js"), "utf8");

/** A small DOM stand-in for the parts of lang.js that touch the page. */
function page({ device = ["en-IN"], stored = {}, translations = 2, toggles = 1 } = {}) {
  const element = (dataset = {}) => ({
    dataset: { ...dataset },
    innerHTML: "",
    textContent: "",
    placeholder: "",
    hidden: false,
    title: "",
    lang: "",
    attributes: {},
    listeners: {},
    addEventListener(type, listener) {
      (this.listeners[type] ??= []).push(listener);
    },
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
    click() {
      for (const listener of this.listeners.click ?? []) listener();
    },
  });

  const nodes = Array.from({ length: translations }, (_, index) =>
    element({ en: `English ${index}`, hi: `हिन्दी ${index}` }),
  );
  for (const node of nodes) node.innerHTML = node.dataset.en;
  const buttons = Array.from({ length: toggles }, () => element());

  const store = new Map(Object.entries(stored));
  const storage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
  };

  const root_ = element();
  root_.lang = "en";

  const events = [];
  const document = {
    documentElement: root_,
    querySelector: (selector) =>
      selector === "[data-en][data-hi]" ? (nodes[0] ?? null) : null,
    querySelectorAll: (selector) => {
      if (selector === "[data-en][data-hi]") return nodes;
      if (selector === ".language-toggle") return buttons;
      return [];
    },
    dispatchEvent: (event) => events.push(event),
  };

  const window = {};
  const context = vm.createContext({
    window,
    document,
    navigator: { languages: device, language: device[0] },
    localStorage: storage,
    CustomEvent: class {
      constructor(type, init) {
        this.type = type;
        this.detail = init?.detail;
      }
    },
    console,
  });
  vm.runInContext(source, context);

  return { window, document, root: root_, nodes, buttons, store, events };
}

test("a Hindi device gets Hindi content and keeps the choice", () => {
  const view = page({ device: ["hi-IN", "en-IN"] });

  assert.equal(view.root.lang, "hi");
  assert.equal(view.root.dataset.lang, "hi");
  assert.equal(view.nodes[0].innerHTML, "हिन्दी 0");
  assert.equal(view.buttons[0].textContent, "English");
  assert.equal(view.buttons[0].lang, "en");
  assert.equal(view.buttons[0].attributes["aria-label"], "Switch language to English");
  assert.equal(view.window.dscLanguage.current, "hi");
});

test("an English device keeps English and offers Hindi", () => {
  const view = page({ device: ["en-GB", "en"] });

  assert.equal(view.root.lang, "en");
  assert.equal(view.nodes[1].innerHTML, "English 1");
  assert.equal(view.buttons[0].textContent, "हिन्दी");
  assert.equal(view.buttons[0].lang, "hi");
  assert.equal(view.buttons[0].attributes["aria-label"], "Switch language to Hindi");
});

test("the first supported device language wins, not just the primary tag", () => {
  const view = page({ device: ["fr-FR", "hi-IN"] });
  assert.equal(view.root.lang, "hi");
});

test("a choice the visitor already made beats the device language", () => {
  const view = page({ device: ["hi-IN"], stored: { "dsc-lang": "en" } });
  assert.equal(view.root.lang, "en");
  assert.equal(view.nodes[0].innerHTML, "English 0");
});

test("the language button switches, remembers the choice and announces it", () => {
  const view = page({ device: ["en-IN"] });

  view.buttons[0].click();
  assert.equal(view.root.lang, "hi");
  assert.equal(view.nodes[0].innerHTML, "हिन्दी 0");
  assert.equal(view.store.get("dsc-lang"), "hi");
  assert.equal(view.buttons[0].textContent, "English");
  assert.equal(view.events.at(-1).type, "dsc:languagechange");
  assert.equal(view.events.at(-1).detail.language, "hi");

  view.buttons[0].click();
  assert.equal(view.root.lang, "en");
  assert.equal(view.store.get("dsc-lang"), "en");
  assert.equal(view.nodes[0].innerHTML, "English 0");
});

test("a page with no translated content stays English and hides the button", () => {
  const view = page({ device: ["hi-IN"], translations: 0 });

  assert.equal(view.root.lang, "en");
  assert.equal(view.window.dscLanguage.current, "en");
  assert.equal(view.window.dscLanguage.supported, false);
  assert.equal(view.buttons[0].hidden, true);
  assert.equal(view.buttons[0].attributes["aria-hidden"], "true");
});

test("each built page loads lang.js before the deferred chat client", async () => {
  const html = await readFile(path.join(root, "dist", "index.html"), "utf8");
  const language = html.indexOf('<script src="./lang.js"></script>');
  const chat = html.indexOf('<script src="./chatbot.js" defer></script>');

  assert.ok(language > 0, "index.html loads lang.js");
  assert.ok(chat > language, "lang.js runs before the chat client");
  assert.doesNotMatch(
    html.slice(language, language + 40),
    /defer/,
    "lang.js must block so the swap happens before the first paint",
  );
});
