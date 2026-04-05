export interface ProductVariant {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  images?: string[];
  category: string;
  specifications?: string[];
  variants?: ProductVariant[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  banner: string;
  icon: string;
}

export const categories: Category[] = [
  {
    id: "1",
    name: "Mascaramento Automotivo",
    slug: "mascaramento-automotivo",
    description: "Fitas, papéis e acessórios para mascaramento profissional",
    image: "/images/banners/mascaramento-automotivo.jpg",
    banner: "/images/banners/mascaramento-automotivo.jpg",
    icon: "Tape",
  },
  {
    id: "3",
    name: "Boinas",
    slug: "boinas",
    description: "Boinas para polimento e acabamento automotivo",
    image: "/images/boinas/categoria-boinas.jpg",
    banner: "/images/banners/boinas.jpg",
    icon: "Circle",
  },
  {
    id: "5",
    name: "Diversos",
    slug: "diversos",
    description: "Produtos complementares para pintura automotiva",
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=400&h=300&fit=crop",
    banner: "/images/banners/diversos.jpg",
    icon: "Package",
  },
  {
    id: "6",
    name: "Filtros para Cabine de Pintura",
    slug: "filtros-cabine",
    description: "Filtros de alta eficiência para cabines de pintura",
    image: "/images/filtros-cabine/filtro-cabine.jpg",
    banner: "/images/banners/filtros-cabine.jpg",
    icon: "Filter",
  },
  {
    id: "7",
    name: "Plástico Filme e Capas",
    slug: "plastico-filme-capas",
    description: "Proteção completa para mascaramento de veículos",
    image: "/images/banners/plastico-filme-capas.jpg",
    banner: "/images/banners/plastico-filme-capas.jpg",
    icon: "Layers",
  },
  {
    id: "8",
    name: "Polidores",
    slug: "polidores",
    description: "Compostos e polidores para acabamento perfeito",
    image: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=400&h=300&fit=crop",
    banner: "/images/banners/polidores-new.jpg",
    icon: "Sparkles",
  },
];

export const products: Product[] = [
  // Mascaramento Automotivo
  {
    id: "m1",
    name: "Papel de Mascaramento ALEC Europa",
    description: "Produzido com Celulose pura com 40g m², o Papel para Mascaramento ALEC é referência no mercado de repintura. Resistente a solventes, tintas e vernizes e com grande resistência mecânica (não arrebenta) e não desprende pó, é o papel com a melhor qualidade no mercado Europeu.",
    image: "/images/mascaramento/fita-marrom.jpg",
    category: "mascaramento-automotivo",
    specifications: ["Material: Papel Kraft 40g m²", "Alta resistência mecânica (não arrebenta)", "Uso: Isolamento, para pinturas de carros, imobiliária, naval e industrial"],
    variants: [
      { label: "18mm x 45m", value: "18x45" },
      { label: "24mm x 45m", value: "24x45" },
      { label: "36mm x 45m", value: "36x45" },
      { label: "48mm x 45m", value: "48x45" },
      { label: "Outras medidas", value: "outras" },
    ],
  },
  {
    id: "m2",
    name: "Fita Amarela 80 Graus ALEC Europa",
    description: "Fita adesiva automotiva profissional com papel crepe e adesivo de borracha natural, projetada para qualquer tipo de pintura e aplicações com ciclos de secagem em alta temperatura de até 80°C (60 min.). Nossa Fita Adesiva da ALEC possui alta adaptabilidade a superfícies irregulares e garante bordas limpas. Apresenta excelente sobreposição com papel e filme de mascaramento, com boa aderência. Remoção fácil e limpa, sem deixar resíduos de adesivo na superfície de aplicação.",
    image: "/images/mascaramento/fita-amarela-clara.jpg",
    category: "mascaramento-automotivo",
    specifications: ["Resistência: 80°C", "Cor: Amarela", "Marca: ALEC Europa"],
    variants: [
      { label: "18mm x 45m", value: "18x45" },
      { label: "24mm x 45m", value: "24x45" },
      { label: "36mm x 45m", value: "36x45" },
      { label: "48mm x 45m", value: "48x45" },
      { label: "Outras medidas", value: "outras" },
    ],
  },
  {
    id: "m3",
    name: "Fita Premium 100 Graus ALEC Europa",
    description: "Fita para Mascarar de alta temperatura produzida em papel semi-crepe e adesivo de borracha natural. É adequada para pintura em spray com ciclos de secagem a altas temperaturas de até 110°C, permitindo sobreposição da fita com papel e filme de mascarar com excelente poder de fixação e adaptando-se à maioria das superfícies. O suporte colorido especial melhora a visibilidade durante o processo de pintura e mascara, facilitando a remoção limpa em até 3 dias.",
    image: "/images/mascaramento/fita-amarela.jpg",
    category: "mascaramento-automotivo",
    specifications: ["Resistência: 110°C", "Cor: Amarela", "Marca: ALEC Europa"],
    variants: [
      { label: "18mm x 45m", value: "18x45" },
      { label: "24mm x 45m", value: "24x45" },
      { label: "36mm x 45m", value: "36x45" },
      { label: "48mm x 45m", value: "48x45" },
      { label: "Outras medidas", value: "outras" },
    ],
  },
  {
    id: "m4",
    name: "Fita Castanha ALEC Europa",
    description: "Fita adesiva automotiva profissional com papel crepe e adesivo de borracha natural, projetada para qualquer tipo de pintura e aplicações com ciclos de secagem em alta temperatura de até 80°C (60 min.). Nossa Fita Adesiva da ALEC possui alta adaptabilidade a superfícies irregulares e garante bordas limpas. Apresenta excelente sobreposição com papel e filme de mascaramento, com boa aderência. Remoção fácil e limpa, sem deixar resíduos de adesivo na superfície de aplicação.",
    image: "/images/mascaramento/fita-castanha.jpg",
    category: "mascaramento-automotivo",
    specifications: ["Cor: Castanha", "Alta aderência", "Marca: ALEC Europa"],
    variants: [
      { label: "18mm x 45m", value: "18x45" },
      { label: "24mm x 45m", value: "24x45" },
      { label: "36mm x 45m", value: "36x45" },
      { label: "48mm x 45m", value: "48x45" },
      { label: "Outras medidas", value: "outras" },
    ],
  },
  
  
  // Boinas
  {
    id: "b1",
    name: "Boina de Espuma Verde ALEC",
    description: "Boina de espuma verde para polimento intermediário. Marca ALEC.",
    image: "/images/boinas/esponja-azul-goiaba.jpg",
    category: "boinas",
    specifications: ["Diâmetro: 6 polegadas", "Material: Espuma", "Uso: Refino"],
  },
  {
    id: "b2",
    name: "Suporte de Interface Cinza",
    description: "Suporte de interface com furos para ventilação durante o polimento.",
    image: "/images/boinas/esponja-cinza-furos.jpg",
    category: "boinas",
    specifications: ["Diâmetro: 6 polegadas", "Material: Espuma rígida", "Uso: Interface"],
  },
  {
    id: "b3",
    name: "Boina de Lã Natural ALEC",
    description: "Boina de lã natural para polimento agressivo e corte. Marca ALEC.",
    image: "/images/boinas/esponja-delicada.jpg",
    category: "boinas",
    specifications: ["Diâmetro: 6 polegadas", "Material: Lã natural", "Uso: Corte"],
  },
  {
    id: "b4",
    name: "Boina de Espuma Laranja ALEC",
    description: "Boina de espuma laranja para polimento de corte médio. Marca ALEC.",
    image: "/images/boinas/esponja-laranja.jpg",
    category: "boinas",
    specifications: ["Diâmetro: 6 polegadas", "Material: Espuma", "Uso: Corte médio"],
  },
  {
    id: "b5",
    name: "Boina de Espuma Multicolor ALEC",
    description: "Boina de espuma dupla camada preta e vermelha para polimento agressivo. Marca ALEC.",
    image: "/images/boinas/esponja-multicolor.jpg",
    category: "boinas",
    specifications: ["Diâmetro: 6 polegadas", "Material: Espuma dupla", "Uso: Corte"],
  },
  {
    id: "b6",
    name: "Suporte Manual Super Black",
    description: "Suporte manual preto para lixamento e polimento à mão.",
    image: "/images/boinas/esponja-preta.jpg",
    category: "boinas",
    specifications: ["Diâmetro: 6 polegadas", "Material: Espuma rígida", "Uso: Manual"],
  },
  {
    id: "b7",
    name: "Mini Boina Laranja ALEC",
    description: "Mini boina de espuma laranja para polimento em áreas menores. Marca ALEC.",
    image: "/images/boinas/esponjinha-laranja.jpg",
    category: "boinas",
    specifications: ["Diâmetro: 3 polegadas", "Material: Espuma", "Uso: Refino"],
  },
  {
    id: "b8",
    name: "Mini Boina Verde ALEC",
    description: "Mini boina de espuma verde para polimento em áreas menores. Marca ALEC.",
    image: "/images/boinas/mini-esponja-azul.jpg",
    category: "boinas",
    specifications: ["Diâmetro: 3 polegadas", "Material: Espuma", "Uso: Refino"],
  },
  {
    id: "b9",
    name: "Mini Boina Vermelha e Preta ALEC",
    description: "Mini boina de espuma vermelha e preta para corte em áreas menores. Marca ALEC.",
    image: "/images/boinas/mini-esponja-vermelha.jpg",
    category: "boinas",
    specifications: ["Diâmetro: 3 polegadas", "Material: Espuma", "Uso: Corte"],
  },
  {
    id: "b10",
    name: "Mini Boina de Lã Cinza ALEC",
    description: "Mini boina de lã cinza para polimento delicado em áreas menores. Marca ALEC.",
    image: "/images/boinas/paradinha-cinza.jpg",
    category: "boinas",
    specifications: ["Diâmetro: 3 polegadas", "Material: Lã", "Uso: Lustro"],
  },
  
  
  // Diversos
  {
    id: "d1",
    name: "Kit de Reparo ALEC Paper",
    description: "Kit de reparo para fibra, plástico, metais e madeira. Marca ALEC Paper.",
    image: "/images/diversos/kit-reparo.jpg",
    category: "diversos",
    specifications: ["Material: Fibra/Plástico/Metais/Madeira", "Marca: ALEC Paper", "Uso: Reparo multimaterial"],
  },
  {
    id: "d2",
    name: "Adaptador de Rosca",
    description: "Adaptador de rosca em aço inox para politriz e lixadeira.",
    image: "/images/diversos/adaptador-rosca.jpg",
    category: "diversos",
    specifications: ["Material: Aço inox", "Tipo: Adaptador", "Uso: Politriz/Lixadeira"],
  },
  {
    id: "d3",
    name: "Taco de Lixamento Amarelo",
    description: "Taco manual ergonômico para lixamento de superfícies planas.",
    image: "/images/diversos/taco-lixamento.jpg",
    category: "diversos",
    specifications: ["Material: Borracha/PVC", "Fixação: Velcro", "Uso: Lixamento manual"],
  },
  {
    id: "d4",
    name: "Suporte de Disco Manual Amarelo",
    description: "Suporte manual redondo com pega ergonômica para discos de polimento.",
    image: "/images/diversos/suporte-disco.jpg",
    category: "diversos",
    specifications: ["Formato: Redondo", "Material: PVC", "Fixação: Velcro"],
  },
  {
    id: "d5",
    name: "Taco de Lixamento Preto",
    description: "Taco de borracha preto para lixamento em superfícies curvas.",
    image: "/images/diversos/taco-borracha.jpg",
    category: "diversos",
    specifications: ["Material: Borracha", "Formato: Ergonômico", "Uso: Superfícies curvas"],
  },
  {
    id: "d6",
    name: "Disco de Borracha para Remoção",
    description: "Disco de borracha dentado para remoção de adesivos e decalques.",
    image: "/images/diversos/disco-borracha-1.jpg",
    category: "diversos",
    specifications: ["Diâmetro: 4 polegadas", "Material: Borracha", "Fixação: Rosca"],
  },
  {
    id: "d7",
    name: "Disco de Borracha para Remoção - Ângulo 2",
    description: "Disco de borracha dentado para remoção de adesivos, vista alternativa.",
    image: "/images/diversos/disco-borracha-2.jpg",
    category: "diversos",
    specifications: ["Diâmetro: 4 polegadas", "Material: Borracha", "Fixação: Rosca"],
  },
  {
    id: "d8",
    name: "Taco de Lixamento Vermelho com Presilha",
    description: "Taco de lixamento vermelho com presilhas metálicas para fixação de lixa. Ergonômico e resistente.",
    image: "/images/diversos/taco-vermelho.jpg",
    category: "diversos",
    specifications: ["Material: PVC/Metal", "Fixação: Presilha metálica", "Uso: Lixamento manual"],
  },
  {
    id: "d9",
    name: "Pano Pega Pó ALEC Paper",
    description: "Pano pega pó profissional para limpeza de superfícies antes da pintura. Remove partículas e impurezas para um acabamento perfeito.",
    image: "/images/diversos/pano-pega-po.png",
    category: "diversos",
    specifications: ["Marca: ALEC Paper", "Uso: Limpeza pré-pintura", "Remove partículas e poeira"],
  },
  
  // Filtros para Cabine
  {
    id: "f1",
    name: "Filtro de Chão para Cabine de Pintura",
    description: "Filtro tipo manta, com meio filtrante em fibras de vidro de densidade progressiva, não propaga fogo, para retenção de névoa de tinta, modelo FV-500.",
    image: "/images/filtros-cabine/filtro-cabine.jpg",
    category: "filtros-cabine",
    specifications: ["Vazão: 7.200m³/h/m²", "Eficiência de retenção de Over Spray: 94,0%", "Perda de Pressão Inicial: 1,5 mmCA", "Perda de Pressão Final de Pó: 25mmCA", "Perda de Pressão Final de Tinta: 25mmCA", "Poder de Acumulação de Pó: 1.491,84g/m²", "Poder de Acumulação de Tinta: 3.413,5g/m²"],
    variants: [
      { label: "1 metro", value: "1m" },
      { label: "90cm", value: "90cm" },
      { label: "80cm", value: "80cm" },
      { label: "75cm", value: "75cm" },
      { label: "70cm", value: "70cm" },
      { label: "66cm", value: "66cm" },
    ],
  },
  {
    id: "f6",
    name: "Filtro de Teto para Cabine de Pintura",
    description: "Elemento filtrante para ser o último na sequência de filtragem no Insuflamento da cabine de pintura, quando é necessário um alto grau de retenção de poeiras. Desenvolvido com Fibras sintéticas longas e com Densidade Progressiva. Toda sua camada é impregnada com adesivo liquido não secativo, possibilitando maior eficiência na retenção de micropartículas. Fazendo uma distribuição homogênea do ar dentro da Cabine.",
    image: "/images/filtros-cabine/filtro-teto.jpg",
    category: "filtros-cabine",
    specifications: ["Classe de Filtragem: M5", "Velocidade Nominal: 0,25m/s", "Fluxo Nominal: 900m³/h", "Resistência Inicial: 25Pa", "Resistência Final: 450Pa"],
  },
  {
    id: "f7",
    name: "Filtro Plissado Sem Manta",
    description: "Filtro plissado de alta eficiência sem manta para cabine de pintura. Excelente capacidade de retenção de partículas.",
    image: "/images/filtros-cabine/filtro-plissado-sem-manta.png",
    category: "filtros-cabine",
    specifications: ["Tipo: Plissado", "Sem manta", "Alta eficiência de filtragem"],
  },
  {
    id: "f8",
    name: "Filtro Plissado Com Manta",
    description: "Filtro plissado de alta eficiência com manta para cabine de pintura. Dupla camada para máxima retenção de partículas.",
    image: "/images/filtros-cabine/filtro-plissado-com-manta.png",
    category: "filtros-cabine",
    specifications: ["Tipo: Plissado", "Com manta", "Dupla camada de filtragem"],
  },

  // Plástico Filme e Capas
  {
    id: "p1",
    name: "Filme Eletrostático ALEC 4m x 300m",
    description: "Com propriedades eletrostáticas, o Filme Plástico ALEC Europa é fácil de manusear e usar. Uma proteção rápida e fácil para proteção na hora da pintura ou nas áreas externas para não contaminar o veículo com poeira úmida ou seca. Nosso filme tem o tratamento corona que aumenta absorção da tinta ou verniz, não deixando passar para peça e não deixa escorrer. Produzido com Polietileno de alta densidade 9 mic m² transparente, o Filme ALEC tem alta resistência a tensões mecânicas e a altas temperaturas do interior da cabine de pintura.",
    image: "/images/plastico-filme/masking-film-4x300.jpg",
    images: ["/images/plastico-filme/masking-film-4x300.jpg", "/images/plastico-filme/masking-film-plastico.png"],
    category: "plastico-filme-capas",
    specifications: ["Largura: 4m", "Comprimento: 300m", "Marca: ALEC Europa"],
  },
  {
    id: "p2",
    name: "Filme Eletrostático ALEC 4m x 150m",
    description: "Com propriedades eletrostáticas, o Filme Plástico ALEC Europa é fácil de manusear e usar. Uma proteção rápida e fácil para proteção na hora da pintura ou nas áreas externas para não contaminar o veículo com poeira úmida ou seca. Nosso filme tem o tratamento corona que aumenta absorção da tinta ou verniz, não deixando passar para peça e não deixa escorrer. Produzido com Polietileno de alta densidade 9 mic m² transparente, o Filme ALEC tem alta resistência a tensões mecânicas e a altas temperaturas do interior da cabine de pintura.",
    image: "/images/plastico-filme/masking-film-4x150.png",
    images: ["/images/plastico-filme/masking-film-4x150.png", "/images/plastico-filme/masking-film-plastico.png"],
    category: "plastico-filme-capas",
    specifications: ["Largura: 4m", "Comprimento: 150m", "Marca: ALEC Europa"],
  },
  {
    id: "p3",
    name: "Rolo de Capa para Banco",
    description: "Proteção para bancos de veículos durante serviços de pintura e manutenção.",
    image: "/images/plastico-filme/capa-banco.jpg",
    category: "plastico-filme-capas",
    specifications: ["Material: Plástico", "Tipo: Descartável", "Uso: Proteção de bancos"],
  },
  {
    id: "p4",
    name: "Plástico para Volantes",
    description: "Filme plástico stretch com aplicador manual para proteção de volantes durante serviços de pintura e manutenção automotiva.",
    image: "/images/plastico-filme/plastico-volantes.png",
    category: "plastico-filme-capas",
    specifications: ["Material: Plástico stretch", "Aplicador manual incluso", "Uso: Proteção de volantes"],
  },
  
  // Polidores
  {
    id: "po1",
    name: "Polidor de Corte",
    description: "Composto polidor para remoção de riscos profundos.",
    image: "/images/polidores/betume-poliester.jpg",
    category: "polidores",
    specifications: ["Volume: 500ml", "Abrasividade: Alta", "Uso: Profissional"],
  },
  {
    id: "po2",
    name: "Polidor de Refino",
    description: "Composto polidor para acabamento intermediário.",
    image: "/images/polidores/betume-poliester.jpg",
    category: "polidores",
    specifications: ["Volume: 500ml", "Abrasividade: Média", "Uso: Profissional"],
  },
  {
    id: "po3",
    name: "Lustrador Final",
    description: "Composto para brilho final e proteção.",
    image: "/images/polidores/betume-poliester.jpg",
    category: "polidores",
    specifications: ["Volume: 500ml", "Abrasividade: Baixa", "Uso: Acabamento"],
  },
];

export const getProductsByCategory = (categorySlug: string): Product[] => {
  return products.filter((product) => product.category === categorySlug);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find((product) => product.id === id);
};

export const getCategoryBySlug = (slug: string): Category | undefined => {
  return categories.find((category) => category.slug === slug);
};

export const companyInfo = {
  name: "AlecEuropa",
  slogan: "Excelência em Mascaramento e Pintura Automotiva",
  description: "Há mais de 25 anos fornecendo os melhores produtos de mascaramento para profissionais de pintura de automoveis.",
  phone: "+351 912 593 087",
  whatsapp: "351912593087",
  email: "geral@aleceuropa.pt",
  address: {
    street: "Travessa de São José, Número 11",
    neighborhood: "Zona Industrial de Oleiros",
    city: "Oleiros Vvd",
    state: "",
    zip: "4730-325",
  },
  socialMedia: {
    instagram: "https://instagram.com/aleceuropa",
    facebook: "https://facebook.com/aleceuropa",
    youtube: "https://youtube.com/aleceuropa",
  },
  workingHours: {
    weekdays: "08:00 - 18:00",
    saturday: "08:00 - 12:00",
    sunday: "Fechado",
  },
};