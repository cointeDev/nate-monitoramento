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
