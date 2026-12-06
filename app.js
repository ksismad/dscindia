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
  updateRegionRotationLabel();
  updateRegionAttireLabel();
  languageButton.textContent = language === "en" ? "हिन्दी" : "English";
  languageButton.setAttribute(
    "aria-label",
    language === "en" ? "Switch language to Hindi" : "Switch language to English",
  );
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
  const orderBuilder = priceCalculator.hasAttribute("data-order-builder")
    ? priceCalculator
    : null;
  const courierRate = Number(globalThis.DSC_PRICES?.courier ?? 100);

  const selectedText = (select) =>
    select.selectedOptions[0]?.textContent.trim().replace(/\s+—.*$/, "") ?? "";
  const quantity = () =>
    Math.max(1, Math.min(50, Math.trunc(Number(quantityInput.value) || 1)));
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
  const summary = () => {
    const qty = quantity();
    const tokenPrice =
      Number(tokenSelect.selectedOptions[0]?.dataset.price ?? tokenSelect.value) ||
      0;
    const tokenLabel = selectedText(tokenSelect);
    const precisionToken = tokenPrice > 0 && tokenLabel === "Precision";
    const productLabel = selectedText(productSelect);
    const validityLabel = selectedText(validitySelect);
    const certificate = certificatePrice() * qty;
    const tokens = tokenPrice * qty;
    const bulk = qty >= 10;
    const courier = bulk ? 0 : courierRate;
    return {
      qty,
      tokenPrice,
      tokenLabel,
      precisionToken,
      productLabel,
      validityLabel,
      certificate,
      tokens,
      bulk,
      courier,
      total: certificate + tokens + courier,
    };
  };

  const update = () => {
    const data = summary();
    const totalText = data.bulk
      ? `${currency.format(data.total)} +`
      : currency.format(data.total);
    totalNode.textContent = totalText;
    breakdown.replaceChildren();
    const rows = [
      [
        `${data.qty} × ${providerSelect.value} ${data.productLabel} (${data.validityLabel})`,
        currency.format(data.certificate),
      ],
    ];
    if (data.tokenPrice > 0) {
      rows.push([
        `${data.qty} × ${data.tokenLabel} token`,
        currency.format(data.tokens),
      ]);
    } else {
      rows.push(["Own compatible token", "₹0"]);
    }
    if (data.precisionToken) {
      rows.push(["Bulk PDF signing utility (Precision)", "Included"]);
    }
    rows.push([
      "Courier, all India",
      data.bulk ? "In bulk quote" : currency.format(data.courier),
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
    noteNode.textContent = data.bulk
      ? "Indicative amount before bulk discount and courier. Send the requirement to get a bulk rate."
      : data.precisionToken
        ? "Prices include GST. The Precision token also includes the bulk PDF signing utility at no extra charge. Courier is charged once per order."
        : "Prices include GST for the certificate. Courier is charged once per order and the token is charged per certificate.";
    const tokenText = data.tokenPrice > 0
      ? `${data.tokenLabel} token${data.precisionToken ? " with included bulk PDF signer" : ""}`
      : "own token";
    const message = data.bulk
      ? `Hello, I need bulk DSC rates for ${data.qty} certificates: ${providerSelect.value}, ${data.productLabel}, ${data.validityLabel}, ${tokenText}. Please share bulk pricing and delivery.`
      : `Hello, I would like a quote for ${data.qty} × ${providerSelect.value} ${data.productLabel}, ${data.validityLabel}, ${tokenText}, with all-India courier. Estimated total ${currency.format(data.total)}. Please confirm availability.`;
    lastQuote = message;
    whatsappLink.href = `https://wa.me/917388288022?text=${encodeURIComponent(message)}`;
    if (bulkCopy) {
      bulkCopy.textContent = `You selected ${data.qty} × ${providerSelect.value} ${data.productLabel}, ${data.validityLabel}. Bulk rates depend on quantity, token choice and delivery location.${data.precisionToken ? " Precision tokens include the bulk PDF signing utility at no extra charge." : ""} Share the requirement and we will confirm the rate.`;
    }
    if (bulkWhatsapp) {
      bulkWhatsapp.href = `https://wa.me/917388288022?text=${encodeURIComponent(
        `Hello, I need bulk DSC rates for ${data.qty} certificates: ${providerSelect.value}, ${data.productLabel}, ${data.validityLabel}, ${tokenText}. Please share bulk pricing and delivery.`,
      )}`;
    }
    if (orderBuilder) updateOrderCards();
    if (data.bulk && !wasBulk) openBulk();
    wasBulk = data.bulk;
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
      summaryTitle.textContent = `${quantity()} × ${providerSelect.value} ${selectedText(productSelect)}, ${selectedText(validitySelect)}`;
    }
  }

  if (orderBuilder) {
    const groups = [
      ["[data-order-product]", productSelect],
      ["[data-order-provider]", providerSelect],
      ["[data-order-validity]", validitySelect],
      ["[data-order-token]", tokenSelect],
    ];
    for (const [selector, select] of groups) {
      const checked = orderBuilder.querySelector(`${selector}:checked`);
      if (checked) select.value = checked.value;
      orderBuilder.querySelectorAll(selector).forEach((radio) => {
        radio.addEventListener("change", () => {
          if (!radio.checked) return;
          select.value = radio.value;
          select.dispatchEvent(new Event("change", { bubbles: true }));
        });
      });
    }
    orderBuilder.querySelectorAll("[data-order-quantity-step]").forEach((button) => {
      button.addEventListener("click", () => {
        const next = quantity() + Number(button.dataset.orderQuantityStep || 0);
        quantityInput.value = String(Math.max(1, Math.min(50, next)));
        quantityInput.dispatchEvent(new Event("change", { bubbles: true }));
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

document.getElementById("year").textContent = new Date().getFullYear();
