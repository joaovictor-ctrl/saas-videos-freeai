# Instruções para agentes (FreeAI e outros)

Este é um starter pessoal de vídeos de produto da NAPSE feito com Remotion 4 + Vite + React 18 + TypeScript. A identidade visual (paleta, tipografia, logos, cursor oficial e prints) está resumida em `brand/BRAND.md`.

## Fluxo de trabalho: FreeAI → GitHub → MP4

```
 ┌──────────────────────────────────────┐
 │ 1. FREEAI (navegador)                │
 │    Abrir o repo público              │
 │    joaovictor-ctrl/saas-videos-freeai │
 │    npm install && npm run dev        │
 │    Pedir/ajustar cenas pelo chat     │
 │    e revisar no preview ao vivo      │
 └──────────────────┬───────────────────┘
                    │  alterações aprovadas
                    ▼
 ┌──────────────────────────────────────┐
 │ 2. GITHUB                            │
 │    Exportar / subir as alterações    │
 │    para joaovictor-ctrl/             │
 │    saas-videos-freeai                │
 └──────────────────┬───────────────────┘
                    │  git pull no computador
                    ▼
 ┌──────────────────────────────────────┐
 │ 3. RENDER LOCAL (seu computador)     │
 │    npm install                       │
 │    npm run render:vertical           │
 │    npm run render:horizontal         │
 │    → out/*.mp4                       │
 └──────────────────────────────────────┘
```

1. **Abrir o repositório no FreeAI e iterar as cenas com o preview ao vivo no navegador.** Use o campo **Or use a public repo** com `joaovictor-ctrl/saas-videos-freeai`, rode `npm install` e `npm run dev`, e peça as mudanças pelo chat. No preview você alterna entre Reels/Shorts (9:16) e Demo horizontal (16:9), dá play/pausa, arrasta a linha do tempo e liga/desliga o loop.
2. **Exportar/subir as alterações no GitHub**, para `joaovictor-ctrl/saas-videos-freeai`.
3. **Renderizar o MP4 final localmente** com `npm run render:vertical` e/ou `npm run render:horizontal`. O sandbox gratuito do FreeAI tem limite de tempo e memória, então a renderização em Full HD fica para o computador.

## Como rodar o preview

```bash
npm install
npm run dev
```

Não remova `server: { host: true, allowedHosts: true }` de `vite.config.ts`: isso permite que o preview funcione no sandbox do FreeAI.

## Mapa de pastas

```
saas-videos-freeai/
├── AGENTS.md                         # Instruções para o FreeAI / agentes
├── README.md                         # Guia do projeto
├── index.html                        # Página do preview web
├── package.json                      # Scripts (dev, build, render:vertical, render:horizontal...)
├── vite.config.ts                    # Preview liberado para hosts de sandbox (host/allowedHosts)
├── tsconfig.json
├── brand/                            # Identidade visual NAPSE (referência)
│   ├── BRAND.md                      # Paleta, tipografia, logos, cursor e prints
│   ├── Napse_Identidade_Visual_v3.pdf
│   ├── logos/                        # Logos, símbolo, ícone do app, pétalas
│   └── cursor/                       # Manual do cursor oficial, SVGs e preview
├── public/
│   └── assets/napse/                 # Arquivos usados pelas composições (staticFile)
│       ├── logos/
│       ├── prints/                   # Prints demonstrativos da tela da NAPSE
│       └── cursor/
└── src/
    ├── main.tsx                      # Monta o preview React
    ├── App.tsx                       # Estúdio de preview: troca de formato, play/pausa,
    │                                 # linha do tempo, loop, leitura de quadro/tempo
    ├── styles.css                    # Visual do estúdio de preview
    └── remotion/
        ├── index.ts                  # Entrada do Remotion CLI (registerRoot)
        ├── Root.tsx                  # Registro das composições (adicione vídeos novos aqui)
        ├── compositions/
        │   ├── SaasReelVertical.tsx  # Reels / Shorts 9:16 (1080×1920, 30fps) — textos no topo
        │   └── SaasDemoHorizontal.tsx# Demo 16:9 (1920×1080, 30fps) — textos no topo
        └── components/
            ├── index.ts              # Exporta os componentes
            ├── theme.ts              # Cores NAPSE, fontes, FPS, duração e caminhos dos assets
            ├── Backdrop.tsx          # Fundo escuro animado
            ├── ScreenshotCard.tsx    # Print da tela em cartão + cursor oficial
            ├── NapseCursor.tsx       # Cursor oficial NAPSE (glass / reticle)
            └── ProductCard.tsx       # Painel de produto desenhado em código (dados fictícios)
```

- **Editar textos de um vídeo:** constantes no topo de `src/remotion/compositions/SaasReelVertical.tsx` (`saasReelVerticalDefaults`) e `src/remotion/compositions/SaasDemoHorizontal.tsx` (`saasDemoHorizontalDefaults`), incluindo quais prints aparecem (`productScreens` / `productScreen`).
- **Criar uma cena ou vídeo novo:** novo arquivo em `src/remotion/compositions/`, registrar em `src/remotion/Root.tsx` e, se quiser vê-lo no preview, adicionar em `src/App.tsx`.
- **Mudar cores e ritmo:** `src/remotion/components/theme.ts`.
- **Usar imagens:** coloque em `public/assets/...` e carregue com `staticFile("assets/...")` + `<Img>` do Remotion.

## Estrutura das cenas

Cada vídeo tem 450 frames a 30fps (15 segundos):

| Cena | Frames |
| --- | --- |
| 1 · Gancho | 0–100 |
| 2 · Prints do produto com o cursor oficial | 90–270 |
| 3 · Resultado principal | 260–360 |
| 4 · CTA com o logo | 350–450 |

As cenas se sobrepõem alguns frames para o fade de transição.

## Como criar uma cena ou vídeo novo

1. Crie um componente em `src/remotion/compositions/`, por exemplo `MeuNovoVideo.tsx`, usando `AbsoluteFill`, `Sequence`, `spring()` e `interpolate()` do pacote `remotion`.
2. Para mostrar um print, use `ScreenshotCard` de `src/remotion/components/ScreenshotCard.tsx`; para o logo, `NapseLogo`; para o cursor, `NapseCursor`.
3. Registre em `src/remotion/Root.tsx` com `<Composition id="MeuNovoVideo" ... />` (defina `width`, `height`, `fps` e `durationInFrames`).
4. Se quiser ver no preview web, adicione a opção em `src/App.tsx`.
5. Adicione um script de render em `package.json`, por exemplo `"render:novo": "remotion render src/remotion/index.ts MeuNovoVideo out/meu-novo-video.mp4"`.
6. Rode `npm run typecheck` e `npm run build` antes de finalizar.

Use `useCurrentFrame()` para animações. Não use `setTimeout`, `setInterval` nem animações CSS baseadas em tempo real: o render quadro a quadro não as reproduz.

## Regra de segurança (obrigatória)

- Use **somente dados 100% fictícios ou demonstrativos**: nomes, pacientes, médicos, clientes, números e contatos de exemplo. O FreeAI envia o projeto para modelos gratuitos de terceiros, e este repositório é **público**.
- **Zero segredos:** nunca crie, versione ou cole `.env`, senhas, tokens, chaves de API ou credenciais.
- Não adicione prints, documentos ou planilhas com dados reais de pacientes ou médicos, CPF, e-mails pessoais, contratos ou informações financeiras reais.
- Não recolora nem distorça o logo e o cursor oficial da NAPSE.

## Prompts prontos para colar no FreeAI

**1. Ajustar o vídeo vertical (Reels / Shorts):**

```
Leia o AGENTS.md e o brand/BRAND.md antes de começar. No arquivo src/remotion/compositions/SaasReelVertical.tsx, ajuste os textos do objeto saasReelVerticalDefaults para um Reels sobre o onboarding guiado pelo Otto. Na cena do produto, use os prints public/assets/napse/prints/02-boas-vindas-otto.png, 07-bia-conectar-instagram.png e 08-bia-conectar-whatsapp.png. Mantenha a sequência Gancho → Prints do produto com o cursor oficial → Resultado principal → CTA, o formato 9:16 (1080×1920, 30fps), as cores e o logo oficiais da NAPSE e as animações com spring() e interpolate(). Use somente dados fictícios e não adicione .env nem chaves. No final rode npm run typecheck e npm run build e me diga o que mudou.
```

**2. Criar uma cena nova:**

```
Leia o AGENTS.md e o brand/BRAND.md. Crie uma cena nova em src/remotion/compositions/ que mostre o print public/assets/napse/prints/status-atendimentos.png ao lado do print painel-indicadores.png, com entrada suave usando spring() e o cursor oficial NAPSE (variante reticle, theme light) apontando para o gráfico. Encaixe essa cena entre o Resultado principal e o CTA da composição SaasDemoHorizontal, mantendo o vídeo com 15 segundos. Não use dados reais. Rode npm run typecheck e npm run build e explique como vejo a cena no preview.
```

**3. Criar um vídeo novo com outra tela:**

```
Leia o AGENTS.md e o brand/BRAND.md. Crie uma nova composição chamada NapseLoginVertical (1080×1920, 30fps, 10 segundos) que abre com o logo NAPSE para fundo escuro, mostra o print public/assets/napse/prints/login-vazio.png em um celular simulado e termina com o CTA "Comece agora" e napse.app. Use o cursor oficial glass. Registre em src/remotion/Root.tsx e adicione o script "render:login" no package.json. Use apenas dados fictícios. Rode npm run typecheck e npm run build.
```

## Renderizar MP4 (localmente)

```bash
npm run render:vertical     # out/saas-reel-vertical.mp4   (1080×1920)
npm run render:horizontal   # out/saas-demo-horizontal.mp4 (1920×1080)
```

Para conferir um quadro sem renderizar o vídeo inteiro: `npm run still:vertical` ou `npm run still:horizontal`.

Não faça commit de `node_modules`, `dist`, `out` nem arquivos `.mp4`.


## Skills de criação de vídeo

Antes de criar ou adaptar um vídeo, leia `skills/README.md`.

- `skills/video-reference/`: desmontar uma referência e remontar com a NAPSE (leia também `skills/video-reference/references/napse-workflow.md`).
- `skills/motion-os/`: vídeos em código (Remotion), `reel.json` e revisão cena a cena com o player local.

Só programe a animação depois que o storyboard for aprovado.
