import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * NapseCursor — cursor oficial da NAPSE para vídeos em Remotion (pacote final, dez/2026).
 *
 * Duas variantes aprovadas pelo João em 24/12/2026:
 * - "glass"   → Opção A · Vidro Fosco (#4) Multicolor: seta fina de vidro fosco. Cursor principal
 *               de navegação, interface e consultas.
 * - "reticle" → Opção B · 4 + 6 (Vidro + Mira) Multicolor: dardo de vidro. Cursor de precisão,
 *               foco, dados, zoom e callouts.
 *
 * Esfumado: roxo na ponta (#6B3FF0) + azul, verde e dourado das pétalas oficiais (napse-petalas.svg).
 *
 * Sistema de coordenadas: viewBox "-16 -16 64 64" (igual aos SVGs em svgs/).
 * Hotspots (coordenadas do SVG): ver NAPSE_CURSOR_HOTSPOTS.
 */

export type NapseCursorVariant = "glass" | "reticle";
export type NapseCursorTheme = "light" | "dark";
export type NapseCursorState = "default" | "hover" | "click";
export type NapseCursorIntensity = "subtle" | "balanced" | "vivid";

export const NAPSE_CURSOR_COLORS = {
  tipPurple: "#6B3FF0",
  tipPurpleDark: "#8B5CF6",
  petalBlue: { light: "#2C5F9E", dark: "#46B1D8" },
  petalGreen: { light: "#72B339", dark: "#B7D75C" },
  petalGold: { light: "#D4902F", dark: "#EECF66" },
  petalPurple: { from: "#B75AB5", to: "#633884" },
  ink: "#1F2937",
  white: "#FFFFFF",
} as const;

export const NAPSE_CURSOR_VIEWBOX = { x: -16, y: -16, size: 64 } as const;

/** Hotspot em coordenadas do SVG (viewBox -16 -16 64 64): ponta externa real de cada estado. */
export const NAPSE_CURSOR_HOTSPOTS: Record<NapseCursorVariant, Record<NapseCursorState, [number, number]>> = {
  glass: { default: [4.2, 4.3], hover: [13.6, 3.9], click: [4.2, 4.3] },
  reticle: { default: [4.9, 4.9], hover: [13.6, 3.9], click: [4.9, 4.9] },
};

/** Hotspot como fração do lado renderizado (0–1), útil para posicionar <Img> com os SVGs. */
export function napseCursorHotspotFraction(variant: NapseCursorVariant, state: NapseCursorState): [number, number] {
  const [hx, hy] = NAPSE_CURSOR_HOTSPOTS[variant][state];
  return [(hx - NAPSE_CURSOR_VIEWBOX.x) / NAPSE_CURSOR_VIEWBOX.size,
    (hy - NAPSE_CURSOR_VIEWBOX.y) / NAPSE_CURSOR_VIEWBOX.size];
}

const INTENSITY: Record<NapseCursorIntensity, { tipL: number; tipD: number; cL: number; cD: number; blur: number }> = {
  subtle: { tipL: 0.5, tipD: 0.64, cL: 0.4, cD: 0.52, blur: 1.7 },
  balanced: { tipL: 0.62, tipD: 0.76, cL: 0.66, cD: 0.78, blur: 1.5 },
  vivid: { tipL: 0.72, tipD: 0.86, cL: 0.88, cD: 0.96, blur: 1.3 },
};

type WaypointState = NapseCursorState | "pointer" | "normal";

export type NapseCursorWaypoint = {
  /** Frame (relativo à composição ou à Sequence em que o componente está). */
  frame: number;
  x: number;
  y: number;
  /** Dispara a animação de clique neste frame. */
  click?: boolean;
  /** Estado a partir deste waypoint (mantém até o próximo que definir). "pointer" = "hover" (compatibilidade). */
  state?: WaypointState;
  /** @deprecated use state: "hover". Mantido para compatibilidade com o pacote anterior. */
  variant?: "default" | "pointer";
  badge?: string;
  badgeColor?: string;
};

export type NapseCursorProps = {
  /** Variante visual. Padrão "glass". */
  variant?: NapseCursorVariant;
  /** Fundo em que o cursor aparece. Padrão "light". */
  theme?: NapseCursorTheme;
  /** Estado fixo (ignorado quando um waypoint define estado). Padrão "default". */
  state?: NapseCursorState;
  /** Intensidade do esfumado. Padrão "balanced" (a aprovada). */
  intensity?: NapseCursorIntensity;
  /** Lado do cursor em px (o lado do viewBox de 64 unidades). Padrão 44. */
  size?: number;
  /** Liga a animação de clique (pressão + anéis) a partir de clickAtFrame. */
  clicking?: boolean;
  /** Frame em que o clique de `clicking` começa. Padrão 0. */
  clickAtFrame?: number;
  /** Posição fixa do hotspot, quando não há waypoints. */
  x?: number;
  y?: number;
  /** Trajeto animado. A ponta (hotspot) cai exatamente em (x, y). */
  waypoints?: NapseCursorWaypoint[];
  /** Prefixo fixo para os ids de <defs>. Sem ele, usa React.useId(). */
  idPrefix?: string;
  clickDurationInFrames?: number;
  rippleColor?: string;
  badgeFontFamily?: string;
  opacity?: number;
  style?: React.CSSProperties;
};

const GLASS_ARROW =
  "M5.55 4.75A0.75 0.75 0 0 0 4.25 5.25L4.25 27.6A1.1 1.1 0 0 0 6.1 28.4L9.55 25.05A0.9 0.9 0 0 1 10.95 25.3L13.75 31.4A1.1 1.1 0 0 0 15.2 31.95L16.95 31.15A1.1 1.1 0 0 0 17.5 29.7L14.75 23.7A0.9 0.9 0 0 1 15.55 22.4L20.35 22.4A1.0 1.0 0 0 0 21.05 20.65Z";
const DART =
  "M6.2 5.48A0.7 0.7 0 0 0 5.08 6.19L9.6 24.72A1.1 1.1 0 0 0 11.59 25.06L14.35 20.79A1.0 1.0 0 0 1 15.05 20.34L20.85 19.55A1.1 1.1 0 0 0 21.39 17.6Z";
const HAND_PALM = "M11.4 24.5H30.8V31.2C30.8 35.4 28.2 38.6 24.4 38.6H18.2C14.6 38.6 12.2 36.4 11.4 33.2Z";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const f2 = (v: number) => Number(v.toFixed(2));

const HandShapes: React.FC<{ color: string; opacity: number; extra: number }> = ({ color, opacity, extra }) => (
  <g fill={color} fillOpacity={opacity} stroke={color} strokeOpacity={opacity} strokeLinecap="round" strokeLinejoin="round">
    <g>
      <path d="M13.6 7.4V25" strokeWidth={4.4 + extra} />
      <g strokeWidth={4.2 + extra}>
        <path d="M18.9 19.2V26" />
        <path d="M23.9 20.4V26.5" />
        <path d="M28.6 22.2V27.5" />
        <path d="M12.2 27.2L7.6 22.6" />
      </g>
    </g>
    <path d={HAND_PALM} strokeWidth={extra > 0 ? 2 + extra : 0} strokeLinejoin="round" />
  </g>
);

/** Posição interpolada com ease-in-out cúbico entre waypoints consecutivos. */
export function napseCursorPositionAt(waypoints: NapseCursorWaypoint[], frame: number) {
  const wp = [...waypoints].sort((a, b) => a.frame - b.frame);
  if (wp.length === 0) return { x: 0, y: 0 };
  if (frame <= wp[0].frame) return { x: wp[0].x, y: wp[0].y };
  const last = wp[wp.length - 1];
  if (frame >= last.frame) return { x: last.x, y: last.y };
  for (let i = 0; i < wp.length - 1; i++) {
    const a = wp[i];
    const b = wp[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      if (b.frame === a.frame) return { x: b.x, y: b.y };
      return {
        x: interpolate(frame, [a.frame, b.frame], [a.x, b.x], { easing: Easing.inOut(Easing.cubic) }),
        y: interpolate(frame, [a.frame, b.frame], [a.y, b.y], { easing: Easing.inOut(Easing.cubic) }),
      };
    }
  }
  return { x: last.x, y: last.y };
}

const normState = (s?: WaypointState, v?: "default" | "pointer"): NapseCursorState | undefined => {
  if (s === "pointer" || v === "pointer") return "hover";
  if (s === "normal") return "default";
  if (s) return s;
  return undefined;
};

function stateAt(waypoints: NapseCursorWaypoint[], frame: number, fallback: NapseCursorState) {
  const wp = [...waypoints].sort((a, b) => a.frame - b.frame);
  let state: NapseCursorState = normState(wp[0]?.state, wp[0]?.variant) ?? fallback;
  let badge: string | undefined = wp[0]?.badge;
  let badgeColor: string | undefined = wp[0]?.badgeColor;
  for (const w of wp) {
    if (w.frame > frame) break;
    const s = normState(w.state, w.variant);
    if (s) state = s;
    if (w.badge !== undefined) badge = w.badge;
    if (w.badgeColor !== undefined) badgeColor = w.badgeColor;
  }
  return { state, badge, badgeColor };
}

type HazeSpot = { cx: number; cy: number; r: number; color: "blue" | "green" | "gold"; w: number };

const GlassDefs: React.FC<{ uid: string; dark: boolean; inten: NapseCursorIntensity; tip: number; spots: HazeSpot[]; boost?: number; shadow: [number, number, number] }> = ({
  uid, dark, inten, tip, spots, boost = 1, shadow,
}) => {
  const k = INTENSITY[inten];
  const tipOp = dark ? k.tipD : k.tipL;
  return (
    <>
      <filter id={uid + "-sh"} x="-60%" y="-60%" width="220%" height="230%" colorInterpolationFilters="sRGB">
        <feDropShadow dx="0" dy={shadow[1]} stdDeviation={shadow[2]} floodColor="#0B1020" floodOpacity={shadow[0]} />
      </filter>
      <filter id={uid + "-blm"} x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation={k.blur} />
      </filter>
      <radialGradient id={uid + "-tip"}>
        <stop offset="0" stopColor="#6B3FF0" stopOpacity={f2(tip * tipOp)} />
        <stop offset="0.55" stopColor="#6B3FF0" stopOpacity={f2(tip * tipOp * 0.55)} />
        <stop offset="1" stopColor="#6B3FF0" stopOpacity={0} />
      </radialGradient>
      {spots.map((s, i) => {
        const c =
          s.color === "blue" ? (dark ? "#46B1D8" : "#2C5F9E") : s.color === "green" ? (dark ? "#B7D75C" : "#72B339") : dark ? "#EECF66" : "#D4902F";
        const op = Math.min(1, (dark ? k.cD : k.cL) * s.w * (dark ? 1 : boost));
        return (
          <radialGradient key={i} id={uid + "-hz" + i}>
            <stop offset="0" stopColor={c} stopOpacity={f2(op)} />
            <stop offset="0.55" stopColor={c} stopOpacity={f2(op * 0.62)} />
            <stop offset="1" stopColor={c} stopOpacity={0} />
          </radialGradient>
        );
      })}
    </>
  );
};

const Hazes: React.FC<{ uid: string; tipAt: [number, number, number]; spots: HazeSpot[] }> = ({ uid, tipAt, spots }) => (
  <>
    <g filter={"url(#" + uid + "-blm)"}>
      <circle cx={tipAt[0]} cy={tipAt[1]} r={tipAt[2]} fill={"url(#" + uid + "-tip)"} />
    </g>
    <g filter={"url(#" + uid + "-blm)"}>
      {spots.map((s, i) => (
        <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill={"url(#" + uid + "-hz" + i + ")"} />
      ))}
    </g>
  </>
);

const ARROW_SPOTS: HazeSpot[] = [
  { cx: 17.6, cy: 21.0, r: 6.0, color: "blue", w: 1.0 },
  { cx: 6.8, cy: 23.6, r: 6.2, color: "green", w: 0.95 },
  { cx: 14.8, cy: 29.2, r: 5.2, color: "gold", w: 1.0 },
];
const HAND_SPOTS: HazeSpot[] = [
  { cx: 25.0, cy: 19.5, r: 7.0, color: "blue", w: 1.35 },
  { cx: 14.5, cy: 31.0, r: 7.5, color: "green", w: 1.3 },
  { cx: 27.5, cy: 34.5, r: 7.0, color: "gold", w: 1.4 },
];
const DART_SPOTS: HazeSpot[] = [
  { cx: 19.4, cy: 18.7, r: 5.0, color: "blue", w: 1.3 },
  { cx: 10.3, cy: 22.6, r: 4.8, color: "green", w: 1.25 },
  { cx: 14.3, cy: 19.6, r: 4.0, color: "gold", w: 1.3 },
];

const GlassArrow: React.FC<{ uid: string; dark: boolean; inten: NapseCursorIntensity }> = ({ uid, dark, inten }) => {
  const P = GLASS_ARROW;
  return (
    <>
      <g filter={"url(#" + uid + "-sh)"}>
        <path d={P} fill={"url(#" + uid + "-g)"} />
      </g>
      <g clipPath={"url(#" + uid + "-cp)"}>
        <Hazes uid={uid} tipAt={[7.2, 8.6, 6.2]} spots={ARROW_SPOTS} />
      </g>
      <g clipPath={"url(#" + uid + "-cp)"}>
        <path d={P} fill="none" stroke="#FFFFFF" strokeOpacity={0.9} strokeWidth={1.6} strokeLinejoin="round" transform="translate(0.6 0.6)" />
      </g>
      <path d={P} fill="none" stroke={dark ? "#FFFFFF" : "#1F2937"} strokeOpacity={dark ? 0.9 : 0.85} strokeWidth={1.0} strokeLinejoin="round" />
      <path d="M6.4 9.6 L6.4 21.5" stroke="#FFFFFF" strokeOpacity={0.9} strokeWidth={0.9} strokeLinecap="round" />
    </>
  );
};

const GlassDart: React.FC<{ uid: string; dark: boolean }> = ({ uid, dark }) => {
  const P = DART;
  return (
    <>
      <g filter={"url(#" + uid + "-sh)"}>
        <path d={P} fill={"url(#" + uid + "-b)"} />
      </g>
      <g clipPath={"url(#" + uid + "-cp)"}>
        <Hazes uid={uid} tipAt={[6.8, 7.6, 5.0]} spots={DART_SPOTS} />
      </g>
      <g clipPath={"url(#" + uid + "-cp)"}>
        <path d="M6.9 8.6 L10.3 22.4" stroke="#FFFFFF" strokeOpacity={0.9} strokeWidth={0.8} strokeLinecap="round" />
      </g>
      <g clipPath={"url(#" + uid + "-cp)"}>
        <path d={P} fill="none" stroke="#FFFFFF" strokeOpacity={0.9} strokeWidth={1.1} strokeLinejoin="round" />
      </g>
      <path d={P} fill="none" stroke={dark ? "#FFFFFF" : "#3B1F9E"} strokeOpacity={dark ? 0.92 : 0.9} strokeWidth={1.3} strokeLinejoin="round" />
    </>
  );
};

const GlassHand: React.FC<{ uid: string; dark: boolean }> = ({ uid, dark }) => {
  const rim = dark ? "#FFFFFF" : "#1F2937";
  const base = dark ? "#D9D3F0" : "#F4F2FA";
  const sep = dark ? "#FFFFFF" : "#374151";
  return (
    <g transform="translate(0 -0.19)">
      <g filter={"url(#" + uid + "-sh)"}>
        <HandShapes color={rim} opacity={0.95} extra={2.4} />
      </g>
      <HandShapes color={base} opacity={dark ? 0.86 : 0.97} extra={0} />
      <g mask={"url(#" + uid + "-mk)"}>
        <Hazes uid={uid} tipAt={[13.6, 9.5, 6.0]} spots={HAND_SPOTS} />
        <path d="M13.6 9.6V17.0" stroke="#FFFFFF" strokeOpacity={0.95} strokeWidth={0.9} strokeLinecap="round" />
      </g>
      <g mask={"url(#" + uid + "-mk)"} stroke={sep} strokeOpacity={dark ? 0.55 : 0.45} strokeWidth={0.7} strokeLinecap="round">
        <path d="M16.9 21.2V26.6" />
        <path d="M21.9 21.6V27.0" />
        <path d="M26.6 22.6V27.6" />
      </g>
    </g>
  );
};

export const NapseCursor: React.FC<NapseCursorProps> = ({
  variant = "glass",
  theme = "light",
  state: stateProp = "default",
  intensity = "balanced",
  size = 44,
  clicking = false,
  clickAtFrame = 0,
  x = 0,
  y = 0,
  waypoints,
  idPrefix,
  clickDurationInFrames,
  rippleColor,
  badgeFontFamily = "Inter, 'DM Sans', system-ui, sans-serif",
  opacity = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const reactId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const uid = (idPrefix ?? "napse-cursor") + "-" + reactId;
  const dark = theme === "dark";

  const hasPath = !!waypoints && waypoints.length > 0;
  const pos = hasPath ? napseCursorPositionAt(waypoints!, frame) : { x, y };
  const st = hasPath ? stateAt(waypoints!, frame, stateProp) : { state: stateProp, badge: undefined as string | undefined, badgeColor: undefined as string | undefined };
  const state = st.state;
  const hover = state === "hover";

  // Clique: o mais recente já iniciado dentro da janela.
  const clickDur = clickDurationInFrames ?? Math.round(fps * 0.6);
  const starts: number[] = [];
  if (hasPath) for (const w of waypoints!) if (w.click) starts.push(w.frame);
  if (clicking) starts.push(clickAtFrame);
  const activeStarts = starts.filter((s) => frame >= s && frame <= s + clickDur);
  const active = activeStarts.length ? Math.max(...activeStarts) : undefined;
  const t = active !== undefined ? frame - active : 0;
  const pressFrames = Math.max(2, Math.round(fps * 0.1));

  let press = 0;
  if (active !== undefined) {
    if (t <= pressFrames) {
      press = interpolate(t, [0, pressFrames], [0, 1], { easing: Easing.out(Easing.quad), extrapolateRight: "clamp" });
    } else {
      press = 1 - spring({ frame: t - pressFrames, fps, config: { damping: 12, stiffness: 180, mass: 0.6 } });
    }
  }
  const pressed = state === "click" || active !== undefined;
  const scale = active !== undefined ? 1 - 0.08 * press : state === "click" ? 0.92 : 1;

  const rippleT = active !== undefined ? clamp(t / clickDur, 0, 1) : 0;
  const ring = rippleColor ?? (dark ? "#8B5CF6" : "#6B3FF0");

  const [hx, hy] = NAPSE_CURSOR_HOTSPOTS[variant][hover ? "hover" : "default"];
  const unit = size / NAPSE_CURSOR_VIEWBOX.size;

  const isHand = hover;
  const shadow: [number, number, number] = isHand
    ? [dark ? 0.42 : 0.22, 1.6, 1.8]
    : variant === "glass"
      ? [dark ? 0.4 : 0.2, 1.6, 1.8]
      : [dark ? 0.45 : 0.16, 1.2, 1.4];

  // Anéis estáticos do estado "click" (iguais aos SVGs), quando não há animação ativa.
  const staticClick = state === "click" && active === undefined;
  const tipC: [number, number] = variant === "glass" ? [5, 4.7] : [5.0, 4.8];

  return (
    <div style={{ position: "absolute", left: pos.x, top: pos.y, width: 0, height: 0, opacity, pointerEvents: "none", ...style }}>
      <svg
        width={size}
        height={size}
        viewBox="-16 -16 64 64"
        fill="none"
        style={{ position: "absolute", left: -(hx + 16) * unit, top: -(hy + 16) * unit, overflow: "visible" }}
      >
        <defs>
          {isHand ? (
            <>
              <GlassDefs uid={uid} dark={dark} inten={intensity} tip={1} spots={HAND_SPOTS} shadow={shadow} />
              <mask id={uid + "-mk"} maskUnits="userSpaceOnUse" x={-16} y={-16} width={64} height={64}>
                <HandShapes color="#FFFFFF" opacity={1} extra={0} />
              </mask>
            </>
          ) : variant === "glass" ? (
            <>
              <GlassDefs uid={uid} dark={dark} inten={intensity} tip={1} spots={ARROW_SPOTS} shadow={shadow} />
              <linearGradient id={uid + "-g"} gradientUnits="userSpaceOnUse" x1="4" y1="4" x2="24" y2="36">
                <stop offset="0" stopColor="#FFFFFF" stopOpacity={dark ? 0.4 : 0.5} />
                <stop offset="1" stopColor="#EDE7FF" stopOpacity={dark ? 0.22 : 0.34} />
              </linearGradient>
              <clipPath id={uid + "-cp"}>
                <path d={GLASS_ARROW} />
              </clipPath>
            </>
          ) : (
            <>
              <GlassDefs uid={uid} dark={dark} inten={intensity} tip={1} spots={DART_SPOTS} boost={1.15} shadow={shadow} />
              <linearGradient id={uid + "-b"} gradientUnits="userSpaceOnUse" x1="5" y1="4" x2="22" y2="26">
                <stop offset="0" stopColor="#FFFFFF" stopOpacity={dark ? 0.7 : 0.78} />
                <stop offset="1" stopColor="#ECE6FF" stopOpacity={dark ? 0.5 : 0.62} />
              </linearGradient>
              <clipPath id={uid + "-cp"}>
                <path d={DART} />
              </clipPath>
            </>
          )}
        </defs>

        {/* Estado click estático: anéis iguais aos SVGs */}
        {staticClick && !isHand ? (
          variant === "glass" ? (
            <g>
              <circle cx={tipC[0]} cy={tipC[1]} r={8.6} fill="#6B3FF0" fillOpacity={0.12} />
              <circle cx={tipC[0]} cy={tipC[1]} r={8.6} fill="none" stroke="#6B3FF0" strokeWidth={1.4} />
              <circle cx={tipC[0]} cy={tipC[1]} r={12.6} fill="none" stroke="#6B3FF0" strokeWidth={0.9} strokeOpacity={0.38} />
            </g>
          ) : (
            <g>
              <circle cx={5.0} cy={4.8} r={9.4} fill="none" stroke={dark ? "#8B5CF6" : "#6B3FF0"} strokeWidth={1.25} strokeOpacity={0.9} strokeDasharray="10.3 4.46" strokeLinecap="round" transform="rotate(-45 5 4.8)" />
              <circle cx={5.0} cy={4.8} r={13.4} fill="none" stroke="#6B3FF0" strokeWidth={0.8} strokeOpacity={0.28} />
              <circle cx={5.0} cy={4.8} r={16.6} fill="none" stroke="#6B3FF0" strokeWidth={0.8} strokeOpacity={0.35} />
            </g>
          )
        ) : null}

        {/* Clique animado: anéis (glass) ou retícula que fecha (reticle), centrados no hotspot */}
        {active !== undefined && !isHand ? (
          <g>
            {[0, 0.18].map((delay, i) => {
              const p = clamp((rippleT - delay) / (1 - delay), 0, 1);
              const e = Easing.out(Easing.cubic)(p);
              if (p <= 0) return null;
              if (variant === "reticle") {
                const r = 16 - e * 6.6 + i * 3.2;
                return (
                  <circle key={i} cx={hx} cy={hy} r={r} fill="none" stroke={ring} strokeWidth={i ? 0.8 : 1.25} strokeOpacity={(i ? 0.35 : 0.9) * (0.35 + 0.65 * (1 - e * 0.3))} strokeDasharray={i ? undefined : "10.3 4.46"} strokeLinecap="round" transform={"rotate(" + (-45 + e * 30) + " " + hx + " " + hy + ")"} opacity={1 - e * 0.55} />
                );
              }
              const r = 4 + e * 11 + i * 3;
              return <circle key={i} cx={hx} cy={hy} r={r} fill="none" stroke={ring} strokeWidth={i ? 0.9 : 1.4} opacity={(1 - e) * (i ? 0.5 : 0.9)} />;
            })}
          </g>
        ) : null}

        <g transform={"translate(" + hx + " " + hy + ") scale(" + scale + ") translate(" + -hx + " " + -hy + ")"}>
          {isHand ? (
            <>
              {variant === "reticle" ? (
                <g transform="translate(0 -0.19)">
                  <circle cx={13.6} cy={4.6} r={5.2} fill="none" stroke={dark ? "#8B5CF6" : "#6B3FF0"} strokeWidth={1.1} strokeOpacity={0.75} strokeDasharray="5.6 2.6" transform="rotate(-45 13.6 4.6)" />
                </g>
              ) : null}
              <GlassHand uid={uid} dark={dark} />
            </>
          ) : variant === "glass" ? (
            <GlassArrow uid={uid} dark={dark} inten={intensity} />
          ) : (
            <GlassDart uid={uid} dark={dark} />
          )}
        </g>
      </svg>

      {st.badge ? (
        <div
          style={{
            position: "absolute",
            left: (hover ? 22 : 20) * unit,
            top: (hover ? 36 : 30) * unit,
            background: st.badgeColor ?? "#6B3FF0",
            color: "#FFFFFF",
            fontFamily: badgeFontFamily,
            fontWeight: 600,
            fontSize: Math.max(11, size * 0.34),
            lineHeight: 1,
            padding: size * 0.13 + "px " + size * 0.26 + "px",
            borderRadius: 999,
            whiteSpace: "nowrap",
            boxShadow: "0 2px 8px rgba(17, 24, 39, 0.22)",
            border: Math.max(1, size * 0.035) + "px solid #FFFFFF",
          }}
        >
          {st.badge}
        </div>
      ) : null}
    </div>
  );
};

export default NapseCursor;
