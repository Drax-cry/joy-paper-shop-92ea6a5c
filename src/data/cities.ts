// Páginas por zona. Cada uma existe só num idioma.
// Não acrescentar prazos, lojas, armazéns ou clientes que a empresa não tenha confirmado.
export interface City {
  slug: string;
  lang: "es" | "pt" | "en";
  name: string;
  title: string;
  description: string;
  intro: string;
  about: string[];
  areas: string[];
}

export const cities: City[] = [
  {
    slug: "malaga",
    lang: "es",
    name: "Málaga",
    title: "Proveedor de cinta y papel de enmascarar en Málaga",
    description: "Cinta, papel y film de enmascarar para tiendas de pintura y distribuidores de Málaga. Nuestra base está en Pizarra, en la propia provincia.",
    intro: "Somos de la provincia: Alec Europa tiene su base en Pizarra, en el Valle del Guadalhorce.",
    about: [
      "Suministramos material de enmascarado y repintado a mayoristas, distribuidores y tiendas de pintura de Málaga capital, la Costa del Sol, la Axarquía, Antequera y la Serranía de Ronda.",
      "Al estar en Pizarra, puede contactar directamente con el equipo que prepara su pedido y consultar qué referencias y medidas necesita para su mostrador.",
    ],
    areas: ["Málaga", "Marbella", "Fuengirola", "Estepona", "Vélez-Málaga", "Antequera", "Ronda", "Pizarra"],
  },
  {
    slug: "sevilla",
    lang: "es",
    name: "Sevilla",
    title: "Proveedor de cinta y papel de enmascarar para Sevilla",
    description: "Material de enmascarado y repintado para tiendas de pintura y distribuidores de Sevilla y su provincia. Pida su presupuesto de reventa.",
    intro: "Material de repintado para quien abastece a los talleres de Sevilla, desde el Aljarafe hasta la Campiña.",
    about: [
      "Si tiene una tienda de pintura o distribuye a talleres de carrocería en Sevilla, puede surtir cintas, papel kraft, film, filtros de cabina y boinas de pulido con un solo proveedor.",
      "Indíquenos las medidas de cinta y los anchos de papel y film que más vende, y prepararemos el presupuesto con esas referencias.",
    ],
    areas: ["Sevilla", "Dos Hermanas", "Alcalá de Guadaíra", "Utrera", "Écija", "Carmona", "Mairena del Aljarafe", "Osuna"],
  },
  {
    slug: "cadiz",
    lang: "es",
    name: "Cádiz",
    title: "Proveedor de cinta de carrocero y papel para Cádiz",
    description: "Cintas de enmascarar, papel kraft, film y filtros de cabina para tiendas y distribuidores de la provincia de Cádiz. Solo venta profesional.",
    intro: "Para tiendas y distribuidores de la Bahía de Cádiz, Jerez y el Campo de Gibraltar.",
    about: [
      "Trabajamos con la reventa: mayoristas, distribuidores y tiendas que abastecen a talleres de carrocería y pintura de la provincia de Cádiz.",
      "La gama incluye film electrostático de enmascarar y fundas de protección, además de las cintas y el papel kraft, para cubrir el vehículo completo antes de pintar.",
    ],
    areas: ["Cádiz", "Jerez de la Frontera", "Algeciras", "San Fernando", "El Puerto de Santa María", "Chiclana", "La Línea de la Concepción", "Sanlúcar de Barrameda"],
  },
  {
    slug: "cordoba",
    lang: "es",
    name: "Córdoba",
    title: "Proveedor de material de repintado para Córdoba",
    description: "Papel kraft, cinta de enmascarar, film y boinas para tiendas de pintura y distribuidores de Córdoba. Pida presupuesto de reventa.",
    intro: "Un solo proveedor para la estantería de repintado de su tienda en Córdoba.",
    about: [
      "Servimos a mayoristas, distribuidores y tiendas de Córdoba capital, la Subbética, la Campiña Sur y Los Pedroches.",
      "Puede reunir en un mismo pedido el enmascarado, los accesorios de la categoría y las boinas de espuma y lana para el acabado.",
    ],
    areas: ["Córdoba", "Lucena", "Puente Genil", "Montilla", "Priego de Córdoba", "Cabra", "Pozoblanco", "Palma del Río"],
  },
  {
    slug: "granada",
    lang: "es",
    name: "Granada",
    title: "Proveedor de cinta y papel de enmascarar para Granada",
    description: "Enmascarado y repintado para tiendas de pintura y distribuidores de Granada, del área metropolitana a la Costa Tropical.",
    intro: "Para la reventa de material de pintura en Granada, del área metropolitana a la Costa Tropical y el Altiplano.",
    about: [
      "Suministramos a tiendas de pintura y distribuidores que atienden talleres en Granada capital, la Vega, Motril, Guadix y Baza.",
      "Además del enmascarado, disponemos de filtros de suelo, de techo y plisados para cabinas de pintura, útiles para quien equipa talleres.",
    ],
    areas: ["Granada", "Motril", "Armilla", "Maracena", "Loja", "Guadix", "Baza", "Almuñécar"],
  },
  {
    slug: "almeria",
    lang: "es",
    name: "Almería",
    title: "Proveedor de film y cinta de enmascarar para Almería",
    description: "Film de enmascarar, cinta, papel y filtros de cabina para tiendas y distribuidores de la provincia de Almería. Venta profesional.",
    intro: "Enmascarado y repintado para tiendas y distribuidores del Poniente, la capital y el Levante almeriense.",
    about: [
      "Atendemos a la reventa de la provincia de Almería: mayoristas, distribuidores y tiendas de pintura que venden a talleres.",
      "Pida en el presupuesto el film en el ancho que más utilicen sus clientes, junto con la cinta y el papel a juego.",
    ],
    areas: ["Almería", "Roquetas de Mar", "El Ejido", "Níjar", "Vícar", "Adra", "Huércal-Overa", "Vera"],
  },
  {
    slug: "jaen",
    lang: "es",
    name: "Jaén",
    title: "Proveedor de cinta y papel de enmascarar para Jaén",
    description: "Cintas, papel kraft, film y filtros de cabina para tiendas de pintura y distribuidores de Jaén. Solicite presupuesto de reventa.",
    intro: "Material de enmascarado para tiendas y distribuidores de Jaén, Linares, Úbeda y toda la provincia.",
    about: [
      "Vendemos solo a la reventa: mayoristas, distribuidores y tiendas de Jaén que abastecen a talleres de chapa y pintura.",
      "Cuéntenos qué productos rotan más en su mostrador y le proponemos las medidas y referencias de la gama Alec Europa.",
    ],
    areas: ["Jaén", "Linares", "Úbeda", "Andújar", "Martos", "Alcalá la Real", "Bailén", "Baeza"],
  },
  {
    slug: "porto",
    lang: "pt",
    name: "Porto",
    title: "Fornecedor de fita e papel de mascarar para o Porto",
    description: "Fita, papel e filme de mascarar para lojas de tintas auto e distribuidores do Porto e Grande Porto. Peça o seu orçamento de revenda.",
    intro: "Material de repintura para lojas e distribuidores do Porto e do Grande Porto.",
    about: [
      "Fornecemos grossistas, distribuidores e lojas de tintas auto que abastecem oficinas no Porto, Gaia, Matosinhos, Maia, Gondomar e Valongo.",
      "Indique-nos as medidas de fita e as larguras de papel e filme que mais vende, e preparamos o orçamento com essas referências.",
    ],
    areas: ["Porto", "Vila Nova de Gaia", "Matosinhos", "Maia", "Gondomar", "Valongo", "Póvoa de Varzim", "Vila do Conde"],
  },
  {
    slug: "lisboa",
    lang: "pt",
    name: "Lisboa",
    title: "Fornecedor de fita e papel de mascarar para Lisboa",
    description: "Mascaramento, filtros de cabine e boinas de polimento para lojas de tintas auto e distribuidores da área de Lisboa.",
    intro: "Um só fornecedor para a prateleira de repintura das lojas da Grande Lisboa.",
    about: [
      "Trabalhamos apenas com a revenda: grossistas, distribuidores e lojas que servem oficinas em Lisboa, Sintra, Amadora, Loures, Oeiras e Cascais.",
      "Pode juntar no mesmo pedido fitas, papel kraft, filme, filtros para cabine e boinas de espuma e lã.",
    ],
    areas: ["Lisboa", "Sintra", "Amadora", "Loures", "Odivelas", "Oeiras", "Cascais", "Vila Franca de Xira"],
  },
  {
    slug: "gibraltar",
    lang: "en",
    name: "Gibraltar",
    title: "Masking tape and paper supplier for Gibraltar",
    description: "Masking tape, kraft paper, film and booth filters for paint stores and distributors in Gibraltar. Trade sales only. Request a quote.",
    intro: "Car refinishing supplies for trade buyers in Gibraltar, from our base in Andalusia, Spain.",
    about: [
      "We sell only to wholesalers, distributors and stores. If you supply body shops or painters in Gibraltar, you can source tapes, kraft paper, plastic film, booth filters and polishing pads from one supplier.",
      "Delivery arrangements, customs paperwork and timing are confirmed with each quote.",
    ],
    areas: ["Gibraltar"],
  },
];

export const citiesFor = (lang: string) => cities.filter((c) => c.lang === lang);
export const getCity = (lang: string, slug: string) => cities.find((c) => c.lang === lang && c.slug === slug);

export const cityLabels = {
  es: { zones: "Zonas donde suministramos", areas: "Localidades de la zona", areasText: "Si su tienda o red de distribución está en alguna de estas localidades, o cerca, pida presupuesto." },
  pt: { zones: "Zonas onde fornecemos", areas: "Localidades da zona", areasText: "Se a sua loja ou rede de distribuição fica numa destas localidades, ou perto, peça orçamento." },
  en: { zones: "Areas we supply", areas: "Area covered", areasText: "If your store or distribution business is here, request a quote." },
};
