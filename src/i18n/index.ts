import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import pt from "./locales/pt.json";
import en from "./locales/en.json";
import es from "./locales/es.json";
import fr from "./locales/fr.json";

export const MANUAL_LANG_KEY = "alec_lang_manual";

// Location-based language: Portugal -> pt, Spain -> es, everywhere else -> es (priority)
const getLanguageFromLocation = (): string => {
  if (typeof window === "undefined") return "es";

  // 1) Domain still wins when present (alecpaper.pt / .es / .com)
  const host = window.location.hostname.toLowerCase();
  const isPreview =
    host.endsWith(".lovable.app") || host.endsWith(".lovable.dev") || host === "localhost";
  if (!isPreview) {
    if (host.endsWith(".pt")) return "pt";
    if (host.endsWith(".es")) return "es";
    if (host.endsWith(".com") || host.endsWith(".com.br")) return "en";
    // Any other domain defaults to Spanish (priority language)
    return "es";
  }

  // 2) Timezone (best proxy for the visitor's country)
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (["Europe/Lisbon", "Atlantic/Madeira", "Atlantic/Azores"].includes(tz)) return "pt";
    if (["Europe/Madrid", "Africa/Ceuta", "Atlantic/Canary"].includes(tz)) return "es";
  } catch {}

  // 3) Browser locale as fallback signal
  const locale = (navigator.language || "").toLowerCase();
  if (locale === "pt-pt" || locale.startsWith("pt-pt")) return "pt";
  if (locale.startsWith("es")) return "es";

  // Spanish is now the site priority / default language
  return "es";
};

const manualLang =
  typeof window !== "undefined" ? localStorage.getItem(MANUAL_LANG_KEY) || undefined : undefined;

const initialLang = manualLang || getLanguageFromLocation();

if (typeof window !== "undefined") {
  try {
    localStorage.setItem("i18nextLng", initialLang);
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
    lng: initialLang,
    fallbackLng: "en",

    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
