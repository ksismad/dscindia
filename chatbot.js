(() => {
const reviewUrl = "https://g.page/r/Cd1IFJTvW_XIEB0/review";
const whatsappUrl =
  "https://wa.me/917388288022?text=Hello%2C%20I%20have%20a%20question%20about%20a%20Digital%20Signature%20Certificate.";

const translations = {
  en: {
    welcome:
      "Hi! I can help with general DSC questions using our guides and linked official sources. Requirements and prices can change, so confirm them with the portal or issuer. Please don’t share PAN, OTP, KYC PIN, passwords, private keys, or document images.",
    ask: "Ask a question",
    title: "DSC India assistant",
    close: "Close chat",
    placeholder: "Type a DSC question",
    send: "Send",
    checking: "Checking the available sources…",
    failure:
      "I couldn’t retrieve a verified answer just now. Please ask us on WhatsApp.",
    whatsapp: "Ask us on WhatsApp",
    review: "Used our service? Leave an honest Google review",
    sourceHeading: "Sources:",
  },
  hi: {
    welcome:
      "नमस्ते! मैं हमारी गाइड और जुड़े आधिकारिक स्रोतों के आधार पर सामान्य DSC सवालों में मदद कर सकता/सकती हूँ। नियम और कीमतें बदल सकती हैं, इसलिए पोर्टल या जारीकर्ता से पुष्टि करें। कृपया PAN, OTP, KYC PIN, पासवर्ड, private key या दस्तावेज़ की तस्वीर साझा न करें।",
    ask: "सवाल पूछें",
    title: "DSC India सहायक",
    close: "चैट बंद करें",
    placeholder: "DSC के बारे में सवाल लिखें",
    send: "भेजें",
    checking: "उपलब्ध स्रोत देख रहे हैं…",
    failure:
      "अभी सत्यापित उत्तर नहीं मिल पाया। कृपया WhatsApp पर पूछें।",
    whatsapp: "WhatsApp पर पूछें",
    review: "हमारी सेवा ली है? Google पर निष्पक्ष समीक्षा दें",
    sourceHeading: "स्रोत:",
  },
};

const language = () => (document.documentElement.lang === "hi" ? "hi" : "en");
const text = (key) => translations[language()][key];
const conversation = [];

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

const widget = element("div", "dsc-chat-widget");
const launcher = element("button", "dsc-chat-launcher", text("ask"));
addTranslations(launcher, "ask");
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

function addMessage(role, content, sources = []) {
  const message = element(
    "div",
    `dsc-chat-message dsc-chat-message-${role}`,
  );
  message.textContent = content;
  if (sources.length) {
    const headingNode = element("p", "dsc-chat-source-heading", text("sourceHeading"));
    message.append(headingNode);
    const list = element("ul", "dsc-chat-sources");
    for (const source of sources) {
      const url = new URL(source.url);
      if (url.protocol !== "https:") continue;
      const item = element("li");
      const link = element("a", "", source.title);
      link.href = url.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      item.append(link);
      list.append(item);
    }
    if (list.childElementCount) message.append(list);
  }
  transcript.append(message);
  transcript.scrollTop = transcript.scrollHeight;
}

addMessage("assistant", text("welcome"));

function setOpen(open) {
  panel.hidden = !open;
  launcher.setAttribute("aria-expanded", String(open));
  if (open) input.focus();
  else launcher.focus();
}

launcher.addEventListener("click", () => setOpen(panel.hidden));
close.addEventListener("click", () => setOpen(false));
panel.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setOpen(false);
});

document.querySelector(".language-toggle")?.addEventListener("click", () => {
  input.placeholder = text("placeholder");
  input.setAttribute("aria-label", text("placeholder"));
  close.setAttribute("aria-label", text("close"));
  panel.setAttribute("aria-label", text("title"));
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const question = input.value.trim();
  if (!question || question.length > 800) return;

  conversation.push({ role: "user", content: question });
  while (conversation.length > 6) conversation.shift();
  addMessage("user", question);
  input.value = "";
  input.disabled = true;
  send.disabled = true;
  const pending = element("div", "dsc-chat-message dsc-chat-message-pending", text("checking"));
  transcript.append(pending);
  transcript.scrollTop = transcript.scrollHeight;

  try {
    const response = await fetch("/.netlify/functions/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ language: language(), messages: conversation }),
    });
    if (!response.ok) throw new Error("chat_unavailable");
    const result = await response.json();
    if (typeof result.answer !== "string" || !Array.isArray(result.sources)) {
      throw new Error("invalid_chat_response");
    }
    pending.remove();
    conversation.push({ role: "assistant", content: result.answer });
    while (conversation.length > 6) conversation.shift();
    addMessage("assistant", result.answer, result.sources);
  } catch {
    pending.remove();
    conversation.pop();
    addMessage("assistant", text("failure"));
  } finally {
    input.disabled = false;
    send.disabled = false;
    input.focus();
  }
});
})();
