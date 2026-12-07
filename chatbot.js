(() => {
const reviewUrl = "https://g.page/r/Cd1IFJTvW_XIEB0/review";
const whatsappNumber = "917388288022";
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "Hello, I have a question about a Digital Signature Certificate.",
)}`;

const translations = {
  en: {
    welcome:
      "Hi! Ask a DSC question. I check our guides and trusted official sources, show matching pages, and then you can continue on WhatsApp. Requirements and prices change, so confirm them with the portal or issuer. Once we confirm the process on WhatsApp, you can share the documents and application details we ask for. Enter any OTP yourself in the official portal, and never share passwords or private keys.",
    ask: "Ask a question",
    title: "DSC India assistant",
    close: "Close chat",
    placeholder: "Type a DSC question",
    send: "Send",
    checking: "Checking the available sources…",
    failure:
      "I couldn’t reach the assistant just now. You can still open these pages, search Google, or ask us on WhatsApp.",
    whatsapp: "Ask us on WhatsApp",
    review: "Used our service? Leave an honest Google review",
    sourceHeading: "Sources:",
    suggestionHeading: "Google and site results",
    google: "Search this on Google",
    official: "Official",
    answerWhatsapp: "Get a quote on WhatsApp",
    answerNote: "Send the portal, signer and quantity for a quick quote. After we confirm the process on WhatsApp, you can share the application documents there.",
  },
  hi: {
    welcome:
      "नमस्ते! DSC से जुड़ा सवाल पूछें। मैं हमारी गाइड और भरोसेमंद आधिकारिक स्रोत देखकर मिलते पेज दिखाता/दिखाती हूँ, फिर आप WhatsApp पर आगे बढ़ सकते हैं। नियम और कीमतें बदलती हैं, इसलिए पोर्टल या जारीकर्ता से पुष्टि करें। WhatsApp पर प्रक्रिया की पुष्टि के बाद आवेदन के दस्तावेज़ और जानकारी साझा कर सकते हैं। OTP आप स्वयं आधिकारिक पोर्टल में डालें; पासवर्ड या private key साझा न करें।",
    ask: "सवाल पूछें",
    title: "DSC India सहायक",
    close: "चैट बंद करें",
    placeholder: "DSC के बारे में सवाल लिखें",
    send: "भेजें",
    checking: "उपलब्ध स्रोत देख रहे हैं…",
    failure:
      "अभी सहायक से संपर्क नहीं हो पाया। आप ये पेज खोल सकते हैं, Google पर खोज सकते हैं, या WhatsApp पर पूछ सकते हैं।",
    whatsapp: "WhatsApp पर पूछें",
    review: "हमारी सेवा ली है? Google पर निष्पक्ष समीक्षा दें",
    sourceHeading: "स्रोत:",
    suggestionHeading: "Google और साइट परिणाम",
    google: "Google पर खोजें",
    official: "आधिकारिक",
    answerWhatsapp: "WhatsApp पर कोटेशन लें",
    answerNote: "तुरंत कोटेशन के लिए पोर्टल, हस्ताक्षरकर्ता और संख्या बताएं। WhatsApp पर प्रक्रिया की पुष्टि के बाद आवेदन के दस्तावेज़ साझा कर सकते हैं।",
  },
};

const quickQuestions = [
  {
    en: "DSC for e-tender or GeM?",
    hi: "E-tender या GeM के लिए DSC?",
    question: {
      en: "What should I check for a DSC for e-tendering or GeM?",
      hi: "E-tender या GeM के लिए DSC लेते समय क्या जांचना चाहिए?",
    },
  },
  {
    en: "Documents needed?",
    hi: "कौन से दस्तावेज़ चाहिए?",
    question: {
      en: "What documents may be required for a DSC application?",
      hi: "DSC आवेदन के लिए कौन से दस्तावेज़ लग सकते हैं?",
    },
  },
  {
    en: "Prices and token charges?",
    hi: "कीमत और टोकन शुल्क?",
    question: {
      en: "What are the DSC prices and token charges?",
      hi: "DSC की कीमतें और टोकन शुल्क क्या हैं?",
    },
  },
  {
    en: "Which DSC do I need?",
    hi: "मुझे कौन सा DSC चाहिए?",
    question: {
      en: "Which type of DSC do I need for my portal?",
      hi: "मेरे पोर्टल के लिए किस प्रकार का DSC चाहिए?",
    },
  },
  {
    en: "Token software download?",
    hi: "टोकन सॉफ़्टवेयर डाउनलोड?",
    question: {
      en: "Where do I download the Precision or mToken driver?",
      hi: "Precision या mToken ड्राइवर कहाँ से डाउनलोड करें?",
    },
  },
  {
    en: "Bulk rates?",
    hi: "बल्क दरें?",
    question: {
      en: "Can I get a bulk rate for more than one certificate?",
      hi: "एक से अधिक प्रमाणपत्र पर बल्क दर मिल सकती है?",
    },
  },
  {
    en: "Gorakhpur appointment?",
    hi: "गोरखपुर अपॉइंटमेंट?",
    question: {
      en: "How do I arrange an in-person appointment in Gorakhpur?",
      hi: "गोरखपुर में आमने-सामने अपॉइंटमेंट कैसे लें?",
    },
  },
];

const fallbackPages = [
  { en: "Which DSC do I need?", hi: "मुझे कौन सा DSC चाहिए?", url: "./which-dsc-do-i-need.html" },
  { en: "DSC price list", hi: "DSC कीमत सूची", url: "./dsc-price-in-india.html" },
  { en: "Precision and mToken software", hi: "Precision और mToken सॉफ़्टवेयर", url: "./dsc-token-software-download.html" },
  { en: "Bulk DSC orders", hi: "बल्क DSC ऑर्डर", url: "./bulk-dsc-order.html" },
];

const language = () => (document.documentElement.lang === "hi" ? "hi" : "en");
const text = (key) => translations[language()][key];
const compactScreen = () =>
  window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 720;
const appMode = () =>
  window.matchMedia("(display-mode: standalone)").matches ||
  window.navigator.standalone === true;
const conversation = [];
const autoOpenKey = "dsc-chat-welcomed";
let alreadyOpened = false;
try {
  alreadyOpened = window.sessionStorage.getItem(autoOpenKey) === "1";
} catch {
  alreadyOpened = false;
}

function addTranslations(node, key) {
  node.dataset.en = translations.en[key];
  node.dataset.hi = translations.hi[key];
}

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

function externalLink(className, label, url) {
  const link = element("a", className, label);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function googleSearchUrl(question) {
  return `https://www.google.com/search?q=${encodeURIComponent(question.slice(0, 300))}`;
}

function whatsappQuestionUrl(question) {
  const message = `Hello, I asked on the DSC India website: ${question.slice(0, 300)}`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function safeHttpsUrl(value) {
  try {
    const url = new URL(value, window.location?.origin ?? "https://dsc-india.netlify.app");
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

const widget = element("div", "dsc-chat-widget");
const launcher = element("button", "dsc-chat-launcher");
const launcherIcon = element("span", "dsc-chat-launcher-icon", "💬");
launcherIcon.setAttribute("aria-hidden", "true");
const launcherLabel = element("span", "dsc-chat-launcher-label", text("ask"));
addTranslations(launcherLabel, "ask");
launcher.append(launcherIcon, launcherLabel);
launcher.setAttribute("aria-label", text("ask"));
launcher.type = "button";
launcher.setAttribute("aria-expanded", "false");
launcher.setAttribute("aria-controls", "dsc-chat-panel");

const panel = element("section", "dsc-chat-panel");
panel.id = "dsc-chat-panel";
panel.hidden = true;
panel.setAttribute("role", "region");
panel.setAttribute("aria-label", text("title"));

const header = element("div", "dsc-chat-header");
const heading = element("h2", "", text("title"));
addTranslations(heading, "title");
const close = element("button", "dsc-chat-close", "×");
close.type = "button";
close.setAttribute("aria-label", text("close"));
header.append(heading, close);

const transcript = element("div", "dsc-chat-transcript");
transcript.setAttribute("role", "log");
transcript.setAttribute("aria-live", "polite");
transcript.setAttribute("aria-relevant", "additions");

const form = element("form", "dsc-chat-form");
const input = element("input", "dsc-chat-input");
input.type = "text";
input.name = "question";
input.autocomplete = "off";
input.maxLength = 800;
input.required = true;
input.setAttribute("aria-label", text("placeholder"));
input.placeholder = text("placeholder");
const send = element("button", "dsc-chat-send", text("send"));
addTranslations(send, "send");
send.type = "submit";
form.append(input, send);

const notice = element(
  "p",
  "dsc-chat-notice",
  "Answers may be incomplete. Verify current requirements with the portal or issuer.",
);
notice.dataset.en =
  "Answers may be incomplete. Verify current requirements with the portal or issuer.";
notice.dataset.hi =
  "उत्तर अधूरे हो सकते हैं। मौजूदा आवश्यकताओं की पुष्टि पोर्टल या जारीकर्ता से करें।";

const actions = element("div", "dsc-chat-actions");
const whatsapp = element("a", "dsc-chat-whatsapp", text("whatsapp"));
addTranslations(whatsapp, "whatsapp");
whatsapp.href = whatsappUrl;
whatsapp.target = "_blank";
whatsapp.rel = "noopener noreferrer";
const review = element("a", "dsc-chat-review", text("review"));
addTranslations(review, "review");
review.href = reviewUrl;
review.target = "_blank";
review.rel = "noopener noreferrer";
actions.append(whatsapp, review);

panel.append(header, transcript, notice, form, actions);
widget.append(launcher, panel);
document.body.append(widget);

function scrollToLatest() {
  transcript.scrollTop = transcript.scrollHeight;
}

function scrollToMessage(message) {
  transcript.scrollTop = Math.max(0, message.offsetTop - 10);
}

function addSources(message, sources) {
  const usable = sources
    .map((source) => ({ ...source, href: safeHttpsUrl(source.url) }))
    .filter((source) => source.href);
  if (!usable.length) return;
  message.append(element("p", "dsc-chat-source-heading", text("sourceHeading")));
  const list = element("ul", "dsc-chat-sources");
  for (const source of usable) {
    const item = element("li");
    item.append(externalLink("", source.title, source.href));
    list.append(item);
  }
  message.append(list);
}

function addResults(message, { suggestions = [], sources = [], searchUrl, question }) {
  const wrap = element("div", "dsc-chat-results");
  const seen = new Set(
    sources.map((source) => safeHttpsUrl(source.url)).filter(Boolean),
  );
  const usable = suggestions
    .map((suggestion) => ({ ...suggestion, href: safeHttpsUrl(suggestion.url) }))
    .filter((suggestion) => suggestion.href && !seen.has(suggestion.href))
    .slice(0, 5);
  if (usable.length) {
    wrap.append(
      element("p", "dsc-chat-results-heading", text("suggestionHeading")),
    );
    const list = element("ul", "dsc-chat-result-list");
    for (const suggestion of usable) {
      const item = element("li", "dsc-chat-result");
      const link = externalLink("dsc-chat-result-title", suggestion.title, suggestion.href);
      item.append(link);
      if (suggestion.official) {
        item.append(element("span", "dsc-chat-official", text("official")));
      }
      if (suggestion.snippet) {
        item.append(element("p", "dsc-chat-result-snippet", suggestion.snippet));
      }
      list.append(item);
    }
    wrap.append(list);
  }
  const answerActions = element("div", "dsc-chat-answer-actions");
  answerActions.append(
    externalLink(
      "dsc-chat-answer-whatsapp",
      text("answerWhatsapp"),
      whatsappQuestionUrl(question),
    ),
  );
  answerActions.append(
    externalLink(
      "dsc-chat-answer-google",
      text("google"),
      searchUrl || googleSearchUrl(question),
    ),
  );
  wrap.append(answerActions);
  wrap.append(element("p", "dsc-chat-answer-note", text("answerNote")));
  message.append(wrap);
}

function addMessage(role, content, extras = {}) {
  const message = element(
    "div",
    `dsc-chat-message dsc-chat-message-${role}`,
  );
  message.textContent = content;
  if (role === "assistant") {
    if (extras.sources) addSources(message, extras.sources);
    if (extras.question) addResults(message, extras);
  }
  transcript.append(message);
  if (role === "assistant" && (extras.sources || extras.question)) {
    // Keep the answer and its cards in view. Jumping to the last link used to
    // push the answer itself off-screen on short phone viewports.
    scrollToMessage(message);
  } else {
    scrollToLatest();
  }
  return message;
}

addMessage("assistant", text("welcome"));

const suggestions = element("div", "dsc-chat-suggestions");
for (const suggestion of quickQuestions) {
  const button = element("button", "dsc-chat-suggestion", suggestion.en);
  button.type = "button";
  button.dataset.en = suggestion.en;
  button.dataset.hi = suggestion.hi;
  button.addEventListener("click", () => {
    input.value = suggestion.question[language()];
    form.requestSubmit();
  });
  suggestions.append(button);
}
transcript.append(suggestions);

function syncViewport() {
  const height = window.visualViewport?.height || window.innerHeight;
  document.documentElement.style.setProperty(
    "--dsc-chat-vh",
    `${Math.max(320, Math.round(height))}px`,
  );
}
syncViewport();
window.visualViewport?.addEventListener("resize", syncViewport);

function setOpen(open, focus = true) {
  panel.hidden = !open;
  launcher.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("dsc-chat-open", open);
  if (open) {
    syncViewport();
    alreadyOpened = true;
    try {
      window.sessionStorage.setItem(autoOpenKey, "1");
    } catch {
      alreadyOpened = true;
    }
    // A phone keyboard would cover the answer and the result cards, so only
    // desktop visitors get the caret placed in the input automatically.
    if (focus && !compactScreen()) {
      input.focus();
      window.setTimeout(() => input.scrollIntoView({ block: "nearest" }), 50);
    }
  } else launcher.focus();
}

launcher.addEventListener("click", () => setOpen(panel.hidden));
close.addEventListener("click", () => setOpen(false));
for (const trigger of document.querySelectorAll("[data-chat-open]")) {
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    setOpen(true);
  });
}
// Keep mobile browser and installed-app visits quiet: the launcher stays
// visible, but the sheet opens only when the visitor taps it.
if (!alreadyOpened && !compactScreen() && !appMode()) {
  window.setTimeout(() => {
    if (!alreadyOpened) setOpen(true, false);
  }, 8000);
}
panel.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setOpen(false);
});

document.querySelector(".language-toggle")?.addEventListener("click", () => {
  input.placeholder = text("placeholder");
  input.setAttribute("aria-label", text("placeholder"));
  close.setAttribute("aria-label", text("close"));
  panel.setAttribute("aria-label", text("title"));
  launcherLabel.textContent = text("ask");
  launcher.setAttribute("aria-label", text("ask"));
});

function fallbackSuggestions() {
  return fallbackPages.map((page) => ({
    title: page[language()],
    url: page.url,
    snippet: "",
    official: false,
  }));
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const question = input.value.trim();
  if (!question || question.length > 800) return;

  suggestions.remove();
  conversation.push({ role: "user", content: question });
  while (conversation.length > 6) conversation.shift();
  addMessage("user", question);
  input.value = "";
  input.disabled = true;
  send.disabled = true;
  const pending = element("div", "dsc-chat-message dsc-chat-message-pending", text("checking"));
  transcript.append(pending);
  scrollToLatest();

  try {
    const response = await fetch("/.netlify/functions/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ language: language(), messages: conversation }),
    });
    if (!response.ok) throw new Error("chat_unavailable");
    const result = await response.json();
    if (typeof result.answer !== "string" || !result.answer.trim()) {
      throw new Error("invalid_chat_response");
    }
    pending.remove();
    conversation.push({ role: "assistant", content: result.answer });
    while (conversation.length > 6) conversation.shift();
    addMessage("assistant", result.answer, {
      sources: result.sources,
      suggestions: result.suggestions,
      searchUrl: result.searchUrl,
      question,
    });
  } catch {
    pending.remove();
    addMessage("assistant", text("failure"), {
      suggestions: fallbackSuggestions(),
      question,
    });
  } finally {
    input.disabled = false;
    send.disabled = false;
    if (!compactScreen()) input.focus();
  }
});
})();
