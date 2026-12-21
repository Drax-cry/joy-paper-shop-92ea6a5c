// Título, descrição e idiomas alternativos de cada página
import seo from "../i18n/seo.json";
import { citiesFor, getCity } from "../data/cities";
import { categories, products } from "../data/products";
import { localizeProduct } from "../lib/productI18n";
import { LANGS, Lang, Page, urlFor } from "./routes";

export interface Meta {
  title: string;
  description: string;
  canonical: string;
  alternates: { hreflang: string; href: string }[];
  noindex: boolean;
}

const HREFLANG: Record<Lang, string> = { es: "es-ES", pt: "pt-PT", en: "en", fr: "fr" };

const cut = (text: string, max = 158) =>
  text.length <= max ? text : `${text.slice(0, text.lastIndexOf(" ", max - 1))}…`;

export const getMeta = (lang: Lang, page: Page, param = ""): Meta => {
  const t = seo[lang];
  const brand = (title: string) => `${title} | Alec Europa`;
  const brandFirst = (title: string) => `Alec Europa: ${title}`;
  let title = brandFirst(t.home.title);
  let description = t.home.description;
  let missing = page === "notfound";

  if (page === "category") {
    const category = t.categories[param as keyof typeof t.categories];
    if (category) [title, description] = [brand(category.title), category.text];
    else missing = true;
  } else if (page === "product") {
    const source = products.find((p) => p.id === param);
    if (source) {
      const product = localizeProduct(source, lang);
      [title, description] = [brand(product.name), product.description];
    } else missing = true;
  } else if (page === "city") {
    const city = getCity(lang, param);
    if (city) [title, description] = [brand(city.title), city.description];
    else missing = true;
  } else if (page !== "home" && page !== "notfound") {
    title = (page === "about" ? brandFirst : brand)(t.titles[page]);
    description = page === "distributors" ? t.dist.intro : `${t.titles[page]}. ${t.home.description}`;
  }

  if (missing) title = brand(t.titles.notfound);

  return {
    title,
    description: cut(description),
    canonical: urlFor(lang, missing ? "home" : page, param),
    alternates: missing || page === "city"
      ? []
      : [
          ...LANGS.map((l) => ({ hreflang: HREFLANG[l], href: urlFor(l, page, param) })),
          { hreflang: "x-default", href: urlFor("es", page, param) },
        ],
    noindex: missing,
  };
};

/** Todas as páginas indexáveis (para sitemaps e HTML por página). */
export const allPages = (lang: Lang): { page: Page; param: string }[] => [
  ...(["home", "products", "distributors", "about", "contact", "catalogs"] as Page[]).map((page) => ({ page, param: "" })),
  ...categories.map((c) => ({ page: "category" as Page, param: c.slug })),
  ...products.map((p) => ({ page: "product" as Page, param: p.id })),
  ...citiesFor(lang).map((c) => ({ page: "city" as Page, param: c.slug })),
];
