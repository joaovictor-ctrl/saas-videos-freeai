# Manual Oficial do Cursor NAPSE

Versão 1.0 · 24/12/2026 · Aprovado pelo João ("Prefeito ambos"): as duas variantes são oficiais.

Este manual vale para pessoas e para os agentes que montam vídeos da NAPSE em Remotion. Ele descreve o pacote final do cursor. **Nada deste pacote foi enviado ao projeto Remotion Videos ainda**; o envio depende da confirmação do João.

## 1. Visão geral

| Variante (`variant`) | Nome | Papel |
|---|---|---|
| `glass` (padrão) | Opção A · Vidro Fosco (#4) Multicolor | **Cursor principal**: navegação, interface do sistema, agenda e consultas. |
| `reticle` | Opção B · 4 + 6 (Vidro + Mira) Multicolor | **Cursor de precisão**: foco, dados, gráficos, zoom e callouts. |

As duas são de vidro fosco translúcido, com o **esfumado roxo na ponta** e o mesmo esfumado repetido no corpo em **azul, verde e dourado** das pétalas oficiais da NAPSE. Cada variante tem três estados: `default` (seta/dardo), `hover` (mãozinha, sobre botões e links) e `click` (pressionado, com anéis ou retícula).

Versões por fundo: `light` (sobre fundo claro) e `dark` (sobre fundo escuro). A diferença está no contorno (escuro no fundo claro, branco no fundo escuro) e no tom das cores do esfumado.

## 2. Paleta oficial do esfumado

Fonte: `napse-petalas.svg` (pétalas extraídas do SVG oficial da NAPSE, com os gradientes originais). O roxo da ponta é o mesmo esfumado roxo do vidro fosco #4 aprovado.

| Área | Cor | Fundo claro | Fundo escuro | Origem |
|---|---|---|---|---|
| Ponta | Roxo do cursor | `#6B3FF0` | `#6B3FF0` | Esfumado roxo do #4 (Napse Purple do manual de identidade) |
| Corpo | Azul | `#2C5F9E` | `#46B1D8` | Pétala azul `#46B1D8 → #2C5F9E` |
| Corpo | Verde | `#72B339` | `#B7D75C` | Pétala verde `#B7D75C → #72B339` |
| Corpo | Dourado | `#D4902F` | `#EECF66` | Pétala dourada `#EECF66 → #D4902F` |
| (referência) | Pétala roxa | `#B75AB5 → #633884` | — | Pétala roxa do logo; não é usada no esfumado da ponta |

Posição das cores:

- **glass · seta:** roxo na ponta, azul na asa direita, verde na base esquerda, dourado na cauda.
- **reticle · dardo:** roxo na ponta, azul na ponta direita, dourado no centro, verde na base.
- **mãozinha (hover), nas duas variantes:** roxo na ponta do dedo indicador, azul nos dedos, verde na palma esquerda, dourado na palma direita. A variante `reticle` acrescenta um pequeno arco de mira acima do dedo.

Contornos: seta glass `#1F2937` (claro) / `#FFFFFF` (escuro); dardo reticle `#3B1F9E` (claro) / `#FFFFFF` (escuro); mãozinha `#1F2937` (claro) / `#FFFFFF` (escuro).

## 3. Anatomia e hotspots

Todos os SVGs usam o viewBox **`-16 -16 64 64`** (64 unidades de lado, com margem para anéis e retícula). O `size` do componente é o lado desse quadrado em px.

O hotspot é a ponta externa real que deve cair no ponto clicado `(x, y)`.

| Variante | Estado | Hotspot (x, y) no SVG | Fração do lado (0–1) |
|---|---|---|---|
| glass | default | (4.2, 4.3) | (0.3156, 0.3172) |
| glass | hover (mão) | (13.6, 3.9) | (0.4625, 0.3109) |
| glass | click | (4.2, 4.3) | (0.3156, 0.3172) |
| reticle | default | (4.9, 4.9) | (0.3266, 0.3266) |
| reticle | hover (mão) | (13.6, 3.9) | (0.4625, 0.3109) |
| reticle | click | (4.9, 4.9) | (0.3266, 0.3266) |

Fração = (coordenada + 16) / 64. Use a fração se for posicionar o SVG como imagem (`<Img>`): `left = x - fraçãoX × largura`.

O componente `<NapseCursor />` já faz esse alinhamento: a prop `x`/`y` (ou cada waypoint) é o ponto onde a ponta fica.

## 4. Tamanhos recomendados

| Uso | `size` | Observação |
|---|---|---|
| Padrão em 1920×1080 e 1080×1920 | **44 px** | Tamanho de referência do pacote |
| Mínimo | 32 px | Abaixo disso o esfumado e a mãozinha perdem leitura |
| Máximo usual | 72 px | Acima disso, só para close/destaque |
| Inspeção / detalhe | até 180 px | Pranchas e closes |

Em 4K (3840×2160), dobre os valores (padrão 88 px).

## 5. Intensidade do esfumado

| `intensity` | Uso |
|---|---|
| `subtle` | Esfumado mais leve; fundos muito carregados ou coloridos |
| **`balanced` (padrão)** | **Intensidade intermediária aprovada** |
| `vivid` | Esfumado mais vivo; closes e fundos neutros |

Os SVGs do pacote estão em `balanced`.

## 6. Animação no Remotion

- **Movimento:** `waypoints` interpola a posição com ease-in-out cúbico entre pontos. A ponta passa exatamente por cada `(x, y)`.
- **Hover:** defina `state: "hover"` num waypoint ao chegar sobre botão ou link; volte com `state: "default"`. (`variant: "pointer"` do pacote anterior continua aceito como sinônimo de hover.)
- **Clique:** `click: true` num waypoint, ou a prop `clicking` (a partir de `clickAtFrame`). O cursor encolhe ~8% em torno da ponta em ~0,1 s e volta com spring. Na `glass`, dois anéis roxos saem do hotspot e somem; na `reticle`, a retícula segmentada fecha sobre a ponta. Duração padrão ~0,6 s (`clickDurationInFrames`). Tudo é calculado pelo frame: o resultado é determinístico.
- **Estado `click` fixo:** `state="click"` mostra o quadro pressionado com os anéis/retícula dos SVGs, sem animação.

## 7. Regras de uso

**Faça**
- Use `glass` como cursor padrão; use `reticle` quando a cena fala de precisão, foco, dados, zoom ou aponta um detalhe (callout).
- Escolha `theme` conforme o fundo atrás do cursor: `light` em fundo claro, `dark` em fundo escuro.
- Mantenha a ponta (hotspot) exatamente sobre o alvo do clique.
- Use 44 px em 1080p e `balanced`, salvo motivo para mudar.
- Mantenha as cores e posições do esfumado como estão no pacote.

**Evite**
- Trocar as cores do esfumado, reordenar as pétalas ou pintar o cursor de uma cor só.
- Usar a versão `light` sobre fundo escuro (ou o contrário): o contorno perde contraste.
- Cursores menores que 32 px ou anéis de clique cortados pela borda do quadro.
- Misturar com o cursor roxo antigo do primeiro pacote (`svg/`) na mesma peça.
- Mostrar dados reais de pacientes; use pessoas fictícias e dados demonstrativos.

## 8. Exemplo rápido

```tsx
import { AbsoluteFill } from "remotion";
import { NapseCursor } from "./components/NapseCursor";

export const Cena = () => (
  <AbsoluteFill style={{ background: "#F7F5FA" }}>
    {/* cursor principal, com trajeto, hover no botão e clique */}
    <NapseCursor
      variant="glass"
      theme="light"
      size={44}
      waypoints={[
        { frame: 0, x: 220, y: 640 },
        { frame: 30, x: 960, y: 520, state: "hover" },
        { frame: 42, x: 960, y: 520, click: true },
        { frame: 80, x: 1300, y: 300, state: "default" },
      ]}
    />
    {/* cursor de precisão sobre um gráfico, em fundo escuro */}
    <NapseCursor variant="reticle" theme="dark" size={44} x={1400} y={300} clicking clickAtFrame={50} />
  </AbsoluteFill>
);
```

## 9. Arquivos do pacote

| Arquivo | Conteúdo |
|---|---|
| `svgs/napse-cursor-glass-{default,hover,click}-{light,dark}.svg` | Variante glass, intensidade balanced |
| `svgs/napse-cursor-reticle-{default,hover,click}-{light,dark}.svg` | Variante reticle, intensidade balanced |
| `NapseCursor.tsx` | Componente React/Remotion com as duas variantes |
| `NAPSE_CURSOR_MANUAL.md` / `.pdf` | Este manual |
| `README.md` | Índice do pacote |
| `napse-cursor-esfumado-cores-preview.png` | Prévia aprovada pelo João |

Os SVGs antigos em `svg/` (cursor roxo inicial) foram mantidos só como histórico.
