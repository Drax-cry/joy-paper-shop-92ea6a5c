// Endereços por idioma. Usado pela aplicação e pelo gerador de SEO (sem dependências do browser).
export const LANGS = ["es", "pt", "en", "fr"] as const;
export type Lang = (typeof LANGS)[number];
export type Page = "home" | "products" | "category" | "product" | "about" | "contact" | "catalogs" | "distributors" | "city" | "notfound";

export const SITE: Record<Lang, string> = {
  es: "https://aleceuropa.es",
  pt: "https://aleceuropa.pt",
  en: "https://aleceuropa.com",
  fr: "https://aleceuropa.com/fr",
};

export const SLUGS: Record<Lang, { products: string; product: string; about: string; contact: string; catalogs: string; distributors: string; city: string }> = {
  es: { products: "productos", product: "producto", about: "quienes-somos", contact: "contacto", catalogs: "catalogos", distributors: "distribuidores", city: "proveedor" },
  pt: { products: "produtos", product: "produto", about: "quem-somos", contact: "contato", catalogs: "catalogos", distributors: "distribuidores", city: "fornecedor" },
  en: { products: "products", product: "product", about: "about-us", contact: "contact", catalogs: "catalogs", distributors: "distributors", city: "supplier" },
  fr: { products: "produits", product: "produit", about: "qui-sommes-nous", contact: "contact", catalogs: "catalogues", distributors: "distributeurs", city: "fournisseur" },
};

// Chave: identificador interno da categoria (não muda)
export const CATEGORY_SLUGS: Record<string, Record<Lang, string>> = {
  "mascaramento-automotivo": { es: "enmascarado-automocion", pt: "mascaramento-automotivo", en: "automotive-masking", fr: "masquage-carrosserie" },
  boinas: { es: "boinas-pulido", pt: "boinas", en: "polishing-pads", fr: "mousses-polissage" },
  diversos: { es: "accesorios", pt: "diversos", en: "accessories", fr: "accessoires" },
  "filtros-cabine": { es: "filtros-cabina", pt: "filtros-cabine", en: "booth-filters", fr: "filtres-cabine" },
  "plastico-filme-capas": { es: "film-y-fundas", pt: "plastico-filme-capas", en: "masking-film-covers", fr: "film-et-housses" },
};

export const categoryId = (lang: Lang, slug: string): string | undefined =>
  Object.keys(CATEGORY_SLUGS).find((id) => CATEGORY_SLUGS[id][lang] === slug || id === slug);

/** Caminho dentro do idioma, sem prefixo. `param` é o id interno da categoria ou do produto. */
export const pathFor = (lang: Lang, page: Page, param = ""): string => {
  const s = SLUGS[lang];
  switch (page) {
    case "category":
      return `/${s.products}/${CATEGORY_SLUGS[param]?.[lang] ?? param}`;
    case "product":
      return `/${s.product}/${param}`;
    case "city":
      return `/${s.city}/${param}`;
    case "home":
    case "notfound":
      return "/";
    default:
      return `/${s[page]}`;
  }
};

export const urlFor = (lang: Lang, page: Page, param = ""): string => {
  const path = pathFor(lang, page, param);
  return path === "/" ? `${SITE[lang]}/` : SITE[lang] + path;
};

const productionHost = (host: string) => /^(www\.)?aleceuropa\.(es|pt|com)$/i.test(host);

/** Idioma e prefixo a partir do endereço atual. */
export const locate = (host: string, pathname: string): { lang: Lang; prefix: string; production: boolean } => {
  const first = pathname.split("/")[1];
  if (productionHost(host)) {
    if (/\.pt$/i.test(host)) return { lang: "pt", prefix: "", production: true };
    if (/\.es$/i.test(host)) return { lang: "es", prefix: "", production: true };
    return first === "fr" ? { lang: "fr", prefix: "/fr", production: true } : { lang: "en", prefix: "", production: true };
  }
  // Pré-visualização e outros domínios: espanhol na raiz, os restantes por prefixo
  const lang = (["pt", "en", "fr"] as const).find((l) => l === first);
  return lang ? { lang, prefix: `/${lang}`, production: false } : { lang: "es", prefix: "", production: false };
};
