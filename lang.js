/**
 * Chooses and applies the page language.
 *
 * This file is loaded synchronously at the end of <body>, so the swap happens
 * before the first paint. Without it a visitor whose device is set to Hindi
 * would see the English text flicker to Hindi after the deferred scripts run.
 *
 * Order of preference:
 *   1. the choice this visitor made before (localStorage)
 *   2. the first Hindi or English entry in the device language list
 *   3. English
 *
 * A page that has no translated content is always served in English, and its
 * language button is hidden instead of pretending to work.
 */
(() => {
  const STORAGE_KEY = "dsc-lang";
  const SUPPORTED = ["en", "hi"];
  const translatable = () => document.querySelector("[data-en][data-hi]");

  const readStored = () => {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.includes(value) ? value : null;
    } catch {
      return null;
    }
  };

  const store = (language) => {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // A visitor in private mode keeps the choice for this page only.
    }
  };

  const base = (tag) => String(tag || "").toLowerCase().split("-")[0];

  const devicePreference = () => {
    const list =
      Array.isArray(navigator.languages) && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language];
    for (const tag of list) {
      const language = base(tag);
      if (SUPPORTED.includes(language)) return language;
    }
    return "en";
  };

  const syncToggle = (language) => {
    const target = language === "hi" ? "en" : "hi";
    for (const button of document.querySelectorAll(".language-toggle")) {
      button.textContent = target === "hi" ? "हिन्दी" : "English";
      button.lang = target;
      button.dataset.target = target;
      button.setAttribute(
        "aria-label",
        target === "hi" ? "Switch language to Hindi" : "Switch language to English",
      );
      button.title = target === "hi" ? "हिन्दी में पढ़ें" : "Read in English";
    }
  };

  const apply = (next, options = {}) => {
    const language = next === "hi" ? "hi" : "en";
    const page = document.documentElement;
    page.lang = language;
    page.dataset.lang = language;

    for (const element of document.querySelectorAll("[data-en][data-hi]")) {
      const value = element.dataset[language];
      if (typeof value === "string") element.innerHTML = value;
    }
    for (const field of document.querySelectorAll("[data-placeholder-en][data-placeholder-hi]")) {
      const value =
        language === "hi" ? field.dataset.placeholderHi : field.dataset.placeholderEn;
      if (typeof value === "string") field.placeholder = value;
    }

    syncToggle(language);
    window.dscLanguage.current = language;
    if (options.remember) store(language);
    document.dispatchEvent(
      new CustomEvent("dsc:languagechange", { detail: { language } }),
    );
    return language;
  };

  const canTranslate = Boolean(translatable());
  const initial = canTranslate ? readStored() ?? devicePreference() : "en";

  window.dscLanguage = {
    current: initial,
    supported: canTranslate,
    set: (language) => apply(language, { remember: true }),
    apply,
  };

  for (const button of document.querySelectorAll(".language-toggle")) {
    if (!canTranslate) {
      button.hidden = true;
      button.setAttribute("aria-hidden", "true");
      continue;
    }
    button.addEventListener("click", () => {
      apply(window.dscLanguage.current === "hi" ? "en" : "hi", { remember: true });
    });
  }

  // Apply once on load. Later swaps come from the language button.
  apply(initial);
})();
