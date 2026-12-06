const whatsappNumber = "917388288022";
const defaultMessage = "Hello, I would like to enquire about a Digital Signature Certificate.";

function whatsappUrl(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll("a[href^='https://wa.me/']").forEach((link) => {
  const provider = link.dataset.provider;
  const existingMessage = new URL(link.href).searchParams.get("text");
  const message =
    link.dataset.message ||
    (provider
      ? `Hello, I would like to enquire about ${provider} options.`
      : existingMessage || defaultMessage);
  link.href = whatsappUrl(message);
});

const choiceGuideForm = document.getElementById("choice-guide-form");
const choiceUseCase = document.getElementById("choice-use-case");
const choiceSigner = document.getElementById("choice-signer");
const choiceProvider = document.getElementById("choice-provider");
const choiceGuideResult = document.getElementById("choice-guide-result");
const choiceGuideSubmit = document.getElementById("choice-guide-submit");
let language = "en";

const signerGuidance = {
  en: {
    individual:
      "Confirm the subscriber name and the exact role the portal expects the signer to have.",
    organization:
      "Confirm the organization, named signer and any authorization the portal requires.",
  },
  hi: {
    individual:
      "Subscriber का नाम और portal के अनुसार signer की सही भूमिका की पुष्टि करें।",
    organization:
      "Portal के अनुसार संस्था, नामित signer और आवश्यक authorization की पुष्टि करें।",
  },
};

const signerLabels = {
  en: {
    individual: "An individual",
    organization: "An organization or its authorized signer",
  },
  hi: {
    individual: "एक व्यक्ति",
    organization: "एक संस्था या उसका अधिकृत signer",
  },
};

const choiceGuidance = {
  en: {
    new:
      "Check the exact portal, signer, certificate capability and setup. Ask the issuer to confirm the current application requirements before proceeding.",
    renewal:
      "Check the expiry and issuing provider. Ask whether renewal or a new application is required, and confirm the current process, cost and setup.",
    tender:
      "Check the exact tender or GeM portal instructions to see whether signing, encryption or both are required. Ask the issuer to confirm an option against those instructions.",
    filing:
      "Check whether your exact filing and signer role require a DSC. Ask the issuer to confirm an option against the portal’s current instructions.",
    dgft:
      "Ask whether your task requires a DGFT-specific certificate and confirm the current requirement with the DGFT portal and issuer.",
    quote:
      "Compare the same certificate and validity, then check whether the total includes any token, delivery, taxes and support. Ask for the current itemized amount.",
    capability:
      "Check whether the exact portal asks for signing, encryption or both. Ask the issuer to confirm the capability; product labels alone do not guarantee portal acceptance.",
    troubleshooting:
      "Note the portal, error message after removing account or certificate details, browser and token model. Ask the portal or issuer for current support steps; never share a PIN, OTP, password or private key.",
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
    new:
      "संबंधित portal, signer, certificate की क्षमता और setup जांचें। आगे बढ़ने से पहले जारीकर्ता से मौजूदा आवेदन शर्तों की पुष्टि करें।",
    renewal:
      "समाप्ति की तारीख और जारीकर्ता जांचें। पूछें कि नवीनीकरण होगा या नया आवेदन करना होगा, और मौजूदा प्रक्रिया, कीमत तथा setup की पुष्टि करें।",
    tender:
      "संबंधित tender या GeM portal के निर्देश देखें कि signing, encryption या दोनों की आवश्यकता है। जारीकर्ता से उन्हीं निर्देशों के अनुसार विकल्प की पुष्टि करें।",
    filing:
      "जांचें कि आपकी इस filing और signer की भूमिका के लिए DSC आवश्यक है या नहीं। जारीकर्ता से portal के मौजूदा निर्देशों के अनुसार विकल्प की पुष्टि करें।",
    dgft:
      "पूछें कि आपके काम के लिए DGFT-विशिष्ट certificate चाहिए या नहीं। DGFT portal और जारीकर्ता से मौजूदा आवश्यकता की पुष्टि करें।",
    quote:
      "एक ही certificate और validity की तुलना करें। जांचें कि कुल कीमत में token, delivery, tax और support शामिल हैं या नहीं। मौजूदा itemized कीमत पूछें।",
    capability:
      "जांचें कि संबंधित portal को signing, encryption या दोनों चाहिए। जारीकर्ता से क्षमता की पुष्टि करें; केवल product label से portal पर स्वीकृति की गारंटी नहीं मिलती।",
    troubleshooting:
      "Account या certificate की जानकारी हटाकर portal, error message, browser और token model नोट करें। मौजूदा सहायता के लिए portal या जारीकर्ता से पूछें; PIN, OTP, password या private key साझा न करें।",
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

const choiceGuideLinks = {
  new: {
    href: "./dsc-application-checklist.html",
    en: "Read the application checklist",
    hi: "आवेदन चेकलिस्ट पढ़ें",
  },
  renewal: {
    href: "./dsc-renewal.html",
    en: "Read the renewal checklist",
    hi: "नवीनीकरण चेकलिस्ट पढ़ें",
  },
  tender: {
    href: "./dsc-for-e-tender.html",
    en: "Read the e-tender guide",
    hi: "ई-टेंडर गाइड पढ़ें",
  },
  filing: {
    href: "./dsc-for-gst-mca.html",
    en: "Read the filing guide",
    hi: "फाइलिंग गाइड पढ़ें",
  },
  quote: {
    href: "./dsc-price-in-india.html",
    en: "Read the price comparison guide",
    hi: "कीमत तुलना गाइड पढ़ें",
  },
  capability: {
    href: "./class-3-signing-vs-combo-dsc.html",
    en: "Compare signing and combo DSCs",
    hi: "Signing और combo DSC की तुलना करें",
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
    new: language === "en" ? "Apply for a new DSC" : "नए DSC के लिए आवेदन",
    renewal:
      language === "en"
        ? "Renew or replace an existing DSC"
        : "मौजूदा DSC का नवीनीकरण या बदलाव",
    tender: language === "en" ? "Tender, GeM or e-procurement" : "Tender, GeM या e-procurement",
    filing: language === "en" ? "GST, MCA or Income Tax filing" : "GST, MCA या Income Tax filing",
    dgft: language === "en" ? "DGFT or import/export" : "DGFT या import/export",
    quote: language === "en" ? "Compare a quote or price" : "कोटेशन या कीमत की तुलना",
    capability:
      language === "en"
        ? "Check signing or encryption needs"
        : "Signing या encryption की जरूरत जांचें",
    troubleshooting:
      language === "en"
        ? "Troubleshoot a DSC or token issue"
        : "DSC या token की समस्या",
    other: language === "en" ? "Another task or unsure" : "अन्य काम या अनिश्चित",
  };
  const provider = choiceProvider?.value;
  const paragraphs = [
    `${guidance.task} ${taskLabels[choiceUseCase.value]}`,
    guidance[choiceUseCase.value],
    guidance.disclaimer,
  ];
  const signer = choiceSigner?.value;
  if (signer && signerGuidance[language][signer]) {
    paragraphs.splice(2, 0, signerGuidance[language][signer]);
  }
  if (provider) paragraphs.push(`${guidance.provider} ${provider}`);

  choiceGuideResult.replaceChildren();
  for (const text of paragraphs) {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    choiceGuideResult.append(paragraph);
  }

  const guide = choiceGuideLinks[choiceUseCase.value];
  if (guide) {
    const guideParagraph = document.createElement("p");
    const guideLink = document.createElement("a");
    guideLink.className = "inline-link";
    guideLink.href = guide.href;
    guideLink.textContent = guide[language];
    guideParagraph.append(guideLink);
    choiceGuideResult.append(guideParagraph);
  }

  const enquiry = document.createElement("a");
  enquiry.className = "button button-primary";
  const signerMessage =
    signer && signerLabels[language][signer]
      ? ` ${language === "en" ? "Signer type:" : "Signer का प्रकार:"} ${signerLabels[language][signer]}.`
      : "";
  enquiry.href = whatsappUrl(
    `${guidance.message} ${guidance.task} ${taskLabels[choiceUseCase.value]}.${signerMessage}${provider ? ` ${guidance.provider} ${provider}.` : ""}`,
  );
  enquiry.target = "_blank";
  enquiry.rel = "noopener noreferrer";
  enquiry.textContent = guidance.ask;
  choiceGuideResult.append(enquiry);
  choiceGuideResult.hidden = false;
});

const mobileMenu = document.querySelector(".mobile-menu");
mobileMenu?.querySelectorAll("a[href^='#']").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.open = false;
  });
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
