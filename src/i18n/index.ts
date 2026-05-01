import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import pt from "./locales/pt.json";
import en from "./locales/en.json";
import es from "./locales/es.json";
import fr from "./locales/fr.json";

const getLanguageFromHost = (): string | undefined => {
  if (typeof window === "undefined") return undefined;
  const host = window.location.hostname.toLowerCase();
  // Ignore preview/lovable domains
  if (host.endsWith(".lovable.app") || host.endsWith(".lovable.dev") || host === "localhost") {
    return undefined;
  }
  if (host.endsWith(".com") || host.endsWith(".com.br")) return "en";
  if (host.endsWith(".pt")) return "pt";
  if (host.endsWith(".es")) return "es";
  if (host.endsWith(".fr")) return "fr";
  return undefined;
};

const domainLang = getLanguageFromHost();
if (domainLang && typeof window !== "undefined") {
  // Override any previously stored language so the TLD takes precedence on first load
  try {
    const stored = localStorage.getItem("i18nextLng");
    if (!stored || stored !== domainLang) {
      localStorage.setItem("i18nextLng", domainLang);
    }
  } catch {}
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      pt: { translation: pt },
      en: { translation: en },
      es: { translation: es },
      fr: { translation: fr },
    },
    lng: domainLang,
    fallbackLng: "pt",
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
