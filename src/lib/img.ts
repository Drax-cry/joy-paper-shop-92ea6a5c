// Versões leves (WebP) das fotografias pesadas. Os originais ficam em public/images.
const LIGHT = new Set([
  "/images/about-alec-europa.png",
  "/images/banners/contato.jpg",
  "/images/banners/diversos.jpg",
  "/images/diversos/pano-pega-po.png",
  "/images/filtros-cabine/filtro-chao.png",
  "/images/filtros-cabine/filtro-plissado-com-manta.png",
  "/images/filtros-cabine/filtro-plissado-sem-manta.png",
  "/images/mascaramento/fita-100graus-2.png",
  "/images/mascaramento/fitas-grupo.png",
  "/images/mascaramento/papel-rolos.png",
  "/images/plastico-filme/masking-film-4x150.png",
  "/images/plastico-filme/masking-film-plastico.png",
  "/images/plastico-filme/plastico-volantes.png",
]);

export const light = (src: string) => (LIGHT.has(src) ? src.replace(/\.\w+$/, ".webp") : src);
