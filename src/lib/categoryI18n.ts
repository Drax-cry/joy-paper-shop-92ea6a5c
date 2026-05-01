// Maps a category slug to its i18n key fragment
const slugToKey: Record<string, string> = {
  "mascaramento-automotivo": "mascaramento",
  "boinas": "boinas",
  "diversos": "diversos",
  "filtros-cabine": "filtros",
  "plastico-filme-capas": "plastico",
  "abrasivos": "abrasivos",
  "coadores": "coadores",
  "polidores": "polidores",
};

export const categoryNameKey = (slug: string): string => {
  const k = slugToKey[slug] ?? slug;
  return `categories.${k}`;
};

export const categoryDescKey = (slug: string): string => {
  const k = slugToKey[slug] ?? slug;
  return `categoryDescriptions.${k}`;
};
