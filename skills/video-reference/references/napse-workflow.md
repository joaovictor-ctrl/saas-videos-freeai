# Vídeo NAPSE no ritmo de uma referência — guia para o Codex

Este é o processo usado nos vídeos Jam (consulta), HeroSpace (equipe) e Mercury (site).
Para o Codex seguir sozinho, copie este arquivo para a raiz do projeto com o nome `AGENTS.md`.

## 1. O que precisa estar instalado

- Node.js 18+ e npm
- Python 3 com `numpy` e `scipy` (trilha)
- ffmpeg (análise e conferência)
- yt-dlp (opcional, para baixar a referência)

## 2. Comece de um projeto pronto

Não comece do zero. Descompacte um dos projetos e trabalhe numa cópia, fora do OneDrive (por exemplo, `C:\projetos\napse-<tema>`):

- `Mascotes\referencias-video\mercury-payroll\claude-site-v1\NAPSE-site-v1-projeto.zip` (mais recente)
- `Mascotes\referencia-herospace-2026-10-29\claude-v3\NAPSE-herospace-v3-projeto.zip`
- `Mascotes\referencias-video\jam-for-mac\claude-consulta-v2\NAPSE-jam-consulta-projeto-v2.zip`

```bash
npm ci
npm start   # Remotion Studio para assistir e ajustar
```

O que cada projeto já traz pronto:

- `src/theme.ts`: cores e fontes copiadas do gestao.napse.app (roxo #774D93, degradês, pétalas da logo).
- `src/base.tsx`: janela do sistema com o menu lateral real (Dashboard Geral, Agenda, Clínica, Gravar Consulta, Dashboard Tráfego, Marketing, Central de Mensagens, Equipe Napse, Identidade Clínica, Página institucional, Gestão da Clínica) e as peças `Tag`, `Toggle`, `Toast`, `Panel`, `AppIcon` e `Words`, que revela o texto palavra por palavra.
- `src/lib.tsx`: `kf` (interpolação por pontos), `springAt`, `Cam` (câmera com zoom e pan), `Cursor`, `typed` (digitação) e as fontes locais.
- `public/img`: logo oficial recortada, símbolo, mascotes (Bia, Rafa, Otto, Finn), Memed, VIDaaS, logo do WhatsApp e a foto da médica fictícia.
- `audio/score.py`: trilha e efeitos gerados em código, sem música licenciada.
- `src/Video.tsx`: as cenas em sequência mais o reenquadramento do Reels (`REELS`).
- `src/Cover.tsx`: as capas 16:9 e Reels.

## 3. Passo a passo

1. **Baixar a referência.** Use `yt-dlp "<link do whatships ou do X>" -o ref.mp4`. Se não baixar, veja a seção 6.
2. **Analisar quadro a quadro.**
   - Ache os cortes: `ffmpeg -i ref.mp4 -vf "fps=10,scale=480:-1,select='gt(scene,0.08)',metadata=print:file=cortes.txt" -an -f null -`
   - Gere folhas de contato a 1 quadro por segundo: `ffmpeg -i ref.mp4 -vf "fps=1,scale=480:-1,tile=4x4" folha-%02d.png`
   - Monte uma tabela com tempo de início e fim, o que aparece, o texto, o movimento de câmera e a transição.
3. **Traduzir cada cena para a NAPSE.** Cada tela da referência vira uma tela real do sistema; abra o gestao.napse.app só para olhar (página → equivalente). Siga as regras da seção 5.
4. **Fazer o storyboard.** Para cada cena, mostre o quadro da referência ao lado da versão NAPSE e da copy, e aprove antes de construir.
5. **Construir.**
   - `src/config.ts`: tempos iguais aos cortes da referência e toda a copy.
   - Uma cena por componente. Use `Cam` para zoom e pan, `Cursor` para os cliques e `Words` para as frases.
   - No Reels, a `Cam` fica parada. O enquadramento vem de `REELS` em `Video.tsx`, no formato `[tempo, escala, x, y]` por cena.
6. **Conferir antes de renderizar.**
   - Stills: `node tools/stills.mjs Napse16x9 0.4 out/s1 0.5 3 6 9 12 ...`
   - Folha de contato: `python3 tools/sheet2.py out/s1 out/folha 4`
   - Repita no `NapseReels`. Procure texto cortado, telas vazias e elementos fora do quadro.
7. **Trilha.** Ajuste os tempos em `audio/score.py` (cortes, cliques, digitação, avisos) e rode `npm run trilha`. O volume deve ficar perto de -14 LUFS: `ffmpeg -i public/audio/trilha.wav -af ebur128 -f null -`.
8. **Capas.** Use uma promessa direta (ex.: "Você atende. Sua equipe faz o resto.") e rode `npm run capas`.
9. **Renderizar.**
   - `npm run render` e `npm run render:reels`. Com poucos núcleos, use `--concurrency=2`.
   - Confira duração, resolução e áudio: `ffprobe -v error -show_entries stream=codec_name,width,height:format=duration -of compact video.mp4`
   - Assista ou extraia uns 15 quadros do MP4 final.
   - Se o arquivo passar de 30 MB, gere uma cópia leve: `ffmpeg -i in.mp4 -c:v libx264 -preset medium -crf 23 -c:a copy out.mp4`
10. **Entregar.**
    - MP4 e capas em `Videos finais - 2026-10-30` e em `Videos para revisar e postar`, com uma linha a mais no `Inventario.csv` de cada pasta (e no `Assistir videos.html`).
    - Zip do projeto, sem `node_modules` e `out`, na pasta da referência.
    - Teste o zip: descompacte em outra pasta, rode `npm ci` e renderize um quadro. Ele tem que sair idêntico ao do projeto original.

## 4. Copy e formato que funcionaram

- Mantenha a mesma duração e os mesmos cortes da referência. Faça os formatos 16:9 e Reels.
- Frases curtas reveladas palavra por palavra, alternando cartela de texto e tela do sistema.
- No fim: logo oficial (`logo-brilhante.png`), o slogan "Sua equipe inteira na palma da mão." e napse.app.
- Tom agressivo nas promessas, mas sem inventar recurso.

## 5. Regras da NAPSE (não pule)

- **Dados.** Use só dados de demonstração (Paciente Demo NAPSE, nomes inventados, números ilustrativos). Nada da conta real.
- **Otto.** Só transcreve e organiza em SOAP. Não gera hipótese diagnóstica. A avaliação fica "Preenchida pelo médico".
- **Ações sensíveis.** Aparecem como "preparadas para você confirmar".
- **Recursos.** Mostre só o que existe no sistema. Se a tela junta coisas que no sistema ficam separadas, anote isso para revisão.
- **Logos de terceiros.** WhatsApp, Memed e VIDaaS só com o arquivo da pasta NAPSE, e confirme a autorização antes de postar. Não desenhe logos de marcas (para a Meta, use um ícone genérico).
- **Pessoas.** Nunca use foto de pessoa real. A médica dos sites é fictícia, gerada por IA (`medica-site.jpg`).

## 6. Quando a referência não baixa

Abra a página no navegador, rode este trecho no console e tire prints da tela. Ele desenha 16 quadros numa grade por cima da página. Troque `URL_DO_MP4` pelo `videoUrl` que aparece no código da página.

```js
const v = document.createElement('video'); v.muted = true; v.src = 'URL_DO_MP4'; document.body.appendChild(v);
const c = document.createElement('canvas'); c.width = 1920; c.height = 1080;
c.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483647;background:#fff';
document.body.appendChild(c);
await new Promise(r => v.onloadeddata = r);
const seek = t => new Promise(r => { v.onseeked = r; v.currentTime = t; });
async function grade(tempos, cols = 4) {
  const g = c.getContext('2d'), W = 1920 / cols, H = W * 9 / 16;
  for (let i = 0; i < tempos.length; i++) {
    await seek(tempos[i]);
    const x = (i % cols) * W, y = Math.floor(i / cols) * H;
    g.drawImage(v, x, y, W, H);
    g.fillStyle = '#000'; g.fillRect(x, y, 64, 26);
    g.fillStyle = '#ff0'; g.font = 'bold 20px sans-serif'; g.fillText(tempos[i].toFixed(1), x + 5, y + 20);
  }
}
await grade([0.5, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]); // depois 16–31, 32–47…
```

## 7. Prompt para colar no Codex

```text
Leia o AGENTS.md. Quero um vídeo NAPSE no ritmo desta referência: <LINK>.
Tema: <ex.: "agenda cheia com a Bia" / "crie seu site" / "prontuário em SOAP">.
1. Baixe a referência e analise quadro a quadro (cortes, textos, movimentos, transições). Me mostre a tabela.
2. Proponha o storyboard: cada cena da referência → tela real da NAPSE + copy em PT-BR (tom agressivo, sem prometer o que não existe). Espere minha aprovação.
3. Construa no projeto Remotion base (mesmos tempos), em 16:9 e Reels, com trilha gerada em código, capas com promessa e final com logo oficial + "Sua equipe inteira na palma da mão." + napse.app.
4. Confira stills dos dois formatos antes do render final; depois renderize, verifique duração/áudio/quadros e entregue nas pastas Videos finais e Videos para revisar e postar, atualizando os Inventario.csv, e o zip do projeto na pasta da referência.
Siga as regras da NAPSE do AGENTS.md (dados de demonstração, Otto sem hipótese diagnóstica, nada de pessoas reais).
```
