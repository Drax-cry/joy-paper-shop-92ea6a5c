import type { Product } from "../data/products";
import en from "../i18n/catalog/en.json";
import es from "../i18n/catalog/es.json";
import fr from "../i18n/catalog/fr.json";

const translations: Record<string, Record<string, string>> = { en, es, fr };

// Preserve identifiers, media and variant values; translate display text only.
export const localizeProduct = (product: Product, language: string): Product => {
  const catalog = translations[language.split("-")[0]];
  if (!catalog) return product;
  const translate = (text: string) => catalog[text] ?? text;
  return {
    ...product,
    name: translate(product.name),
    description: translate(product.description),
    specifications: product.specifications?.map(translate),
    variants: product.variants?.map((variant) => ({
      ...variant,
      label: translate(variant.label),
    })),
  };
};