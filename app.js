const whatsappNumber = "917388288022";
const defaultMessage = "Hello, I would like to enquire about a Digital Signature Certificate.";

function whatsappUrl(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll("a[href^='https://wa.me/']").forEach((link) => {
  const provider = link.dataset.provider;
  const message =
    link.dataset.message ||
    (provider
      ? `Hello, I would like to enquire about ${provider} options.`
      : defaultMessage);
  link.href = whatsappUrl(message);
});

const choiceGuideForm = document.getElementById("choice-guide-form");
const choiceUseCase = document.getElementById("choice-use-case");
const choiceProvider = document.getElementById("choice-provider");
const choiceGuideResult = document.getElementById("choice-guide-result");
const choiceGuideSubmit = document.getElementById("choice-guide-submit");
let language = "en";

const choiceGuidance = {
  en: {
    tender:
      "Check the exact tender or GeM portal instructions to see whether signing, encryption or both are required. Ask the issuer to confirm an option against those instructions.",
    filing:
      "Check whether your exact filing and signer role require a DSC. Ask the issuer to confirm an option against the portal’s current instructions.",
    dgft:
      "Ask whether your task requires a DGFT-specific certificate and confirm the current requirement with the DGFT portal and issuer.",
    other:
      "Tell the portal helpdesk and issuer the exact website and task. Ask what is required before choosing a certificate.",
    disclaimer:
      "This is general guidance, not a certificate recommendation or a guarantee of portal acceptance.",
    provider: "Provider preference:",
    ask: "Ask about this on WhatsApp",
    message: "Hello, I need to check which DSC option to ask about.",
    task: "My task:",
  },
  hi: {
    tender:
      "संबंधित tender या GeM portal के निर्देश देखें कि signing, encryption या दोनों की आवश्यकता है। जारीकर्ता से उन्हीं निर्देशों के अनुसार विकल्प की पुष्टि करें।",
    filing:
      "जांचें कि आपकी इस filing और signer की भूमिका के लिए DSC आवश्यक है या नहीं। जारीकर्ता से portal के मौजूदा निर्देशों के अनुसार विकल्प की पुष्टि करें।",
    dgft:
      "पूछें कि आपके काम के लिए DGFT-विशिष्ट certificate चाहिए या नहीं। DGFT portal और जारीकर्ता से मौजूदा आवश्यकता की पुष्टि करें।",
    other:
      "Portal helpdesk और जारीकर्ता को संबंधित website और काम बताएं। Certificate चुनने से पहले आवश्यकता की पुष्टि करें।",
    disclaimer:
      "यह सामान्य जानकारी है, certificate की सिफारिश या portal द्वारा स्वीकृति की गारंटी नहीं।",
    provider: "प्रदाता की पसंद:",
    ask: "इस बारे में WhatsApp पर पूछें",
    message: "नमस्ते, मुझे DSC विकल्प के बारे में पुष्टि करनी है।",
    task: "मेरा काम:",
  },
};

choiceUseCase?.addEventListener("change", () => {
  if (choiceGuideSubmit) choiceGuideSubmit.disabled = !choiceUseCase.value;
});

choiceGuideForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!choiceUseCase?.value || !choiceGuideResult) return;

  const guidance = choiceGuidance[language];
  const taskLabels = {
    tender: language === "en" ? "Tender, GeM or e-procurement" : "Tender, GeM या e-procurement",
    filing: language === "en" ? "GST, MCA or Income Tax filing" : "GST, MCA या Income Tax filing",
    dgft: language === "en" ? "DGFT or import/export" : "DGFT या import/export",
    other: language === "en" ? "Another task or unsure" : "अन्य काम या अनिश्चित",
  };
  const provider = choiceProvider?.value;
  const paragraphs = [
    `${guidance.task} ${taskLabels[choiceUseCase.value]}`,
    guidance[choiceUseCase.value],
    guidance.disclaimer,
  ];
  if (provider) paragraphs.push(`${guidance.provider} ${provider}`);

  choiceGuideResult.replaceChildren();
  for (const text of paragraphs) {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    choiceGuideResult.append(paragraph);
  }

  const enquiry = document.createElement("a");
  enquiry.className = "button button-primary";
  enquiry.href = whatsappUrl(
    `${guidance.message} ${guidance.task} ${taskLabels[choiceUseCase.value]}.${provider ? ` ${guidance.provider} ${provider}.` : ""}`,
  );
  enquiry.target = "_blank";
  enquiry.rel = "noopener noreferrer";
  enquiry.textContent = guidance.ask;
  choiceGuideResult.append(enquiry);
  choiceGuideResult.hidden = false;
});

const languageButton = document.querySelector(".language-toggle");

languageButton?.addEventListener("click", () => {
  language = language === "en" ? "hi" : "en";
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-hi]").forEach((element) => {
    element.innerHTML = element.dataset[language];
  });
  languageButton.textContent = language === "en" ? "हिन्दी" : "English";
  languageButton.setAttribute(
    "aria-label",
    language === "en" ? "Switch language to Hindi" : "Switch language to English",
  );
  if (choiceGuideResult && !choiceGuideResult.hidden && choiceGuideForm) {
    choiceGuideForm.requestSubmit();
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
