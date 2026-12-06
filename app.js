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

const languageButton = document.querySelector(".language-toggle");
let language = "en";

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
});

document.getElementById("year").textContent = new Date().getFullYear();
