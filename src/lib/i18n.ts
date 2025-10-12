import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Namespaces minimal halten (common)
await i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "de",
    supportedLngs: ["de", "en"],
    ns: ["common"],
    defaultNS: "common",
    detection: { order: ["querystring", "localStorage", "navigator"], caches: ["localStorage"] },
    load: "languageOnly",
    interpolation: { escapeValue: false },
    resources: {
      // Fallback-Inline-Resourcen (werden durch public/locales ersetzt, wenn verfügbar)
      de: { common: { appTitle: "Leadership Cards", home: "Start", login: "Anmelden" } },
      en: { common: { appTitle: "Leadership Cards", home: "Home", login: "Login" } },
    },
  });

export default i18n;
