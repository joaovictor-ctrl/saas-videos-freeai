import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { NapseCursor, type NapseCursorWaypoint } from "./NapseCursor";
import { theme } from "./theme";

type Props = {
  /** Caminho dentro de public/, ex.: napseAssets.prints.boasVindasOtto */
  src: string;
  width: number;
  /** Proporção largura/altura da imagem (padrão dos prints do walkthrough ≈ 2,11). */
  aspect?: number;
  delay?: number;
  /** Trajeto do cursor oficial, em pixels relativos ao cartão. Omita para não mostrar cursor. */
  cursorWaypoints?: NapseCursorWaypoint[];
  cursorSize?: number;
};

/**
 * Print real da tela da NAPSE dentro de um cartão com sombra, com entrada suave
 * e, opcionalmente, o cursor oficial NAPSE animado por cima.
 */
export const ScreenshotCard: React.FC<Props> = ({
  src,
  width,
  aspect = 1915 / 907,
  delay = 0,
  cursorWaypoints,
  cursorSize = 64,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - delay, fps, config: { damping: 16, stiffness: 90 } });
  const height = width / aspect;
  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius: 28,
        overflow: "hidden",
        border: `1px solid ${theme.cardBorder}`,
        boxShadow: "0 40px 120px rgba(0,0,0,0.55)",
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [70, 0])}px) scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
        background: "#fff",
      }}
    >
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      {cursorWaypoints ? (
        <NapseCursor variant="glass" theme="light" size={cursorSize} waypoints={cursorWaypoints} idPrefix="shot-cursor" />
      ) : null}
    </div>
  );
};

/** Logo NAPSE (versão para fundo escuro) com fade/slide. */
export const NapseLogo: React.FC<{ width: number; src: string; delay?: number }> = ({ width, src, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 16 } });
  return (
    <Img
      src={staticFile(src)}
      style={{
        width,
        height: "auto",
        opacity: s,
        transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
      }}
    />
  );
};
