# saas-videos-freeai

Starter pessoal para criar vídeos de produto da **NAPSE** com [Remotion](https://www.remotion.dev/) (vídeo em código React), com um preview web em Vite que abre direto no navegador — pensado para trabalhar no **FreeAI**.

- Preview web (Vite + `@remotion/player`): alterne entre **Reels / Shorts (9:16, 1080×1920, 30fps)** e **Demo horizontal (16:9, 1920×1080, 30fps)**, com reproduzir/pausar, linha do tempo, loop e leitura de quadro/tempo.
- Identidade visual da NAPSE incluída: manual v3, logos, paleta, tipografia, cursor oficial e prints demonstrativos da tela (`brand/` e `public/assets/napse/`). Veja `brand/BRAND.md`.
- Cada vídeo segue: **Gancho → Prints do produto com o cursor oficial → Resultado principal → CTA**.
- Renderização de MP4 real pelo Remotion CLI, feita localmente.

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

O `vite.config.ts` usa `server: { host: true, allowedHosts: true }` para o preview não ser bloqueado pela checagem de host do Vite em sandboxes remotos.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Preview web com Vite |
| `npm run build` | Checagem de tipos + build do preview |
| `npm run preview` | Serve o build do preview |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run studio` | Abre o Remotion Studio |
| `npm run render:vertical` | Exporta `out/saas-reel-vertical.mp4` (1080×1920) |
| `npm run render:horizontal` | Exporta `out/saas-demo-horizontal.mp4` (1920×1080) |
| `npm run still:vertical` | Exporta um PNG do quadro 200 do vídeo vertical |
| `npm run still:horizontal` | Exporta um PNG do quadro 200 do vídeo horizontal |

## Renderizar o MP4 no computador

```bash
git clone https://github.com/joaovictor-ctrl/saas-videos-freeai.git
cd saas-videos-freeai
npm install
npm run render:vertical
npm run render:horizontal
```

Na primeira renderização o Remotion baixa o navegador headless que usa para gerar os quadros. Os MP4 ficam em `out/` e são ignorados pelo Git.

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
