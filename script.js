const toggle = document.querySelector(".lang-toggle");

const translations = {
  es: {
    title: "Nos estamos actualizando.",
    portfolio: "Descargar portfolio",
  },
  en: {
    title: "Something new is coming.",
    portfolio: "Download portfolio",
  },
};

if (toggle) {
  const options = toggle.querySelectorAll(".lang-option");
  const setLang = (lang) => {
    toggle.dataset.lang = lang;
    toggle.classList.toggle("is-en", lang === "en");
    toggle.setAttribute(
      "aria-label",
      lang === "en" ? "Idioma inglés" : "Idioma español"
    );
    options.forEach((option) => {
      option.classList.toggle(
        "lang-option--active",
        option.dataset.lang === lang
      );
    });

    const langStrings = translations[lang];
    if (langStrings) {
      document.querySelectorAll("[data-i18n]").forEach((node) => {
        const key = node.getAttribute("data-i18n");
        if (langStrings[key]) {
          node.textContent = langStrings[key];
        }
      });
    }
  };

  setLang(toggle.dataset.lang || "es");

  toggle.addEventListener("click", () => {
    setLang(toggle.dataset.lang === "en" ? "es" : "en");
  });
}
