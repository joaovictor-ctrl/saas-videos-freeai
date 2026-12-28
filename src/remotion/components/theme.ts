// Paleta e tipografia oficiais da NAPSE (fonte: brand/Napse_Identidade_Visual_v3.pdf, página "Paleta de Cores").
// Detalhes em brand/BRAND.md. Troque aqui para mudar o visual de todos os vídeos.
export const napse = {
  purple: "#6B3FF0", // Napse Purple — CTAs, destaques, logo
  blue: "#3B82F6", // Napse Blue — links, accent UI
  dark: "#111827", // Napse Dark — textos, fundos escuros
  white: "#FFFFFF", // Napse White — fundo principal
  // Gradientes do manual
  gradientPrimary: "linear-gradient(135deg, #6B3FF0, #8B5CF6)",
  gradientTech: "linear-gradient(135deg, #3B82F6, #06B6D4)",
} as const;

export const theme = {
  bg: "#0B0F1E",
  bgSoft: "#111827",
  card: "#151B2E",
  cardBorder: "rgba(255,255,255,0.08)",
  text: "#F8FAFC",
  muted: "#A3AEC6",
  accent: napse.purple,
  accent2: napse.blue,
  accent3: "#06B6D4",
  danger: "#FF6B7A",
  font: "'Inter', 'Segoe UI', system-ui, -apple-system, 'Helvetica Neue', Arial, sans-serif",
  fontMono: "'JetBrains Mono', ui-monospace, Consolas, monospace",
} as const;

export const FPS = 30;
export const DURATION_IN_FRAMES = 450; // 15 segundos

// Arquivos de marca em public/assets/napse (use com staticFile()).
export const napseAssets = {
  logoDarkBg: "assets/napse/logos/napse-logo-dark-bg.png", // wordmark branco, para fundo escuro
  logoLightBg: "assets/napse/logos/napse-logo-light-bg.png", // wordmark escuro, para fundo claro
  symbol: "assets/napse/logos/napse-symbol-1728.png",
  appIcon: "assets/napse/logos/napse-icone-app.png",
  prints: {
    criarConta: "assets/napse/prints/01-criar-conta.png",
    boasVindasOtto: "assets/napse/prints/02-boas-vindas-otto.png",
    informarCpf: "assets/napse/prints/03-informar-cpf.png",
    biaInstagram: "assets/napse/prints/07-bia-conectar-instagram.png",
    biaWhatsapp: "assets/napse/prints/08-bia-conectar-whatsapp.png",
    rafaAds: "assets/napse/prints/09-rafa-meta-ads-google-ads.png",
    rafaLogo: "assets/napse/prints/10-rafa-enviar-logo.png",
    rafaCores: "assets/napse/prints/11-rafa-escolher-cores.png",
    rafaMarca: "assets/napse/prints/13-rafa-gerar-analise-e-marca.png",
    rafaFoto: "assets/napse/prints/14-rafa-foto-do-medico.png",
    login: "assets/napse/prints/login-vazio.png",
    ideiasConteudo: "assets/napse/prints/ideias-de-conteudo.jpg",
    painelIndicadores: "assets/napse/prints/painel-indicadores.png",
    statusAtendimentos: "assets/napse/prints/status-atendimentos.png",
  },
} as const;
