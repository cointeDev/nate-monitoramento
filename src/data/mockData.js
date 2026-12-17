export const MENU_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "⌂" },
  { id: "atividades", label: "Atividades", icon: "▣" },
  { id: "monitoramento", label: "Monitoramento", icon: "▥" },
  { id: "evidencias", label: "Evidências", icon: "▤" },
  { id: "relatorios", label: "Relatórios", icon: "▧" },
  { id: "comunidade", label: "Comunidade", icon: "♧" },
  { id: "repositorio", label: "Repositório", icon: "▱" },
];

export const PERIOD_DATA = {
  ano: {
    activities: 128,
    goals: 84,
    evidence: 92,
    caption: "84% de realização geral das metas previstas para o período.",
  },
  sem1: {
    activities: 62,
    goals: 48,
    evidence: 43,
    caption: "48% de realização das metas previstas para o primeiro semestre.",
  },
  sem2: {
    activities: 66,
    goals: 36,
    evidence: 49,
    caption: "36% de realização das metas previstas para o segundo semestre.",
  },
};

export const DIREC_BARS = [
  { name: "DIREC 01", width: "100%", count: 24, color: "bg-[#193653]" },
  { name: "DIREC 02", width: "83%", count: 20, color: "bg-[#3c7898]" },
  { name: "DIREC 03", width: "75%", count: 18, color: "bg-[#27845D]" },
  { name: "DIREC 04", width: "67%", count: 16, color: "bg-[#D97768]" },
  { name: "DIREC 05", width: "58%", count: 14, color: "bg-[#d4a04a]" },
];

export const STATUS_INDICATORS = [
  {
    label: "Concluídas",
    count: 70,
    share: "55%",
    badgeClass: "bg-[#eaf5ef] text-[#27845D]",
  },
  {
    label: "Em andamento",
    count: 38,
    share: "30%",
    badgeClass: "bg-[#fff4df] text-[#9b6b1c]",
  },
  {
    label: "Pendentes/atrasadas",
    count: 20,
    share: "15%",
    badgeClass: "bg-[#fbecec] text-[#C84B4B]",
  },
];

export const RECENT_ACTIVITIES = [
  {
    icon: "▣",
    title: "Oficina de ferramentas digitais",
    meta: "DIREC 04 · 10 dez. 2026",
  },
  {
    icon: "♧",
    title: "Formação de professores",
    meta: "DIREC 08 · 09 dez. 2026",
  },
  {
    icon: "✧",
    title: "Compartilhamento de prática",
    meta: "DIREC 03 · 08 dez. 2026",
  },
];

export const PLACEHOLDER_SECTIONS = {
  dashboard: {
    title: "Dashboard",
    subtitle: "Visão geral do ambiente NATE.",
    content:
      "Selecione Monitoramento no menu para visualizar os indicadores da rede.",
  },
  atividades: {
    title: "Atividades",
    subtitle: "Registro e acompanhamento das atividades dos núcleos.",
    content: "Este espaço poderá ser conectado ao cadastro de atividades.",
  },
  evidencias: {
    title: "Evidências",
    subtitle: "Documentos e registros que comprovam as ações realizadas.",
    content:
      "Este espaço poderá reunir arquivos, links e registros vinculados às atividades.",
  },
  relatorios: {
    title: "Relatórios",
    subtitle: "Consolidação dos resultados e acompanhamento da rede.",
    content: "Área reservada para relatórios e exportação de dados.",
  },
  comunidade: {
    title: "Comunidade",
    subtitle: "Troca de experiências, dúvidas e práticas entre os núcleos.",
    content: "Área de colaboração da rede NATE.",
  },
  repositorio: {
    title: "Repositório",
    subtitle: "Materiais e recursos compartilhados pelos núcleos.",
    content: "Área para organizar e consultar recursos educacionais.",
  },
};

// --- DADOS DA COMUNIDADE (FÓRUM) ---

export const COMMUNITY_CATEGORIES = [
  "Todas",
  "Dúvidas",
  "Boas práticas",
  "Avisos",
  "Ferramentas digitais",
];

export const COMMUNITY_ADMINS = [
  {
    id: "adm-1",
    name: "Ana Carolina Mendes",
    role: "Coordenadora Geral NATE",
    unit: "SEEC / Sede",
    email: "ana.mendes@nate.edu.br",
    initials: "AC",
    color: "bg-[#193653]",
    badge: "Administrador",
    bio: "Apoio pedagógico, diretrizes da rede NATE e monitoramento de metas.",
  },
  {
    id: "adm-2",
    name: "Ricardo Alves",
    role: "Gestor de Tecnologias",
    unit: "NATE Central",
    email: "ricardo.alves@nate.edu.br",
    initials: "RA",
    color: "bg-[#C84B4B]",
    badge: "Administrador",
    bio: "Suporte técnico, plataformas digitais e formação continuada.",
  },
  {
    id: "adm-3",
    name: "Fernanda Costa",
    role: "Articuladora Pedagógica",
    unit: "SEEC / Rede",
    email: "fernanda.costa@nate.edu.br",
    initials: "FC",
    color: "bg-[#27845D]",
    badge: "Administrador",
    bio: "Compartilhamento de práticas exitosas e oficinas entre DIRECs.",
  },
];

export const COMMUNITY_SERVIDORES = [
  {
    id: "srv-1",
    name: "João Pedro Lima",
    role: "Servidor",
    unit: "DIREC 01",
    email: "joao.lima@nate.edu.br",
    initials: "JP",
    color: "bg-[#3c7898]",
  },
  {
    id: "srv-2",
    name: "Mariana Souza",
    role: "Servidora",
    unit: "DIREC 02",
    email: "mariana.souza@nate.edu.br",
    initials: "MS",
    color: "bg-[#4D83B5]",
  },
  {
    id: "srv-3",
    name: "Carlos Eduardo",
    role: "Servidor",
    unit: "DIREC 03",
    email: "carlos.edu@nate.edu.br",
    initials: "CE",
    color: "bg-[#27845D]",
  },
  {
    id: "srv-4",
    name: "Beatriz Ferreira",
    role: "Servidora",
    unit: "DIREC 04",
    email: "beatriz.f@nate.edu.br",
    initials: "BF",
    color: "bg-[#b77926]",
  },
  {
    id: "srv-5",
    name: "Lucas Martins",
    role: "Servidor",
    unit: "DIREC 05",
    email: "lucas.m@nate.edu.br",
    initials: "LM",
    color: "bg-[#D97768]",
  },
  {
    id: "srv-6",
    name: "Patrícia Gomes",
    role: "Servidora",
    unit: "DIREC 08",
    email: "patricia.g@nate.edu.br",
    initials: "PG",
    color: "bg-[#5a6d7c]",
  },
];

export const INITIAL_FORUM_POSTS = [
  {
    id: 1,
    authorId: "adm-1",
    title: "Orientações para o fechamento do 2º semestre 2026",
    content:
      "Pessoal, lembrem-se de anexar as evidências das oficinas realizadas até o dia 22 de dezembro para que possamos consolidar o relatório anual da rede.",
    category: "Avisos",
    createdAt: "16 dez. 2026 · 09:30",
    replies: [
      {
        id: 101,
        authorId: "srv-1",
        content: "Perfeito, Ana! Na DIREC 01 já subimos 90% das evidências.",
        createdAt: "16 dez. 2026 · 10:15",
      },
      {
        id: 102,
        authorId: "adm-3",
        content:
          "Qualquer dúvida na formatação dos anexos, podem me chamar por aqui.",
        createdAt: "16 dez. 2026 · 11:02",
      },
    ],
  },
  {
    id: 2,
    authorId: "srv-4",
    title: "Modelo de oficina de ferramentas digitais para professores",
    content:
      "Compartilho que na DIREC 04 fizemos uma oficina prática de 2 horas usando formulários interativos e deu muito engajamento! Se alguém quiser o roteiro, posso detalhar nos comentários.",
    category: "Boas práticas",
    createdAt: "15 dez. 2026 · 14:20",
    replies: [
      {
        id: 201,
        authorId: "srv-2",
        content:
          "Que legal, Beatriz! Tenho interesse no roteiro para aplicar na DIREC 02.",
        createdAt: "15 dez. 2026 · 15:40",
      },
    ],
  },
  {
    id: 3,
    authorId: "srv-5",
    title: "Dúvida sobre registro de atividades em andamento",
    content:
      "Quando uma formação acontece em dois encontros (um em dezembro e outro em janeiro), devemos registrar como uma única atividade ou duas separadas?",
    category: "Dúvidas",
    createdAt: "14 dez. 2026 · 16:05",
    replies: [
      {
        id: 301,
        authorId: "adm-2",
        content:
          "Olá, Lucas! Registre como uma única atividade com status 'Em andamento' e vá adicionando as evidências de cada encontro.",
        createdAt: "14 dez. 2026 · 16:48",
      },
    ],
  },
];
