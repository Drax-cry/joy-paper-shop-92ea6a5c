export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  specifications?: string[];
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
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    banner: "/images/banners/mascaramento-automotivo.jpg",
    icon: "Tape",
  },
  {
    id: "2",
    name: "Abrasivos",
    slug: "abrasivos",
    description: "Lixas, discos e materiais abrasivos de alta qualidade",
    image: "https://images.unsplash.com/photo-1504222490345-c075b6008014?w=400&h=300&fit=crop",
    banner: "/images/banners/abrasivos.jpg",
    icon: "CircleDot",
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
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca3f0c?w=400&h=300&fit=crop",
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
    name: "Fita Crepe Premium 18mm",
    description: "Fita crepe de alta aderência para mascaramento automotivo. Resistente a altas temperaturas.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    category: "mascaramento-automotivo",
    specifications: ["Largura: 18mm", "Comprimento: 50m", "Resistência: 80°C"],
  },
  {
    id: "m2",
    name: "Fita Crepe Premium 24mm",
    description: "Fita crepe de alta aderência para mascaramento automotivo. Resistente a altas temperaturas.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    category: "mascaramento-automotivo",
    specifications: ["Largura: 24mm", "Comprimento: 50m", "Resistência: 80°C"],
  },
  {
    id: "m3",
    name: "Fita Crepe Premium 48mm",
    description: "Fita crepe de alta aderência para mascaramento automotivo. Resistente a altas temperaturas.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    category: "mascaramento-automotivo",
    specifications: ["Largura: 48mm", "Comprimento: 50m", "Resistência: 80°C"],
  },
  {
    id: "m4",
    name: "Papel de Mascaramento 45cm",
    description: "Papel kraft para mascaramento automotivo de alta gramatura.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    category: "mascaramento-automotivo",
    specifications: ["Largura: 45cm", "Comprimento: 200m", "Gramatura: 40g/m²"],
  },
  {
    id: "m5",
    name: "Papel de Mascaramento 60cm",
    description: "Papel kraft para mascaramento automotivo de alta gramatura.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    category: "mascaramento-automotivo",
    specifications: ["Largura: 60cm", "Comprimento: 200m", "Gramatura: 40g/m²"],
  },
  {
    id: "m6",
    name: "Fita Verde Alta Temperatura",
    description: "Fita especial para alta temperatura em cabine de pintura.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    category: "mascaramento-automotivo",
    specifications: ["Largura: 18mm", "Comprimento: 55m", "Resistência: 120°C"],
  },
  
  // Abrasivos
  {
    id: "a1",
    name: "Lixa a Seco P320",
    description: "Lixa de alta performance para lixamento a seco.",
    image: "https://images.unsplash.com/photo-1504222490345-c075b6008014?w=400&h=300&fit=crop",
    category: "abrasivos",
    specifications: ["Granulação: P320", "Dimensões: 225x75mm", "Tipo: A seco"],
  },
  {
    id: "a2",
    name: "Lixa a Seco P400",
    description: "Lixa de alta performance para lixamento a seco.",
    image: "https://images.unsplash.com/photo-1504222490345-c075b6008014?w=400&h=300&fit=crop",
    category: "abrasivos",
    specifications: ["Granulação: P400", "Dimensões: 225x75mm", "Tipo: A seco"],
  },
  {
    id: "a3",
    name: "Lixa D'água P600",
    description: "Lixa para lixamento à água com acabamento fino.",
    image: "https://images.unsplash.com/photo-1504222490345-c075b6008014?w=400&h=300&fit=crop",
    category: "abrasivos",
    specifications: ["Granulação: P600", "Dimensões: 230x280mm", "Tipo: À água"],
  },
  {
    id: "a4",
    name: "Disco Abrasivo P80",
    description: "Disco abrasivo para lixadeira orbital.",
    image: "https://images.unsplash.com/photo-1504222490345-c075b6008014?w=400&h=300&fit=crop",
    category: "abrasivos",
    specifications: ["Granulação: P80", "Diâmetro: 150mm", "Fixação: Velcro"],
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
  
  // Filtros para Cabine
  {
    id: "f1",
    name: "Filtro para Cabine de Pintura - 1 metro",
    description: "Filtro de fibra de vidro de alta eficiência para cabine de pintura. Disponível na medida de 1 metro de largura.",
    image: "/images/filtros-cabine/filtro-cabine.jpg",
    category: "filtros-cabine",
    specifications: ["Largura: 1 metro", "Material: Fibra de vidro", "Eficiência: Alta"],
  },
  {
    id: "f2",
    name: "Filtro para Cabine de Pintura - 80cm",
    description: "Filtro de fibra de vidro de alta eficiência para cabine de pintura. Disponível na medida de 80cm de largura.",
    image: "/images/filtros-cabine/filtro-cabine.jpg",
    category: "filtros-cabine",
    specifications: ["Largura: 80cm", "Material: Fibra de vidro", "Eficiência: Alta"],
  },
  {
    id: "f3",
    name: "Filtro para Cabine de Pintura - 75cm",
    description: "Filtro de fibra de vidro de alta eficiência para cabine de pintura. Disponível na medida de 75cm de largura.",
    image: "/images/filtros-cabine/filtro-cabine.jpg",
    category: "filtros-cabine",
    specifications: ["Largura: 75cm", "Material: Fibra de vidro", "Eficiência: Alta"],
  },
  {
    id: "f4",
    name: "Filtro para Cabine de Pintura - 70cm",
    description: "Filtro de fibra de vidro de alta eficiência para cabine de pintura. Disponível na medida de 70cm de largura.",
    image: "/images/filtros-cabine/filtro-cabine.jpg",
    category: "filtros-cabine",
    specifications: ["Largura: 70cm", "Material: Fibra de vidro", "Eficiência: Alta"],
  },
  {
    id: "f5",
    name: "Filtro para Cabine de Pintura - 66cm",
    description: "Filtro de fibra de vidro de alta eficiência para cabine de pintura. Disponível na medida de 66cm de largura.",
    image: "/images/filtros-cabine/filtro-cabine.jpg",
    category: "filtros-cabine",
    specifications: ["Largura: 66cm", "Material: Fibra de vidro", "Eficiência: Alta"],
  },
  {
    id: "f6",
    name: "Filtro de Teto para Cabine de Pintura",
    description: "Filtro de teto de alta eficiência para cabine de pintura. Filtragem superior para garantir acabamento perfeito.",
    image: "/images/filtros-cabine/filtro-cabine.jpg",
    category: "filtros-cabine",
    specifications: ["Dimensões: 2x20m", "Eficiência: 99%", "Classe: F5"],
  },

  // Plástico Filme e Capas
  {
    id: "p1",
    name: "Masking Film ALEC Europa 4m x 300m",
    description: "Filme plástico antiestático para mascaramento automotivo. Marca ALEC Europa.",
    image: "/images/plastico-filme/masking-film-4x300.jpg",
    category: "plastico-filme-capas",
    specifications: ["Largura: 4m", "Comprimento: 300m", "Marca: ALEC Europa"],
  },
  {
    id: "p2",
    name: "Capa para Carro Completo",
    description: "Capa de proteção completa para veículos.",
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca3f0c?w=400&h=300&fit=crop",
    category: "plastico-filme-capas",
    specifications: ["Tamanho: Universal", "Material: TNT", "Reutilizável: Sim"],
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
  description: "Há mais de 15 anos fornecendo os melhores produtos para profissionais de pintura automotiva.",
  phone: "(11) 99999-9999",
  whatsapp: "5511999999999",
  email: "contato@aleceuropa.com.br",
  address: {
    street: "Rua dos Pintores, 123",
    neighborhood: "Centro",
    city: "São Paulo",
    state: "SP",
    zip: "01234-567",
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