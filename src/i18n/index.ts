import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { locate } from "../seo/routes";

import pt from "./locales/pt.json";
import en from "./locales/en.json";
import es from "./locales/es.json";
import fr from "./locales/fr.json";

// O idioma vem do endereço: cada URL tem um só idioma
export const current = locate(window.location.hostname.toLowerCase(), window.location.pathname);

i18n.use(initReactI18next).init({
  resources: {
    pt: { translation: pt },
    en: { translation: en },
    es: { translation: es },
    fr: { translation: fr },
  },
  lng: current.lang,
  fallbackLng: "es",
  interpolation: { escapeValue: false },
});

export default i18n;
