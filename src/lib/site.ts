import { useTranslation } from "react-i18next";
import texts from "@/i18n/site.json";
import seo from "@/i18n/seo.json";
import { current } from "@/i18n";
import { companyInfo } from "@/data/products";
import { categoryDescKey, categoryNameKey } from "@/lib/categoryI18n";
import { Lang, Page, pathFor, SITE } from "@/seo/routes";

export const useSite = () => {
  const { t } = useTranslation();
  const lang = current.lang;
  return {
    t,
    lang,
    s: texts[lang],
    seo: seo[lang],
    to: (page: Page, param = "") => pathFor(lang, page, param),
    categoryName: (slug: string) => t(categoryNameKey(slug)),
    categoryText: (slug: string) => t(categoryDescKey(slug)),
  };
};

/** Endereço da mesma página noutro idioma (outro domínio em produção). */
export const languageUrl = (lang: Lang, page: Page, param = "") => {
  const path = pathFor(lang, page, param);
  if (current.production) return SITE[lang] + path;
  return (lang === "es" ? "" : `/${lang}`) + path;
};

export const mailto = (subject: string, body = "") =>
  `mailto:${companyInfo.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export const whatsapp = (message: string) => `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(message)}`;
