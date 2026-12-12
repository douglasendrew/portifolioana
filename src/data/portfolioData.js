export const PROFILE = {
  name: "Ana Oliveira",
  shortName: "Ana Oliveira",
  role: "Desenvolvedora Front-end Sênior",
  tagline:
    "Transformo interfaces complexas em experiências digitais memoráveis, rápidas e escaláveis.",
  bio: "Com mais de 6 anos de trajetória no desenvolvimento web, uno engenharia de software sólida com olhar refinado para design, micro-interações e performance. Especialista no ecossistema React, Next.js e Tailwind CSS, construo produtos digitais que encantam usuários e geram impacto real.",
  whatsappDisplay: "11 97071-2070",
  whatsappNumber: "5511970712070",
  whatsappMessage:
    "Olá Ana! Vi seu portfólio e gostaria de conversar sobre um projeto/oportunidade.",
  location: "São Paulo, SP - Brasil",
  email: "ana.lima.dev@gmail.com",
};

export const STATS = [
  { value: "6+", label: "Anos de Experiência" },
  { value: "40+", label: "Projetos Entregues" },
  { value: "100%", label: "Foco em Performance & UX" },
  { value: "3", label: "Grandes Empresas" },
];

export const EXPERIENCES = [
  {
    id: "softek",
    company: "Softek",
    period: "07/2026 - Atual",
    role: "Desenvolvedora Front-end Sênior",
    highlight: "Atual",
    description:
      "Atuando na manutenção evolutiva e criação de novas views estratégicas de alta complexidade. Liderança técnica na padronização de componentes, otimização de Core Web Vitals e construção de interfaces responsivas e acessíveis.",
    stacks: [
      "React.JS",
      "Tailwind CSS",
      "TypeScript",
      "Zustand",
      "Vite",
      "Framer Motion",
      "TanStack Query",
      "Vitest",
    ],
  },
  {
    id: "appixar",
    company: "Appixar",
    period: "03/2024 à 06/2026",
    role: "Desenvolvedora Full Stack Pleno (Foco em Front-end)",
    highlight: null,
    description:
      "Desenvolvimento de aplicações web modernas com renderização híbrida (SSR/SSG) e arquitetura orientada a componentes. Forte atuação na camada de interface, integração com APIs REST/GraphQL e modelagem de dados.",
    stacks: [
      "React.JS",
      "Next.js",
      "Tailwind CSS",
      "TypeScript",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "Docker",
      "GraphQL",
    ],
  },
  {
    id: "digisystem",
    company: "Digisystem",
    period: "02/2020 à 01/2024",
    role: "Desenvolvedora Full Stack",
    highlight: null,
    description:
      "Construção, sustentação e evolução de sistemas corporativos e portais web de grande porte. Desenvolvimento ponta a ponta desde regras de negócio no back-end até interfaces dinâmicas e reativas.",
    stacks: [
      "PHP",
      "Laravel",
      "Vue.js",
      "MySQL",
      "Redis",
      "Sass",
      "REST APIs",
      "Docker",
      "GitLab CI",
    ],
  },
];

export const PROJECTS = [
  {
    id: "fusion-software",
    title: "Fusion Software",
    category: "Empresa de Tecnologia & Software",
    year: "2026",
    url: "https://fusionsoftware.com.br",
    description:
      "Plataforma institucional e ecossistema digital para empresa de tecnologia especializada em soluções corporativas sob medida, automação de processos e produtos SaaS de alta performance.",
    tags: ["React.JS", "TypeScript", "Next.js", "Tailwind CSS", "Node.js"],
    accent: "from-[#FF2E93] to-[#8B5CF6]",
  },
  {
    id: "lumina-ds",
    title: "Lumina Design System",
    category: "Arquitetura Front-end & UI",
    year: "2026",
    description:
      "Sistema de design multi-tema com mais de 50 componentes acessíveis (WCAG AA), tokens semânticos e documentação interativa, reduzindo em 45% o tempo de entrega de novas views.",
    metrics: "+45% velocidade de entrega",
    tags: ["React.JS", "TypeScript", "Tailwind CSS", "Storybook", "Framer Motion"],
    accent: "from-[#FF2E93] to-[#A855F7]",
  },
  {
    id: "vortex-analytics",
    title: "Vortex Analytics SaaS",
    category: "Aplicação Web Full Stack",
    year: "2025",
    description:
      "Plataforma de inteligência de dados em tempo real com dashboards interativos, filtros dinâmicos e exportação instantânea de relatórios para equipes de produto.",
    metrics: "99.4 Lighthouse Score",
    tags: ["Next.js", "React.JS", "TanStack Query", "Node.js", "PostgreSQL"],
    accent: "from-[#EC4899] to-[#8B5CF6]",
  },
  {
    id: "aura-fintech",
    title: "Aura Fintech Portal",
    category: "Experiência Digital & Finanças",
    year: "2024",
    description:
      "Portal financeiro com fluxo de onboarding gamificado, autenticação biométrica web e visualização clara de investimentos com animações fluidas.",
    metrics: "+32% conversão no onboarding",
    tags: ["React.JS", "Tailwind CSS", "Zustand", "TypeScript", "Vitest"],
    accent: "from-[#F43F5E] to-[#9333EA]",
  },
  {
    id: "nexus-erp",
    title: "Nexus Gestão Corporativa",
    category: "Sistema Corporativo",
    year: "2023",
    description:
      "Módulo de gestão operacional e financeira com controle granular de permissões, filas assíncronas e painel reativo de alta densidade.",
    metrics: "12k+ usuários ativos/mês",
    tags: ["Vue.js", "Laravel", "PHP", "MySQL", "Redis"],
    accent: "from-[#D946EF] to-[#6366F1]",
  },
];

export const TECH_CATEGORIES = [
  {
    title: "Front-end & Interface",
    description: "Foco principal em experiências fluidas, acessíveis e pixel-perfect.",
    items: [
      "React.JS",
      "Next.js",
      "Vue.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Sass / CSS3",
      "HTML5 Semântico",
    ],
  },
  {
    title: "Estado, Dados & Build",
    description: "Arquitetura previsível, cache inteligente e bundling ultrarrápido.",
    items: [
      "Zustand",
      "TanStack Query",
      "Vite",
      "GraphQL",
      "REST APIs",
      "Vitest / Jest",
    ],
  },
  {
    title: "Back-end & Infraestrutura",
    description: "Base sólida Full Stack para integrar e escalar produtos completos.",
    items: [
      "Node.js",
      "PHP",
      "Laravel",
      "Prisma ORM",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Docker",
    ],
  },
];
