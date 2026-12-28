# Identidade visual NAPSE — referência para os vídeos

Resumo para pessoas e agentes (FreeAI). A fonte oficial é `brand/Napse_Identidade_Visual_v3.pdf`.

## Paleta oficial (página "Paleta de Cores" do manual v3)

| Nome | Hex | Uso no manual |
| --- | --- | --- |
| Napse Purple | `#6B3FF0` | CTAs, destaques, logo |
| Napse Blue | `#3B82F6` | Links, accent de UI |
| Napse Dark | `#111827` | Textos, fundos escuros |
| Napse White | `#FFFFFF` | Fundo principal |

Cores secundárias mostradas no manual: Green (sucesso), Orange (alertas), Pink (accent), Cyan (tech), Purple Mid (gradientes), Gray (auxiliar). Os hexadecimais das secundárias não estão escritos no texto extraído do PDF; confira visualmente na página antes de usar um valor exato.

Gradientes do manual: Gradiente Principal `#6B3FF0 → #8B5CF6`; Gradiente Tech `#3B82F6 → #06B6D4`. Regra 60-30-10: 60% White · 30% Purple/Dark · 10% Accent.

Os tokens estão em código em `src/remotion/components/theme.ts` (`napse` e `theme`).

## Tipografia (página "Tipografia" do manual v3)

- Fonte principal: **Inter**
- Código: **JetBrains Mono**
- Campanhas: **Sora 600–700**
- Escala de referência: Hero/Display 48px Bold · H1 32px Bold · H2 24px Bold · corpo 14px Regular · rótulos de UI 12px Medium · código 12px Mono. Em vídeo 1080p, escale proporcionalmente.

As composições usam a pilha `Inter, Segoe UI, system-ui` (sem baixar fontes externas). Se quiser a Inter exata no render, adicione a fonte com `@remotion/google-fonts`.

## Logos (`brand/logos/` e cópias em `public/assets/napse/logos/`)

| Arquivo | Uso |
| --- | --- |
| `napse-logo-dark-bg.png` | Logo completo com wordmark branco, para fundo escuro (usado nas composições) |
| `napse-logo-light-bg.png` | Logo completo com wordmark escuro, para fundo claro |
| `napse-logo-colorido-fundo-transparente.png` | Logo colorido em alta resolução, fundo transparente (veio do PC) |
| `napse-symbol-1728.png` | Só o símbolo das 4 pétalas |
| `napse-icone-app.png` | Ícone do app (veio do PC) |
| `napse-petalas.svg` | Pétalas oficiais (fonte das cores do cursor) |

Não recolora, não distorça e não troque a ordem das pétalas.

## Cursor oficial (`src/remotion/components/NapseCursor.tsx`)

Duas variantes aprovadas: **glass** (principal: navegação, interface, agenda) e **reticle** (precisão: foco, dados, gráficos, zoom, callouts). Use `theme="light"` sobre fundo claro e `theme="dark"` sobre fundo escuro. Tamanho padrão 44 px em 1080p (mínimo 32 px). Manual: `brand/cursor/NAPSE_CURSOR_MANUAL.md`. SVGs: `brand/cursor/svgs/` (oficiais) e `public/assets/napse/cursor/`.

```tsx
import { NapseCursor } from "../components/NapseCursor";

<NapseCursor
  variant="glass"
  theme="light"
  size={64}
  waypoints={[
    { frame: 0, x: 200, y: 420 },
    { frame: 40, x: 560, y: 300, state: "hover" },
    { frame: 56, x: 560, y: 300, click: true },
  ]}
/>
```

A pasta `brand/cursor/svg/` guarda 3 SVGs de um pacote anterior (cursor roxo). Não misture com o cursor oficial na mesma peça.

Para mostrar um print com o cursor por cima, use `ScreenshotCard` (`src/remotion/components/ScreenshotCard.tsx`).

## Prints da tela (`public/assets/napse/prints/`)

Prints demonstrativos do sistema NAPSE copiados do PC do João e revisados um a um antes de entrar neste repositório público. Não contêm dados reais de pacientes.

| Arquivo | Tela |
| --- | --- |
| `01-criar-conta.png` | Criar conta (campos com exemplo) |
| `02-boas-vindas-otto.png` | Boas-vindas do Otto |
| `03-informar-cpf.png` | Onboarding: pedido de CPF (campo com máscara de exemplo) |
| `07-bia-conectar-instagram.png` | Bia: conectar Instagram |
| `08-bia-conectar-whatsapp.png` | Bia: conectar WhatsApp |
| `09-rafa-meta-ads-google-ads.png` | Rafa: Meta Ads e Google Ads |
| `10-rafa-enviar-logo.png` | Rafa: enviar logo |
| `11-rafa-escolher-cores.png` | Rafa: escolher cores |
| `13-rafa-gerar-analise-e-marca.png` | Rafa: gerar análise e marca |
| `14-rafa-foto-do-medico.png` | Rafa: foto do médico ou da clínica (área de envio vazia) |
| `login-vazio.png` | Tela de login (mobile, campos vazios) |
| `ideias-de-conteudo.jpg` | Ideias de conteúdo (mobile) |
| `painel-indicadores.png` | Cartões de indicadores |
| `status-atendimentos.png` | Status dos atendimentos |
