import { PhoneColor, PhoneSpec, CompetitorDevice } from './types';

export const PHONE_NAME = "AÉRON X";
export const PHONE_TAGLINE = "A forma do amanhã, hoje.";
export const PHONE_SUBTITLE = "Fundido em titânio aeroespacial de grau 5, impulsionado pelo chip Neural G1 e equipado com o novo sensor óptico de refração infinita. O smartphone mais avançado já criado.";

export const PHONE_COLORS: PhoneColor[] = [
  {
    id: "black",
    name: "Titânio Obsidian",
    hex: "#121214",
    bgClass: "from-zinc-900 to-black",
    accentColor: "text-zinc-400",
    borderColor: "border-zinc-800",
    description: "Um preto absoluto e profundo, com acabamento acetinado que absorve e reflete luz de forma sutil."
  },
  {
    id: "titanium",
    name: "Titânio Natural",
    hex: "#8B8A85",
    bgClass: "from-stone-700 to-stone-500",
    accentColor: "text-stone-400",
    borderColor: "border-stone-600",
    description: "A cor autêntica do metal nobre, escovada microscopiacamente para uma pegada industrial refinada."
  },
  {
    id: "teal",
    name: "Aurora Boreal",
    hex: "#1B3B48",
    bgClass: "from-cyan-950 to-slate-900",
    accentColor: "text-cyan-400",
    borderColor: "border-cyan-900",
    description: "Um tom verde-esmeralda fechado que muda sutilmente de tonalidade dependendo do ângulo de incidência solar."
  },
  {
    id: "nebula",
    name: "Vinho Nebulosa",
    hex: "#44121E",
    bgClass: "from-rose-950 to-neutral-950",
    accentColor: "text-rose-400",
    borderColor: "border-rose-950",
    description: "Inspirado nas nuvens de poeira estelar de Orion, um borgonha rico e imponente que exala requinte."
  }
];

export const PHONE_SPECS: PhoneSpec[] = [
  {
    category: "Arquitetura e Processamento",
    items: [
      { label: "Processador", value: "Neural G1 Extreme (2nm)", highlighted: true },
      { label: "GPU", value: "Aether 12-Core RayTracing Active", highlighted: false },
      { label: "NPU", value: "85 TOPS para inteligência local em tempo real", highlighted: true },
      { label: "Armazenamento", value: "256GB / 512GB / 1TB (UFS 5.0)", highlighted: false },
      { label: "Memória RAM", value: "12GB / 16GB LPDDR6X", highlighted: false }
    ]
  },
  {
    category: "Óptica e Cinema",
    items: [
      { label: "Sensor Principal", value: "150MP Sensor de Refração Infinita 1/0.92\"", highlighted: true },
      { label: "Lente Telefoto", value: "50MP Periscópia com Zoom Óptico Contínuo de 10x", highlighted: false },
      { label: "Lente Ultrawide", value: "48MP Macro-Olho 135º com distorção zero", highlighted: false },
      { label: "Gravação de Vídeo", value: "8K Cinema Pro a 120 FPS ou 4K Espacial 3D", highlighted: true }
    ]
  },
  {
    category: "Tela e Conectividade",
    items: [
      { label: "Painel", value: "Super Retina X-Nano LTPO OLED 6.82\"", highlighted: false },
      { label: "Frequência", value: "Taxa dinâmica de 1Hz a 180Hz ultrafluida", highlighted: false },
      { label: "Brilho de Pico", value: "4800 nits sob luz solar direta", highlighted: true },
      { label: "Redes", value: "5.5G Advanced + Wi-Fi 7 + Conectividade Satélite Bilateral", highlighted: false }
    ]
  }
];

export const COMPARISON_DEVICES: CompetitorDevice[] = [
  {
    name: "AÉRON X Max",
    brand: "AÉRON",
    screen: "6.82\" Nano-OLED OLED 180Hz (4800 nits)",
    camera: "150MP Tripla + Zoom 10x + Sensor Refração",
    processor: "Neural G1 Extreme (2nm - 85 TOPS)",
    battery: "5500 mAh (Carregamento Magnético 120W)",
    weight: "189g (Liga de Titânio)",
    price: "A partir de R$ 7.499",
    isAero: true
  },
  {
    name: "Competidor Flagship S",
    brand: "Marca S",
    screen: "6.8\" AMOLED 120Hz (2600 nits)",
    camera: "200MP + Zoom 5x / 10x híbrido",
    processor: "Snapdragon Gen X (3nm - 45 TOPS)",
    battery: "5000 mAh (Carregamento 45W)",
    weight: "232g (Titânio Comum)",
    price: "R$ 8.999",
    isAero: false
  },
  {
    name: "Competidor Flagship I",
    brand: "Marca A",
    screen: "6.7\" Super Retina 120Hz (2000 nits)",
    camera: "48MP + Zoom 5x óptico",
    processor: "A18 Pro (3nm - 35 TOPS)",
    battery: "4422 mAh (Carregamento 25W)",
    weight: "221g (Estrutura Alumínio-Titânio)",
    price: "R$ 9.499",
    isAero: false
  }
];

export const FAQS = [
  {
    question: "Quando o AÉRON X começará a ser entregue?",
    answer: "Os envios globais da pré-venda começarão em 15 de Junho de 2026. Todas as compras garantidas receberão código de rastreio prioritário e seguro contra roubo e extravio incluso por 1 ano."
  },
  {
    question: "O que é o sensor de Refração Infinita?",
    answer: "É uma nova tecnologia proprietária de lentes de cristal óptico que direciona a luz de forma contínua para o sensor empilhado, reduzindo os reflexos indesejados (lens flare) em 98% e aumentando a captação de iluminação noturna em até 400% sem ruído visual."
  },
  {
    question: "Como funciona a conectividade satélite bilateral de emergência?",
    answer: "Em zonas sem cobertura de sinal de operadoras convencionais, o AÉRON X conecta-se a constelações de baixa órbita de forma nativa e sem custo adicional por 2 anos para permitir troca de mensagens de texto com órgãos de resgate e compartilhamento de localização."
  },
  {
    question: "Qual o benefício do acabamento em Titânio de Grau 5?",
    answer: "Diferente de smartphones com ligas de titânio comuns, o Grau 5 é o mesmo padrão exigido pelas indústrias aeroespacial e militar. Oferece a melhor relação resistência-peso do planeta, fazendo o AÉRON X extremamente leve (apenas 189g) e virtualmente imune a deformações por queda."
  },
  {
    question: "O AÉRON X já vem com carregador na embalagem?",
    answer: "Sim. Acreditamos que a experiência deve ser completa desde o primeiro contato. A caixa ecológica do AÉRON X acompanha o adaptador SuperCharge de Nitreto de Gálio (GaN) de 120W, além de um cabo trançado de alta performance de 1.5 metros."
  }
];
