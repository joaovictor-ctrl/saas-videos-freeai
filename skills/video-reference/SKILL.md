---
name: "video-reference"
description: "Analise um vídeo fornecido por link ou arquivo e adapte sua linguagem de motion para uma nova peça de uma marca, com guia de estilo, roteiro, frames de revisão e produção de MP4 após autorização. Use para criar ou adaptar vídeos a partir de uma referência visual, não apenas resumir seu conteúdo."
---
# Vídeo por referência

Transforme a **gramática visual** de um vídeo em uma peça original para a marca do usuário. Analise o arquivo real, apresente uma direção concreta e entregue a animação quando autorizada. Não transportar conteúdo, logos, personagens, interfaces ou áudio do criador da referência.

## Vídeos NAPSE por referência

Quando a marca de destino for NAPSE e o trabalho partir de uma referência, leia [references/napse-workflow.md](references/napse-workflow.md). Esse é o processo solicitado pelo usuário: reutilizar os projetos Remotion existentes, manter duração e cortes da referência, preparar 16:9 e Reels, comparar frames da referência e da NAPSE no storyboard e seguir as regras específicas de produto e entrega. Esses padrões prevalecem sobre os padrões genéricos abaixo nesse contexto; instruções atuais e aprovações já dadas pelo usuário prevalecem sobre ambos. Não aplicar esse fluxo automaticamente a outras marcas ou a vídeos sem referência.

## Escopo e autorização

- Separe o **brief de destino** dos **metadados da referência**. Preserve duração, proporção, idioma, copy, marca, pasta e entregas explicitamente pedidos. Uma nova referência não redefine esses parâmetros. Quando não definidos, proponha valores a partir da referência e do destino, identificando-os como suposições.
- Reutilize o contexto e os assets do projeto atual. Não presumir NAPSE, outra marca, slogan, 15/33 segundos, formato vertical/horizontal, 60 fps ou silêncio em um novo projeto.
- O fluxo padrão é dirigido: estudar → guia/roteiro → frames e movimentos → revisão → animação. Se o usuário pedir só a análise, só um prompt ou só os documentos, respeite esse limite. Instruções explícitas do usuário podem alterar ou dispensar etapas.
- **“Antes de qualquer código” é mais restritivo que “antes de animar”.** Nesse caso, execute apenas os comandos de análise já autorizados e produza os documentos permitidos. Não escreva scripts, HTML, componentes nem renderers novos antes do OK; a criação de PDF não é uma exceção implícita. Use recursos de documento já disponíveis quando isso estiver autorizado. O auxiliar desta skill grava um arquivo de filtro `.ffscript`; sob uma proibição estrita de gerar qualquer código, use os comandos de análise autorizados diretamente, sem esse auxiliar.
- Apresente frames e movimentos juntos. Um “OK”, “execute” ou “crie o vídeo” após essa apresentação autoriza a produção daquele plano; não peça a mesma aprovação de novo. Uma revisão localizada solicitada pelo usuário autoriza essa alteração, sem reiniciar o processo inteiro.
- Registre a direção escolhida e as revisões no projeto. Se houver um bloqueio, conclua o material independente que puder ser revisado e explique concretamente o que falta.

## 1. Obter e estudar o vídeo real

1. Confirme a pasta de trabalho. Use `refs/` para fontes e `docs/` para a análise; preserve entregas anteriores. Ao trocar a referência, identifique a origem dos arquivos para não reutilizar um guia de outro filme por engano.
2. Para link, tente `yt-dlp`; para arquivo local, preserve o original e use uma cópia quando precisar de material de trabalho. Ler um arquivo existente sem modificá-lo não exige duplicação, sobretudo se o usuário limitou os arquivos de saída. Se a página não for reconhecida, inspecione a página e use o URL real do vídeo incorporado quando acessível. Um 403 no HTML de X não prova que o download por `yt-dlp` falhará. Não invente URLs nem contorne DRM ou controles de acesso. Se continuar indisponível, peça o arquivo e informe o limite da análise.
3. Use `ffprobe` para duração, dimensões, proporção, fps, codecs e streams de áudio. O texto da página pode descrever um vídeo diferente; prevalece o arquivo baixado.
4. Extraia frames com FFmpeg a cada **0,5 s**, começando em 0, e monte folhas de contato com nomes e tempos. Para VFR ou fps não inteiro, registre os tempos reais dos frames escolhidos; não atribua precisão inexistente. O auxiliar [scripts/inspect_reference.py](scripts/inspect_reference.py) automatiza aquisição, metadados, amostragem e folhas de contato. Consulte [references/analysis-tools.md](references/analysis-tools.md) para uso e limites.
5. Veja as folhas e os frames individuais. Inspecione amostras mais densas ou reprodução contínua perto das transições: imagens estáticas sozinhas não demonstram easing, percurso ou sincronização. Verifique se há áudio e não descreva timbre/música sem tê-lo ouvido.
6. Diferencie o que foi medido, observado e inferido. Cores amostradas de vídeo comprimido são aproximadas; família tipográfica e curvas exatas podem ser desconhecidas.

## 2. Traduzir a gramática para a marca

- Consulte o site indicado e as pastas locais antes de pedir assets. Use logo, telas e materiais oficiais reais. Registre origem e função de cada asset; preserve os arquivos originais. Não invente métricas, testemunhos, telas, preços ou promessas de produto.
- Extraia relações de composição, contraste, ritmo, continuidade, câmera, hierarquia e entrada/saída de texto. Crie conteúdo e progressão próprios; não reproduza literalmente os documentos, personagens ou a sequência narrativa de terceiros.
- A identidade da marca orienta as cores e fontes da adaptação. Descreva separadamente a paleta da referência e a paleta proposta. Preserve copy explicitamente corrigida pelo usuário.
- Quando solicitado **logo sem fundo**, primeiro verifique SVG/alpha do PNG e use a versão oficial transparente existente. Confira também se a composição adicionou uma placa atrás da marca; removê-la faz parte desse pedido. Não confundir alpha do logo com transparência do MP4 inteiro. Preserve proporção e contraste.
- O áudio da referência serve à análise, não à reutilização automática. Proponha silêncio, áudio fornecido/autorizado ou trilha original conforme o brief. Não invente batidas em um arquivo sem áudio.

## 3. Entregar pré-produção concreta

Use [references/deliverables.md](references/deliverables.md) para os campos dos documentos e do plano de movimentos.

- Escreva `docs/style-guide.md`: paleta hex, família/peso/tracking, durações e ritmo, transições, câmera, textura/grain e entrada/saída de texto. Inclua limites da identificação e escolhas da adaptação.
- Escreva `docs/shotlist.md`: cenas que cubram a duração de destino, copy, composição, assets reais, movimentos, transições, áudio e CTA. Identifique entrada, saída, direção, escala/câmera, tempo e caráter do movimento.
- Na pré-produção visual completa, mostre ao menos um **frame estático por cena distinta**, inclusive abertura e encerramento, com numeração estável para revisões. Use os assets pretendidos. Um roteiro apenas textual não substitui os frames; se o pedido atual for somente os documentos, entregue somente esses documentos e deixe a etapa visual para a continuação autorizada.
- No fluxo completo, reúna frames e movimentos em um PDF de revisão; ajuste a entrega se o usuário pedir outro formato ou somente os Markdown. Aplique a skill de PDF disponível quando usada e confira as páginas renderizadas. Rotule claramente como **pré-produção estática**, não como frames de um MP4 já existente.
- Apresente links para os dois Markdown e o PDF solicitado. Na etapa de revisão, peça comentários ou OK sobre o material concreto e respeite o limite de código definido acima. Se o usuário pediu apenas planejamento, finalize essa entrega sem implementar a animação.

## 4. Produzir o plano autorizado

- Continue do plano aprovado, incorporando as correções solicitadas. Escolha um pipeline editável adequado (por exemplo Remotion, Canvas/HTML, Skia ou ferramenta de motion disponível); não imponha uma biblioteca por hábito.
- Anime camadas, texto, recortes e relações espaciais. Não substituir motion aprovado por slideshow de frames estáticos com fades ou pan/zoom genérico.
- Em render por código, prefira uma função pura de tempo/frame: sem timers ou estado acumulado, springs calculadas pelo tempo e aleatoriedade com seed se necessária. O mesmo tempo deve reproduzir a mesma composição.
- Implemente a direção de áudio autorizada. Mantenha os textos e o CTA legíveis; não altere duração ou assets para facilitar o render sem explicitar a mudança relevante.

## 5. Verificar e entregar

- Verifique **o MP4 codificado**: duração e formato do brief, fps, codecs, presença/ausência de áudio e decodificação integral com FFmpeg. H.264/yuv420p e faststart são opções usuais para MP4 compatível; áudio AAC quando presente.
- Extraia e veja frames do arquivo final nos títulos, transições, telas e último quadro. Confira marca, transparência do asset, recortes, copy e CTA. Reproduza a sequência completa; metadados sozinhos não confirmam boa reprodução. Para som, escute a mixagem além de verificar o stream.
- Não exigir hashes iguais entre frames H.264 de uma cena parada: compressão pode mudar poucos pixels. Se necessário, verifique estabilidade dos frames sem compressão e use tolerância justificada no arquivo codificado. Não imponha esse teste quando o fechamento prevê movimento.
- Entregue o MP4, fonte editável com assets necessários e, no fluxo completo solicitado, PDF com frames **extraídos desse MP4** e ZIP editável. Preserve o PDF de revisão como histórico. Identifique fontes, dependências e comando de reprodução do projeto.
- Se gerar ZIP, exclua caches/dependências e referências pesadas desnecessárias; confira CRC e que os arquivos finais correspondem aos verificados. Não afirmar render, playback, áudio ou pacote verificados sem evidência de cada etapa. Diga claramente se a entrega ainda for só pré-produção.

## Método resumido (pipeline e lógica do storyboard)

Pipeline: **Referência** (duração, cortes, movimentos, transições) → **Roteiro** (cenas adaptadas à NAPSE, recursos e mascotes) → **Assets** (logos, personagens, prints, elementos gráficos) → **Remotion** (cenas em React/TypeScript, animação por frames) → **Animação** (interpolação, câmera, entradas e saídas sincronizadas) → **Renderização** (MP4 vertical e horizontal quando previstos) → **Revisão** (cenas, textos, duração, qualidade visual) → **Entrega** (vídeos finais + projeto editável).

Lógica: pegar um vídeo que já funciona, **desmontar o ritmo** e remontar com a marca e o produto.

1. **Escolher a referência.** Lançamento de 30 a 40 s no estilo desejado (ex.: Mercury Payroll, Infisical).
2. **Desmontar.** Um frame a cada 0,5 s (0,2 s nas transições); para cada cena, anotar tempo, o que aparece, texto, movimento e corte.
3. **Achar o esqueleto.** Ex. Infisical: problema → virada → marca → produto → chamada para ação.
4. **Traduzir cena por cena.** Manter função e tempo, trocar o conteúdo. Ex.: uma palavra-chave sobre segurança vira "Você não estudou dez anos para viver de plantão."
5. **Aplicar a identidade.** Logo, cores, fontes, mascotes e telas reais do app.
6. **Animar em código (Remotion).** Cada cena é um componente com início e duração em frames (a 30 fps, 2 s = 60 frames).
7. **Sincronizar o som.** Definir o BPM e encaixar os cortes na batida (a 128 BPM, uma batida a cada 0,469 s).
8. **Renderizar e revisar.** Exportar 16:9 e 9:16, assistir, ajustar tempo e texto, exportar de novo.

**Regra principal:** copiar **a estrutura e o ritmo**, nunca as imagens, a música, os textos ou a marca da referência.

Pedido curto para o próximo vídeo:

> Desmonte este vídeo cena por cena (tempo, visual, texto, movimento, corte). Depois monte um storyboard para a NAPSE com o mesmo ritmo, sobre [função do app]. Só programe em Remotion depois que eu aprovar.

## Invocação

```text
$video-reference
Referência: [link ou arquivo de vídeo]
Marca e site: [nome e URL]
Objetivo: [mensagem da nova peça]
Formato e duração: [proporção e segundos]
Use meus assets reais. Primeiro entregue guia, roteiro e PDF com frames e movimentos; aguarde meu OK antes de escrever código de animação.
```

## Observações desta versão

- Os auxiliares `scripts/inspect_reference.py`, `references/analysis-tools.md` e `references/deliverables.md` ainda não foram anexados. Até lá, rode os comandos `ffprobe`/`ffmpeg` diretamente (amostragem a cada 0,5 s e folhas de contato) e use os campos descritos na seção 3.
- Cor da NAPSE: o guia NAPSE cita o roxo `#774D93` do gestao.napse.app, mas a Identidade Visual v3 aprovada usa `#6B3FF0`. Confirme com o usuário qual usar antes de produzir.
