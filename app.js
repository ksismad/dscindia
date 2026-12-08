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

let updateRegionRotationLabel = () => {};
let updateRegionAttireLabel = () => {};
const stateShowcase = document.querySelector("[data-state-showcase]");
if (stateShowcase) {
  const states = [
    {
      name: "Andhra Pradesh", theme: "blue", femaleCut: "sari", maleCut: "dhoti",
      motif: "gold", attire: "Dharmavaram-silk-inspired sari and pancha",
    },
    {
      name: "Arunachal Pradesh", theme: "coral", femaleCut: "wrap", maleCut: "wrap",
      motif: "woven", attire: "Handwoven wrap and shoulder-cloth inspiration",
    },
    {
      name: "Assam", theme: "green", femaleCut: "mekhela", maleCut: "dhoti",
      motif: "red-border", attire: "Mekhela chador and gamosa-inspired border",
    },
    {
      name: "Bihar", theme: "gold", femaleCut: "sari", maleCut: "kurta",
      motif: "floral", attire: "Bhagalpuri silk and Madhubani-inspired accents",
    },
    {
      name: "Chhattisgarh", theme: "violet", femaleCut: "sari", maleCut: "dhoti",
      motif: "border", attire: "Kosa-silk-inspired drape",
    },
    {
      name: "Goa", theme: "coral", femaleCut: "sari", maleCut: "dhoti",
      motif: "stripes", attire: "Kunbi-sari-inspired drape",
    },
    {
      name: "Gujarat", theme: "gold", femaleCut: "ghagra", maleCut: "kediyu",
      motif: "mirror", attire: "Chaniya choli and kediyu with mirrorwork-inspired accents",
    },
    {
      name: "Haryana", theme: "teal", femaleCut: "ghagra", maleCut: "kurta",
      motif: "woven", attire: "Ghagra, odhni and kurta with woven borders",
    },
    {
      name: "Himachal Pradesh", theme: "indigo", femaleCut: "shawl", maleCut: "shawl",
      motif: "geometric", attire: "Kullu-shawl-inspired wool layers",
    },
    {
      name: "Jharkhand", theme: "gold", femaleCut: "wrap", maleCut: "wrap",
      motif: "woven", attire: "Tussar-silk-inspired wrap",
    },
    {
      name: "Karnataka", theme: "violet", femaleCut: "sari", maleCut: "dhoti",
      motif: "gold", attire: "Mysore-silk-inspired sari and panche",
    },
    {
      name: "Kerala", theme: "teal", femaleCut: "mundu", maleCut: "veshti",
      motif: "gold", attire: "Kasavu-inspired mundu and gold border",
    },
    {
      name: "Madhya Pradesh", theme: "blue", femaleCut: "sari", maleCut: "kurta",
      motif: "checks", attire: "Chanderi and Maheshwari weave-inspired drape",
    },
    {
      name: "Maharashtra", theme: "rose", femaleCut: "sari", maleCut: "dhoti",
      motif: "gold", attire: "Nauvari and Paithani-inspired styling",
    },
    {
      name: "Manipur", theme: "blue", femaleCut: "phanek", maleCut: "wrap",
      motif: "woven", attire: "Phanek and inaphi-inspired wrap",
    },
    {
      name: "Meghalaya", theme: "green", femaleCut: "jainsem", maleCut: "shawl",
      motif: "geometric", attire: "Jainsem and layered woven-cloth inspiration",
    },
    {
      name: "Mizoram", theme: "coral", femaleCut: "puan", maleCut: "puan",
      motif: "stripes", attire: "Puan-inspired wrap and stripes",
    },
    {
      name: "Nagaland", theme: "indigo", femaleCut: "wrap", maleCut: "shawl",
      motif: "geometric", attire: "Woven shawl-inspired layers; patterns vary by community",
    },
    {
      name: "Odisha", theme: "rose", femaleCut: "sari", maleCut: "dhoti",
      motif: "ikat", attire: "Sambalpuri ikat-inspired drape",
    },
    {
      name: "Punjab", theme: "rose", femaleCut: "salwar", maleCut: "kurta",
      motif: "floral", headwear: "turban",
      attire: "Salwar suit, phulkari-inspired detail and kurta styling",
    },
    {
      name: "Rajasthan", theme: "coral", femaleCut: "ghagra", maleCut: "angarkha",
      motif: "dots", headwear: "safa",
      attire: "Ghagra, odhni and angarkha with bandhani-inspired dots",
    },
    {
      name: "Sikkim", theme: "indigo", femaleCut: "robe", maleCut: "robe",
      motif: "woven", attire: "Bakhu-inspired layered robe from one regional tradition",
    },
    {
      name: "Tamil Nadu", theme: "gold", femaleCut: "sari", maleCut: "veshti",
      motif: "gold", attire: "Kanchipuram-silk-inspired sari and veshti border",
    },
    {
      name: "Telangana", theme: "blue", femaleCut: "sari", maleCut: "dhoti",
      motif: "ikat", attire: "Pochampally ikat-inspired drape",
    },
    {
      name: "Tripura", theme: "green", femaleCut: "wrap", maleCut: "wrap",
      motif: "woven", attire: "Rignai and risa-inspired woven bands",
    },
    {
      name: "Uttar Pradesh", theme: "teal", femaleCut: "sari", maleCut: "kurta",
      motif: "embroidery", attire: "Chikankari-inspired embroidery and sari styling",
    },
    {
      name: "Uttarakhand", theme: "indigo", femaleCut: "shawl", maleCut: "shawl",
      motif: "stripes", attire: "Pichora-inspired color and wool-layer styling",
    },
    {
      name: "West Bengal", theme: "red", femaleCut: "sari", maleCut: "dhoti",
      motif: "red-border", attire: "Tant-sari and dhoti styling with a red border",
    },
  ];
  const portraits = [
    "warm",
    "deep",
    "medium",
    "light",
  ];
  const stateName = stateShowcase.querySelector("[data-region-state]");
  const avatar = stateShowcase.querySelector("[data-region-avatar]");
  const attire = stateShowcase.querySelector("[data-region-attire]");
  const whatsapp = stateShowcase.querySelector("[data-region-whatsapp]");
  const rotationButton = stateShowcase.querySelector("[data-region-toggle]");
  const nextButton = stateShowcase.querySelector("[data-region-next]");

  if (stateName && avatar && attire && whatsapp && rotationButton && nextButton) {
    let stateIndex = Math.floor(Math.random() * states.length);
    let portraitIndex = Math.floor(Math.random() * portraits.length);
    let rotationPaused =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;
    let pointerOverShowcase = false;

    let activeState = states[stateIndex];

    updateRegionAttireLabel = () => {
      const label =
        document.documentElement.lang === "hi"
          ? "उदाहरणात्मक पुरुष और महिला पहनावे की प्रेरणा: "
          : "Illustrative male and female outfit cues: ";
      attire.textContent = `${label}${activeState.attire}.`;
    };

    function showState(index) {
      stateIndex = index;
      activeState = states[stateIndex];
      stateName.textContent = activeState.name;
      updateRegionAttireLabel();
      avatar.dataset.theme = activeState.theme;
      portraitIndex =
        (portraitIndex + 1 + Math.floor(Math.random() * (portraits.length - 1))) %
        portraits.length;
      avatar.dataset.tone = portraits[portraitIndex];
      avatar.dataset.femaleCut = activeState.femaleCut;
      avatar.dataset.maleCut = activeState.maleCut;
      avatar.dataset.motif = activeState.motif;
      avatar.dataset.headwear = activeState.headwear ?? "none";
      whatsapp.href = whatsappUrl(
        `Hello, I'm enquiring from ${activeState.name} about a DSC. My portal or task is: `,
      );
    }

    updateRegionRotationLabel = () => {
      const hindi = document.documentElement.lang === "hi";
      rotationButton.textContent = rotationPaused
        ? hindi ? "रोटेशन शुरू करें" : "Resume rotation"
        : hindi ? "रोटेशन रोकें" : "Pause rotation";
      rotationButton.setAttribute(
        "aria-label",
        rotationPaused
          ? hindi ? "राज्य रोटेशन शुरू करें" : "Resume state rotation"
          : hindi ? "राज्य रोटेशन रोकें" : "Pause state rotation",
      );
    };

    showState(stateIndex);
    updateRegionRotationLabel();
    rotationButton.addEventListener("click", () => {
      rotationPaused = !rotationPaused;
      updateRegionRotationLabel();
    });
    nextButton.addEventListener("click", () => {
      showState((stateIndex + 1) % states.length);
    });
    stateShowcase.addEventListener("mouseenter", () => {
      pointerOverShowcase = true;
    });
    stateShowcase.addEventListener("mouseleave", () => {
      pointerOverShowcase = false;
    });
    window.setInterval(() => {
      if (rotationPaused || pointerOverShowcase || document.hidden) return;
      const offset = 1 + Math.floor(Math.random() * (states.length - 1));
      showState((stateIndex + offset) % states.length);
    }, 5000);
  }
}

const choiceGuideForm = document.getElementById("choice-guide-form");
const choiceUseCase = document.getElementById("choice-use-case");
const choiceSigner = document.getElementById("choice-signer");
const choiceProvider = document.getElementById("choice-provider");
const choiceGuideResult = document.getElementById("choice-guide-result");
const choiceGuideSubmit = document.getElementById("choice-guide-submit");
let language = window.dscLanguage?.current === "hi" ? "hi" : "en";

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

// lang.js owns the language button and the stored choice; this page only
// rebuilds the parts it rendered itself when the language changes.
document.addEventListener?.("dsc:languagechange", (event) => {
  language = event.detail?.language === "hi" ? "hi" : "en";
  updateRegionRotationLabel();
  updateRegionAttireLabel();
  if (choiceGuideResult && !choiceGuideResult.hidden && choiceGuideForm) {
    choiceGuideForm.requestSubmit();
  }
});

const docChecklist = document.querySelector("[data-doc-checklist]");
if (docChecklist) {
  const boxes = Array.from(docChecklist.querySelectorAll("input[type='checkbox']"));
  const progress = docChecklist.querySelector("[data-doc-checklist-progress]");
  const copyButton = docChecklist.querySelector("[data-doc-checklist-copy]");
  const resetButton = docChecklist.querySelector("[data-doc-checklist-reset]");
  const remainingItems = () =>
    boxes
      .filter((box) => !box.checked)
      .map((box) => box.closest("label")?.textContent.trim())
      .filter(Boolean);
  const updateChecklist = () => {
    const checked = boxes.filter((box) => box.checked).length;
    const remaining = boxes.length - checked;
    if (progress) {
      progress.textContent =
        remaining === 0
          ? `All ${boxes.length} items prepared. Ask the provider to confirm the current list.`
          : `${checked} of ${boxes.length} prepared`;
    }
    if (copyButton) copyButton.disabled = remaining === 0;
  };
  boxes.forEach((box) => box.addEventListener("change", updateChecklist));
  copyButton?.addEventListener("click", async () => {
    const items = remainingItems();
    if (items.length === 0) return;
    const text = `DSC preparation checklist — remaining items:\n- ${items.join("\n- ")}`;
    try {
      await navigator.clipboard.writeText(text);
      copyButton.textContent = "Copied";
      setTimeout(() => {
        copyButton.textContent = "Copy remaining items";
      }, 2000);
    } catch {
      copyButton.textContent = "Copy unavailable";
    }
  });
  resetButton?.addEventListener("click", () => {
    boxes.forEach((box) => {
      box.checked = false;
    });
    updateChecklist();
  });
  updateChecklist();
}


const priceCalculator = document.querySelector("[data-price-calculator]");
if (priceCalculator) {
  const providerSelect = priceCalculator.querySelector("[data-price-provider]");
  const productSelect = priceCalculator.querySelector("[data-price-product-select]");
  const validitySelect = priceCalculator.querySelector("[data-price-validity]");
  const tokenSelect = priceCalculator.querySelector("[data-price-token]");
  const quantityInput = priceCalculator.querySelector("[data-price-quantity]");
  const tokenQuantityInput = priceCalculator.querySelector(
    "[data-price-token-quantity]",
  );
  const totalNode = priceCalculator.querySelector("[data-price-total]");
  const breakdown = priceCalculator.querySelector("[data-price-breakdown]");
  const noteNode = priceCalculator.querySelector("[data-price-note]");
  const whatsappLink = priceCalculator.querySelector("[data-price-whatsapp]");
  const bulkDialog = document.querySelector("[data-bulk-dialog]");
  const bulkCopy = bulkDialog?.querySelector("[data-bulk-copy]");
  const bulkWhatsapp = bulkDialog?.querySelector("[data-bulk-whatsapp]");
  const bulkOpeners = document.querySelectorAll("[data-bulk-open]");
  const currency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });
  let wasBulk = false;
  let lastQuote = "";
  let tokenQtyDirty = false;
  const orderBuilder = priceCalculator.hasAttribute("data-order-builder")
    ? priceCalculator
    : null;
  const catalog = globalThis.DSC_PRICES;
  const courierRate = Number(catalog?.courier ?? 100);
  const courierFor = (tokenId, tokenQty) =>
    catalog?.courierCharge?.(tokenId, tokenQty) ??
    (tokenId === "own" || tokenQty < 1 ? 0 : courierRate);
  const tokenCapacity = Number(catalog?.tokenCapacity ?? 5);

  const selectedText = (select) =>
    select.selectedOptions[0]?.textContent.trim().replace(/\s+—.*$/, "") ?? "";
  const quantity = () =>
    Math.max(1, Math.min(50, Math.trunc(Number(quantityInput.value) || 1)));
  const tokenQuantity = () => {
    if (!tokenQuantityInput) return quantity();
    return Math.max(
      0,
      Math.min(50, Math.trunc(Number(tokenQuantityInput.value) || 0)),
    );
  };
  const suggestedTokenQuantity = (qty = quantity()) =>
    catalog?.suggestedTokenQuantity?.(qty) ??
    Math.max(1, Math.ceil(qty / tokenCapacity));
  const discountPercent = (qty = quantity()) =>
    catalog?.discountPercent?.(qty) ?? 0;
  const syncTokenQuantity = () => {
    if (!tokenQuantityInput || tokenQtyDirty) return;
    const suggested = suggestedTokenQuantity();
    if (tokenQuantityInput.value !== String(suggested)) {
      tokenQuantityInput.value = String(suggested);
    }
  };
  const priceFor = (
    provider = providerSelect.value,
    product = productSelect.value,
    validity = validitySelect.value,
  ) => {
    const catalog = globalThis.DSC_PRICES;
    if (catalog?.products) {
      const productData = catalog.products.find((item) => item.id === product);
      const row = productData?.prices?.[provider];
      return Number(row?.[Number(validity) - 1] || 0);
    }
    const table = document.querySelector(
      `table[data-price-product="${product}"]`,
    );
    const cell = table?.querySelector(
      `tr[data-provider="${provider}"] td[data-validity="${validity}"]`,
    );
    return Number(cell?.dataset.price || 0);
  };
  const certificatePrice = () => priceFor();
  const allowedProviders = (id = productSelect.value) =>
    catalog?.allowedProviders?.(id) ??
    catalog?.providers?.map((provider) => provider.id) ??
    [];
  const isFreeToken = (
    id = productSelect.value,
    validity = validitySelect.value,
  ) => catalog?.isFreeToken?.(id, validity) === true;
  const freeTokenQuantity = (qty = quantity(), tokens = tokenQuantity()) =>
    catalog?.freeTokenQuantity?.(
      productSelect.value,
      validitySelect.value,
      qty,
      tokens,
    ) ?? 0;
  const syncProviderAvailability = () => {
    const allowed = new Set(allowedProviders());
    for (const option of providerSelect.options) {
      option.disabled = !allowed.has(option.value);
    }
    if (!allowed.has(providerSelect.value)) {
      const first = [...providerSelect.options].find((option) => !option.disabled);
      if (first) providerSelect.value = first.value;
    }
    if (!orderBuilder) return;
    orderBuilder.querySelectorAll("[data-order-provider]").forEach((radio) => {
      const usable = allowed.has(radio.value);
      radio.disabled = !usable;
      const label = radio.closest("label");
      if (label) label.hidden = !usable;
    });
    const checked = orderBuilder.querySelector(
      "[data-order-provider]:checked:not(:disabled)",
    );
    if (!checked) {
      const first = orderBuilder.querySelector(
        "[data-order-provider]:not(:disabled)",
      );
      if (first) {
        first.checked = true;
        providerSelect.value = first.value;
      }
    }
  };
  const syncTokenLabels = () => {
    const allowance = freeTokenQuantity();
    for (const option of tokenSelect.options) {
      if (!option.dataset.baseLabel) {
        option.dataset.baseLabel = option.textContent.trim();
      }
      if (option.value === "own") continue;
      const base = option.dataset.baseLabel.replace(/\s+—.*$/, "");
      option.textContent =
        allowance > 0
          ? `${base} — Free up to ${allowance}`
          : `${base} — ₹350`;
    }
    if (!orderBuilder) return;
    orderBuilder.querySelectorAll("[data-order-token-price]").forEach((node) => {
      node.textContent = allowance > 0 ? `Free up to ${allowance}` : "₹350";
    });
    orderBuilder.querySelectorAll("[data-order-token-note]").forEach((node) => {
      const precision = node.dataset.orderTokenNote === "precision";
      const base = precision
        ? "Includes the bulk PDF signing utility at no extra charge."
        : "Standard token and driver.";
      node.textContent =
        allowance > 0
          ? `${base} The free-token offer covers ${allowance} token${allowance === 1 ? "" : "s"}; extra tokens are ₹350 each.`
          : base;
    });
  };
  const summary = () => {
    const qty = quantity();
    const tokenQty = tokenQuantity();
    const freeToken = isFreeToken();
    const freeTokenQty = freeTokenQuantity(qty, tokenQty);
    const paidTokenQty = Math.max(0, tokenQty - freeTokenQty);
    const tokenId = tokenSelect.value;
    const tokenPrice =
      Number(tokenSelect.selectedOptions[0]?.dataset.price ?? tokenSelect.value) || 0;
    const baseTokenLabel = selectedText(tokenSelect);
    const tokenLabel = baseTokenLabel;
    const precisionToken = tokenId === "precision";
    const productLabel = selectedText(productSelect);
    const validityLabel = selectedText(validitySelect);
    const certificate = certificatePrice() * qty;
    const discountPercentValue = discountPercent(qty);
    const discount = Math.round((certificate * discountPercentValue) / 100);
    const certificateAfterDiscount = certificate - discount;
    const tokens = tokenPrice * paidTokenQty;
    const bulk = discountPercentValue > 0;
    const courier = courierFor(tokenId, tokenQty);
    return {
      qty,
      tokenQty,
      tokenId,
      freeToken,
      freeTokenQty,
      paidTokenQty,
      tokenPrice,
      tokenLabel,
      precisionToken,
      productLabel,
      validityLabel,
      certificate,
      discountPercent: discountPercentValue,
      discount,
      certificateAfterDiscount,
      tokens,
      bulk,
      courier,
      total: certificateAfterDiscount + tokens + courier,
    };
  };

  const update = () => {
    syncProviderAvailability();
    const ownTokenSelected = tokenSelect.value === "own";
    if (tokenQuantityInput) {
      tokenQuantityInput.disabled = ownTokenSelected;
      if (ownTokenSelected) tokenQuantityInput.value = "0";
    }
    if (!ownTokenSelected) {
      syncTokenQuantity();
      if (tokenQuantityInput && tokenQuantity() < 1) {
        tokenQuantityInput.value = "1";
      }
    }
    syncTokenLabels();
    const data = summary();
    totalNode.textContent = currency.format(data.total);
    breakdown.replaceChildren();
    const rows = [
      [
        `${data.qty} × ${providerSelect.value} ${data.productLabel} (${data.validityLabel})`,
        currency.format(data.certificate),
      ],
    ];
    if (data.discount > 0) {
      rows.push([
        `Bulk discount (${data.discountPercent}%)`,
        `−${currency.format(data.discount)}`,
      ]);
    }
    if (data.tokenId === "own") {
      rows.push(["Own compatible token", "₹0"]);
    } else {
      if (data.freeTokenQty > 0) {
        rows.push([
          `${data.freeTokenQty} × ${data.tokenLabel} token${data.freeTokenQty === 1 ? "" : "s"} (free offer)`,
          "Free",
        ]);
      }
      if (data.paidTokenQty > 0) {
        rows.push([
          `${data.paidTokenQty} × ${data.tokenLabel} token${data.paidTokenQty === 1 ? "" : "s"}`,
          currency.format(data.tokens),
        ]);
      }
    }
    if (data.precisionToken) {
      rows.push(["Bulk PDF signing utility (Precision)", "Included"]);
    }
    rows.push([
      data.courier > 0
        ? "Courier, all India"
        : data.tokenId === "own"
          ? "Courier (own token)"
          : "Courier (no token)",
      currency.format(data.courier),
    ]);
    for (const [label, value] of rows) {
      const item = document.createElement("li");
      const name = document.createElement("span");
      name.textContent = label;
      const amount = document.createElement("span");
      amount.textContent = value;
      item.append(name, amount);
      breakdown.append(item);
    }
    const tokenCapacityNote = `One token can store up to ${tokenCapacity} certificates where the issuer and portal allow it.`;
    const courierNote =
      data.courier > 0
        ? "Courier is charged once per order."
        : data.tokenId === "own"
          ? "No courier charge when you use your own compatible token."
          : "No courier charge because no token is included in this quote.";
    const freeOfferName = productSelect.value.startsWith("foreign")
      ? "the foreign individual DSC"
      : "the 3-year Class 3 combo";
    const deliveryNote = productSelect.value.startsWith("foreign")
      ? "Prices include GST; international delivery is quoted separately."
      : "Prices include GST.";
    if (data.freeToken && data.tokenId !== "own") {
      const extra =
        data.paidTokenQty > 0
          ? ` ${data.paidTokenQty} extra token${data.paidTokenQty === 1 ? " is" : "s are"} charged at ₹350 each.`
          : "";
      noteNode.textContent = `The free-token offer covers ${data.freeTokenQty} token${data.freeTokenQty === 1 ? "" : "s"} with ${freeOfferName}.${extra} ${deliveryNote} ${courierNote} ${data.bulk ? `The ${data.discountPercent}% bulk discount applies to the certificate subtotal only. ` : ""}${tokenCapacityNote}`;
    } else if (data.bulk) {
      noteNode.textContent = `Certificate prices include GST. A ${data.discountPercent}% bulk discount is applied to the certificate subtotal only; tokens and courier are not discounted. ${courierNote} ${tokenCapacityNote} Confirm before sharing a token between different signers.`;
    } else if (data.precisionToken) {
      noteNode.textContent = `Prices include GST. The Precision token includes the bulk PDF signing utility at no extra charge. ${courierNote} ${tokenCapacityNote}`;
    } else {
      noteNode.textContent = `Prices include GST for the certificate. ${courierNote} ${tokenCapacityNote}`;
    }
    const freeTokenPart =
      data.freeTokenQty > 0
        ? ` (${data.freeTokenQty} free${data.paidTokenQty > 0 ? `, ${data.paidTokenQty} paid at ₹350` : ""})`
        : "";
    const tokenText = data.tokenId === "own"
      ? "own token"
      : `${data.tokenQty} × ${data.tokenLabel} token${data.tokenQty === 1 ? "" : "s"}${freeTokenPart}${data.precisionToken ? " with included bulk PDF signer" : ""}`;
    const discountText = data.discount > 0
      ? `, ${data.discountPercent}% certificate discount`
      : "";
    const courierText = data.courier > 0 ? "all-India courier" : "no courier needed";
    const message = data.bulk
      ? `Hello, I would like a quote for ${data.qty} certificates${discountText}: ${providerSelect.value}, ${data.productLabel}, ${data.validityLabel}, ${tokenText}, ${courierText}. Estimated total ${currency.format(data.total)}. Please confirm availability and delivery.`
      : `Hello, I would like a quote for ${data.qty} × ${providerSelect.value} ${data.productLabel}, ${data.validityLabel}, ${tokenText}, with ${courierText}. Estimated total ${currency.format(data.total)}. Please confirm availability.`;
    lastQuote = message;
    whatsappLink.href = `https://wa.me/917388288022?text=${encodeURIComponent(message)}`;
    if (bulkCopy) {
      const freeText =
        data.freeToken && data.tokenId !== "own" && data.freeTokenQty > 0
          ? `The free-token offer covers ${data.freeTokenQty} token${data.freeTokenQty === 1 ? "" : "s"} with ${freeOfferName}${data.paidTokenQty > 0 ? `; ${data.paidTokenQty} extra token${data.paidTokenQty === 1 ? " is" : "s are"} charged at ₹350 each` : ""}. `
          : "";
      bulkCopy.textContent = `You selected ${data.qty} certificates and ${data.tokenQty} token${data.tokenQty === 1 ? "" : "s"}: ${providerSelect.value} ${data.productLabel}, ${data.validityLabel}. ${freeText}${data.discountPercent ? `${data.discountPercent}% is applied to the certificate subtotal only; tokens and courier are not discounted. ` : ""}One token can store up to ${tokenCapacity} certificates where the issuer allows it. Share the requirement and we will confirm availability.`;
    }
    if (bulkWhatsapp) {
      bulkWhatsapp.href = `https://wa.me/917388288022?text=${encodeURIComponent(message)}`;
    }
    if (orderBuilder) updateOrderCards();
    if (data.qty >= 10 && !wasBulk) openBulk();
    wasBulk = data.qty >= 10;
  };

  function updateOrderCards() {
    orderBuilder.querySelectorAll("[data-order-provider-price]").forEach((node) => {
      node.textContent = currency.format(priceFor(node.dataset.orderProviderPrice));
    });
    orderBuilder.querySelectorAll("[data-order-validity-price]").forEach((node) => {
      node.textContent = currency.format(
        priceFor(
          providerSelect.value,
          productSelect.value,
          node.dataset.orderValidityPrice,
        ),
      );
    });
    const providerIds = [...providerSelect.options].map((option) => option.value);
    orderBuilder.querySelectorAll("[data-order-product-from]").forEach((node) => {
      const prices = providerIds
        .map((provider) =>
          priceFor(provider, node.dataset.orderProductFrom, validitySelect.value),
        )
        .filter((value) => value > 0);
      node.textContent = prices.length
        ? `from ${currency.format(Math.min(...prices))}`
        : "";
    });
    const summaryTitle = orderBuilder.querySelector("[data-order-summary-title]");
    if (summaryTitle) {
      const tokenQty = tokenQuantity();
      const ownToken =
        Number(tokenSelect.selectedOptions[0]?.dataset.price ?? tokenSelect.value) === 0;
      const tokenText = ownToken
        ? "own token"
        : `${tokenQty} token${tokenQty === 1 ? "" : "s"}`;
      summaryTitle.textContent = `${quantity()} certificate${quantity() === 1 ? "" : "s"} · ${tokenText} · ${providerSelect.value} ${selectedText(productSelect)}, ${selectedText(validitySelect)}`;
    }
  }

  if (orderBuilder) {
    const params = new URLSearchParams(window.location.search);
    const groups = [
      ["[data-order-product]", productSelect, "product"],
      ["[data-order-provider]", providerSelect, "provider"],
      ["[data-order-validity]", validitySelect, "validity"],
      ["[data-order-token]", tokenSelect, "token"],
    ];
    for (const [selector, select, param] of groups) {
      const requested = params.get(param);
      const option = requested
        ? [...select.options].find((item) => item.value === requested)
        : null;
      if (option) {
        select.value = option.value;
        const radio = orderBuilder.querySelector(
          `${selector}[value="${option.value}"]`,
        );
        if (radio) radio.checked = true;
      } else {
        const checked = orderBuilder.querySelector(`${selector}:checked`);
        if (checked) select.value = checked.value;
      }
      orderBuilder.querySelectorAll(selector).forEach((radio) => {
        radio.addEventListener("change", () => {
          if (!radio.checked) return;
          select.value = radio.value;
          select.dispatchEvent(new Event("change", { bubbles: true }));
        });
      });
    }
    const requestedQuantity = Number(params.get("qty"));
    if (Number.isFinite(requestedQuantity) && requestedQuantity >= 1) {
      quantityInput.value = String(Math.min(50, Math.trunc(requestedQuantity)));
    }
    const requestedTokens = Number(params.get("tokens"));
    if (
      tokenQuantityInput &&
      params.has("tokens") &&
      Number.isFinite(requestedTokens) &&
      requestedTokens >= 0
    ) {
      tokenQuantityInput.value = String(Math.min(50, Math.trunc(requestedTokens)));
      tokenQtyDirty = true;
    }
    orderBuilder.querySelectorAll("[data-order-quantity-step]").forEach((button) => {
      button.addEventListener("click", () => {
        const next = quantity() + Number(button.dataset.orderQuantityStep || 0);
        quantityInput.value = String(Math.max(1, Math.min(50, next)));
        quantityInput.dispatchEvent(new Event("change", { bubbles: true }));
      });
    });
    orderBuilder
      .querySelectorAll("[data-order-token-quantity-step]")
      .forEach((button) => {
        button.addEventListener("click", () => {
          if (!tokenQuantityInput) return;
          tokenQtyDirty = true;
          const next =
            tokenQuantity() + Number(button.dataset.orderTokenQuantityStep || 0);
          tokenQuantityInput.value = String(Math.max(0, Math.min(50, next)));
          tokenQuantityInput.dispatchEvent(new Event("change", { bubbles: true }));
        });
      });
    const copyButton = orderBuilder.querySelector("[data-order-copy]");
    copyButton?.addEventListener("click", async () => {
      if (!navigator.clipboard?.writeText || !lastQuote) return;
      try {
        await navigator.clipboard.writeText(lastQuote);
        copyButton.textContent = "Quote copied";
        window.setTimeout(() => {
          copyButton.textContent = "Copy quote";
        }, 2000);
      } catch {
        copyButton.textContent = "Copy unavailable";
      }
    });
  }

  function openBulk() {
    if (!bulkDialog || bulkDialog.open) return;
    if (typeof bulkDialog.showModal === "function") bulkDialog.showModal();
    else bulkDialog.setAttribute("open", "");
  }

  priceCalculator.addEventListener("input", update);
  priceCalculator.addEventListener("change", update);
  priceCalculator.addEventListener("submit", (event) => event.preventDefault());
  tokenQuantityInput?.addEventListener("input", () => {
    tokenQtyDirty = true;
  });
  tokenQuantityInput?.addEventListener("change", () => {
    tokenQtyDirty = true;
    tokenQuantityInput.value = String(tokenQuantity());
    update();
  });
  quantityInput.addEventListener("change", () => {
    quantityInput.value = String(quantity());
    update();
  });
  bulkOpeners.forEach((button) => {
    button.addEventListener("click", () => {
      if (quantity() < 10) quantityInput.value = "10";
      update();
      openBulk();
    });
  });
  bulkDialog?.addEventListener("click", (event) => {
    if (event.target === bulkDialog) bulkDialog.close();
  });
  update();
}

const dscFinder = document.querySelector("[data-dsc-finder]");
if (dscFinder) {
  const portalSelect = dscFinder.querySelector("[data-dsc-finder-portal]");
  const signerSelect = dscFinder.querySelector("[data-dsc-finder-signer]");
  const typeNode = dscFinder.querySelector("[data-dsc-finder-type]");
  const whyNode = dscFinder.querySelector("[data-dsc-finder-why]");
  const confirmNode = dscFinder.querySelector("[data-dsc-finder-confirm]");
  const orderLink = dscFinder.querySelector("[data-dsc-finder-order]");
  const sourceLink = dscFinder.querySelector("[data-dsc-finder-source]");
  const options = {
    gst: {
      type: "Class 3 signing",
      product: "signing",
      why: "GST accepts a PAN-based Class 2 or Class 3 DSC. Companies and LLPs must sign with a DSC; the authorised signatory’s certificate is registered on the portal.",
      confirm: "Confirm the authorised signatory, PAN-based certificate and current GST registration step.",
      source: "https://tutorial.gst.gov.in/userguide/loginanddsc/Register__Update_DSC.htm",
    },
    mca: {
      type: "Class 3 signing",
      product: "signing",
      why: "MCA21 asks for a Class 2 or above signing certificate. The business user must associate the DSC with the correct role before filing.",
      confirm: "Confirm the company or LLP role, business user and the signer’s association on MCA V3.",
      source: "https://mca.gov.in/content/mca/global/en/mca/dsc-services-v3/acquire-dsc.html",
    },
    "income-tax": {
      type: "Class 3 signing",
      product: "signing",
      why: "Income-tax e-filing accepts a Class 2 or Class 3 DSC. The certificate must be registered and active before it can be used to verify a return.",
      confirm: "Confirm the form, the taxpayer or representative signer, and whether e-verification needs DSC registration.",
      source: "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/register-digital-signature-certificate",
    },
    epfo: {
      type: "Class 3 signing",
      product: "signing",
      why: "EPFO guidance uses a Class 2 or Class 3 DSC, typically for the employer or the person authorised to attest a transfer claim.",
      confirm: "Confirm the employer portal step, the authorised signer and whether e-sign is accepted for that form.",
      source: "https://epfindia.gov.in/site_docs/PDFs/OTCP_PDFs/FAQ_DSC.pdf",
    },
    gem: {
      type: "Signing, or combo if the bid names encryption",
      product: "signing",
      why: "GeM tells sellers to obtain a DSC and token from a CCA-certified agency. The bid document and the exact GeM action decide whether signing alone is enough.",
      confirm: "Open the bid document and check for signing, encryption or both; confirm the seller entity and signer.",
      source: "https://gem.gov.in/userFaqs/seller",
    },
    etender: {
      type: "Class 3 combo (signing + encryption)",
      product: "combo",
      why: "CPPP guidance uses a Class 3 DSC, and CPPP guidelines call for both signing and encryption. Some state portals or tenders may ask for signing only.",
      confirm: "Read the active tender and portal DSC page; confirm whether encryption is named before choosing.",
      source: "https://eprocure.gov.in/eprocure/app?page=DSCInfo&service=page",
    },
    icegate: {
      type: "Class 3 combo (individual, signing + encryption)",
      product: "combo",
      why: "ICEGATE guidance asks for a Class 3 individual DSC with encryption. The certificate should be in the individual user’s name.",
      confirm: "Confirm the ICEGATE user registration and browser setup before a shipping-bill or bill-of-entry deadline.",
      source: "https://www.icegate.gov.in/help/faq",
    },
    dgft: {
      type: "DGFT / IEC-based certificate",
      product: "dgft",
      why: "DGFT uses a Class 2 or Class 3 DSC. For an IEC holder, the certificate should be IEC-based and linked to the firm’s IEC.",
      confirm: "Confirm the IEC holder, authorised signer and whether the certificate needs the IEC embedded.",
      source: "https://content.dgft.gov.in/Website/DGFT_Website-Digital_Signature_Registration.pdf",
    },
    ipr: {
      type: "Class 3 signing",
      product: "signing",
      why: "Patent, trademark and other IPR portals usually work with a Class 3 signing certificate for the applicant or authorised agent.",
      confirm: "Confirm the form, applicant or agent name and any encryption requirement on the current IP India portal.",
      source: "https://ipindia.gov.in/",
    },
    auction: {
      type: "Class 3 combo (signing + encryption)",
      product: "combo",
      why: "E-auction portals often encrypt bid documents, so they commonly ask for both signing and encryption.",
      confirm: "Check the specific auction portal’s registration and bid instructions, and test the token before the auction closes.",
      source: "https://eprocure.gov.in/eprocure/app?page=DSCInfo&service=page",
    },
    other: {
      type: "Check the portal instruction first",
      product: "signing",
      why: "A class label alone is not a portal-specific guarantee. The portal or tender should name the signer, the class and whether encryption is needed.",
      confirm: "Send us the portal and the exact task; we will help narrow it down without guessing.",
      source: "./dsc-application-checklist.html",
    },
  };
  const updateFinder = () => {
    const entry = options[portalSelect.value] || options.other;
    const organisation = signerSelect.value === "organisation";
    const type = organisation && entry.product === "signing"
      ? "Class 3 organisation signing"
      : entry.type;
    typeNode.textContent = type;
    whyNode.textContent = entry.why;
    confirmNode.textContent = entry.confirm;
    orderLink.href = `./order.html?product=${entry.product}&qty=1`;
    orderLink.textContent = `Start a ${type.toLowerCase()} order`;
    sourceLink.href = entry.source;
    sourceLink.textContent = entry.source.startsWith("./")
      ? "Read the application checklist"
      : "Open the official portal guidance";
  };
  portalSelect.addEventListener("change", updateFinder);
  signerSelect.addEventListener("change", updateFinder);
  updateFinder();
}

const bulkBuilder = document.querySelector("[data-bulk-builder]");
if (bulkBuilder) {
  const quantity = bulkBuilder.querySelector("[data-bulk-quantity]");
  const tokenQuantityInput = bulkBuilder.querySelector("[data-bulk-token-quantity]");
  const product = bulkBuilder.querySelector("[data-bulk-product]");
  const provider = bulkBuilder.querySelector("[data-bulk-provider]");
  const validity = bulkBuilder.querySelector("[data-bulk-validity]");
  const token = bulkBuilder.querySelector("[data-bulk-token]");
  const state = bulkBuilder.querySelector("[data-bulk-state]");
  const link = bulkBuilder.querySelector("[data-bulk-whatsapp]");
  const summary = bulkBuilder.querySelector("[data-bulk-summary]");
  const note = bulkBuilder.querySelector("[data-bulk-note]");
  const catalog = globalThis.DSC_PRICES;
  const tokenCapacity = Number(catalog?.tokenCapacity ?? 5);
  const currency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });
  let tokenQtyDirty = false;
  const certificateCount = () =>
    Math.max(1, Math.min(500, Math.trunc(Number(quantity.value) || 1)));
  const tokenCount = (count) => {
    if (tokenQuantityInput.value === "") return 0;
    return Math.max(0, Math.min(100, Math.trunc(Number(tokenQuantityInput.value) || 0)));
  };
  const syncBulkProviders = () => {
    const allowed = catalog?.allowedProviders?.(product.value) ?? [];
    for (const option of provider.options) {
      option.disabled = !allowed.includes(option.value);
    }
    if (!allowed.includes(provider.value)) {
      const first = [...provider.options].find((option) => !option.disabled);
      if (first) provider.value = first.value;
    }
    return catalog?.isFreeToken?.(product.value, validity.value) === true;
  };
  const syncBulkTokenLabels = (allowance) => {
    for (const option of token.options) {
      if (!option.dataset.baseLabel) {
        option.dataset.baseLabel = option.textContent.trim();
      }
      if (option.value === "own") continue;
      const base = option.dataset.baseLabel.replace(/\s+—.*$/, "");
      option.textContent =
        allowance > 0
          ? `${base} — Free up to ${allowance}`
          : `${base} — ₹350`;
    }
  };
  const updateBulk = () => {
    const count = certificateCount();
    quantity.value = String(count);
    syncBulkProviders();
    const ownToken = token.value === "own";
    if (tokenQuantityInput) {
      tokenQuantityInput.disabled = ownToken;
      if (ownToken) tokenQuantityInput.value = "0";
    }
    if (!ownToken) {
      if (tokenQuantityInput && tokenCount(count) < 1) {
        tokenQuantityInput.value = "1";
      }
      if (!tokenQtyDirty && tokenQuantityInput) {
        const suggested = catalog?.suggestedTokenQuantity?.(count) ?? Math.max(1, Math.ceil(count / tokenCapacity));
        tokenQuantityInput.value = String(suggested);
      }
    }
    const tokenQty = ownToken ? 0 : tokenCount(count);
    const freeTokenQty = ownToken
      ? 0
      : (catalog?.freeTokenQuantity?.(
          product.value,
          validity.value,
          count,
          tokenQty,
        ) ?? 0);
    const paidTokenQty = Math.max(0, tokenQty - freeTokenQty);
    syncBulkTokenLabels(freeTokenQty);
    const productData = catalog?.products?.find((item) => item.id === product.value);
    const unitPrice = Number(productData?.prices?.[provider.value]?.[Number(validity.value) - 1] || 0);
    const certificateTotal = unitPrice * count;
    const discountPercent = catalog?.discountPercent?.(count) ?? 0;
    const discount = Math.round((certificateTotal * discountPercent) / 100);
    const tokenData = catalog?.tokens?.find((item) => item.id === token.value);
    const tokenUnit = Number(tokenData?.price ?? 0);
    const tokenTotal = tokenUnit * paidTokenQty;
    const courier =
      catalog?.courierCharge?.(token.value, tokenQty) ??
      (ownToken || tokenQty < 1 ? 0 : Number(catalog?.courier ?? 100));
    const total = certificateTotal - discount + tokenTotal + courier;
    const productLabel = product.selectedOptions[0]?.textContent.trim() ?? product.value;
    const tokenLabel = token.selectedOptions[0]?.textContent.trim().replace(/\s+—.*$/, "") ?? token.value;
    const validityLabel = validity.selectedOptions[0]?.textContent.trim() ?? validity.value;
    const freeTokenPart =
      freeTokenQty > 0
        ? `, ${freeTokenQty} free${paidTokenQty > 0 ? `, ${paidTokenQty} paid at ₹350` : ""}`
        : "";
    const tokenPart = ownToken
      ? "own compatible token"
      : `${tokenQty} token${tokenQty === 1 ? "" : "s"} (${tokenLabel}${freeTokenPart})`;
    const parts = [
      `${count} certificate${count === 1 ? "" : "s"}`,
      tokenPart,
      `${provider.value} ${productLabel}`,
      validityLabel,
    ];
    if (state.value.trim()) parts.push(`delivery to ${state.value.trim()}`);
    if (discountPercent) parts.push(`${discountPercent}% certificate discount`);
    parts.push(`estimated total ${currency.format(total)}`);
    const text = `Hello, I would like a bulk DSC quote: ${parts.join(", ")}. Please confirm availability and delivery.`;
    link.href = whatsappUrl(text);
    summary.textContent = `${count} certificate${count === 1 ? "" : "s"} · ${ownToken ? "own token" : `${tokenQty} token${tokenQty === 1 ? "" : "s"}`} · ${provider.value} ${productLabel} · ${validityLabel} · ${tokenLabel}`;
    if (note) {
      const freeOfferName = product.value.startsWith("foreign")
        ? "the foreign individual DSC"
        : "the 3-year Class 3 combo";
      const freeText =
        freeTokenQty > 0
          ? `The free-token offer covers ${freeTokenQty} token${freeTokenQty === 1 ? "" : "s"} with ${freeOfferName}${paidTokenQty > 0 ? `; ${paidTokenQty} extra token${paidTokenQty === 1 ? " is" : "s are"} charged at ₹350 each` : ""}. `
          : "";
      const courierText = courier > 0
        ? `Courier: ${currency.format(courier)}. `
        : ownToken
          ? "No courier charge with your own token. "
          : "No courier charge because no token is included. ";
      note.textContent = `${freeText}${discountPercent ? `${discountPercent}% discount on the certificate subtotal: −${currency.format(discount)}. ` : "No certificate discount at this quantity. "}Tokens: ${currency.format(tokenTotal)}. ${courierText}Estimated total: ${currency.format(total)}. Token and courier charges are not discounted.`;
    }
  };
  tokenQuantityInput?.addEventListener("input", () => {
    tokenQtyDirty = true;
  });
  bulkBuilder.addEventListener("input", updateBulk);
  bulkBuilder.addEventListener("change", updateBulk);
  bulkBuilder.addEventListener("submit", (event) => event.preventDefault());
  updateBulk();
}

document.getElementById("year").textContent = new Date().getFullYear();
