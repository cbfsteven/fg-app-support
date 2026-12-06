const siteConfig = {
  supportEmail: "hifengge@outlook.com"
};

const supportedLanguages = ["en", "zh", "fr", "ja"];

function preferredLanguage() {
  const saved = localStorage.getItem("fg-language");
  if (supportedLanguages.includes(saved)) return saved;

  const browserLanguage = (navigator.language || "en").toLowerCase();
  if (browserLanguage.startsWith("zh")) return "zh";
  if (browserLanguage.startsWith("fr")) return "fr";
  if (browserLanguage.startsWith("ja")) return "ja";
  return "en";
}

function setLanguage(language) {
  const pageLanguages = document.documentElement.dataset.pageLanguages?.split(" ") ?? supportedLanguages;
  const selected = pageLanguages.includes(language) ? language : "en";
  document.documentElement.lang = selected === "zh" ? "zh-Hans" : selected;
  if (pageLanguages.includes(language)) localStorage.setItem("fg-language", selected);

  document.querySelectorAll("[data-lang]").forEach((element) => {
    element.classList.toggle("is-active", element.dataset.lang === selected);
  });

  document.querySelectorAll("[data-language-button]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.languageButton === selected));
  });

  const title = document.querySelector(`[data-page-title][data-lang="${selected}"]`);
  if (title) document.title = title.textContent.trim();
}

function configureEmail() {
  document.querySelectorAll(".support-email").forEach((element) => {
    element.textContent = siteConfig.supportEmail;

    if (element.tagName === "A") {
      element.href = `mailto:${siteConfig.supportEmail}`;
    }
  });
}

document.querySelectorAll("[data-language-button]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.languageButton));
});

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

configureEmail();
setLanguage(preferredLanguage());
