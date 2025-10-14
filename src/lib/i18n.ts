// src/lib/i18n.ts
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  de: { translation: { hello: "Hallo", password: "Passwort", login: "Login" } },
  en: { translation: { hello: "Hello", password: "Password", login: "Login" } }
};

if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources,
      fallbackLng: "de",
      detection: { order: ["querystring", "localStorage", "navigator"], caches: ["localStorage"] },
      interpolation: { escapeValue: false }
    });
}
export default i18n;
