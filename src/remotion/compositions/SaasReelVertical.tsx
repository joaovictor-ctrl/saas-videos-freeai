import React from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { NapseLogo, ScreenshotCard } from "../components/ScreenshotCard";
import { napseAssets } from "../components/theme";
import { theme } from "../components/theme";

// ===========================================================================
// EDITE AQUI: textos e dados do vídeo vertical (Reels / Shorts, 9:16).
// Use somente dados FICTÍCIOS.
// ===========================================================================
export type SaasReelVerticalProps = {
  brand: string;
  hookEyebrow: string;
  hookTitle: string;
  hookSubtitle: string;
  productTitle: string;
  productScreens: readonly string[];
  resultValue: string;
  resultLabel: string;
  resultPoints: string[];
  ctaTitle: string;
  ctaButton: string;
  ctaUrl: string;
};

export const saasReelVerticalDefaults: SaasReelVerticalProps = {
  brand: "NAPSE",
  hookEyebrow: "Para médicos que querem crescer",
  hookTitle: "Seu consultório ainda depende de planilhas?",
  hookSubtitle: "Conheça a equipe NAPSE que organiza tudo com você.",
  productTitle: "Sua clínica inteira, em um só lugar.",
  // Prints em public/assets/napse/prints (troque pelo print que quiser mostrar)
  productScreens: [
    napseAssets.prints.boasVindasOtto,
    napseAssets.prints.rafaCores,
    napseAssets.prints.rafaFoto,
  ],
  resultValue: "3,4x",
  resultLabel: "mais rápido para fechar o mês",
  resultPoints: ["Menos retrabalho", "Decisões em tempo real", "Equipe alinhada"],
  ctaTitle: "Pronto para simplificar sua gestão?",
  ctaButton: "Comece grátis",
  ctaUrl: "napse.app",
};

// Linha do tempo (frames a 30fps, total 450 = 15s)
const HOOK = { from: 0, duration: 100 };
const PRODUCT = { from: 90, duration: 180 };
const RESULT = { from: 260, duration: 100 };
const CTA = { from: 350, duration: 100 };

const fadeInOut = (frame: number, duration: number, fade = 12) =>
  Math.min(
    interpolate(frame, [0, fade], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [duration - fade, duration], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  );

const Hook: React.FC<SaasReelVerticalProps> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s1 = spring({ frame, fps, config: { damping: 16 } });
  const s2 = spring({ frame: frame - 10, fps, config: { damping: 16 } });
  const s3 = spring({ frame: frame - 20, fps, config: { damping: 16 } });
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: 90,
        textAlign: "center",
        opacity: fadeInOut(frame, HOOK.duration),
        fontFamily: theme.font,
        color: theme.text,
      }}
    >
      <div
        style={{
          fontSize: 34,
          letterSpacing: 2,
          textTransform: "uppercase",
          color: theme.accent2,
          fontWeight: 700,
          marginBottom: 40,
          opacity: s1,
          transform: `translateY(${interpolate(s1, [0, 1], [30, 0])}px)`,
        }}
      >
        {p.hookEyebrow}
      </div>
      <div
        style={{
          fontSize: 118,
          lineHeight: 1.05,
          fontWeight: 800,
          letterSpacing: -3,
          opacity: s2,
          transform: `translateY(${interpolate(s2, [0, 1], [60, 0])}px)`,
        }}
      >
        {p.hookTitle}
      </div>
      <div
        style={{
          fontSize: 46,
          color: theme.muted,
          marginTop: 44,
          opacity: s3,
          transform: `translateY(${interpolate(s3, [0, 1], [40, 0])}px)`,
        }}
      >
        {p.hookSubtitle}
      </div>
    </AbsoluteFill>
  );
};

const ProductScene: React.FC<SaasReelVerticalProps> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const title = spring({ frame, fps, config: { damping: 16 } });
  const shots = p.productScreens;
  const slot = Math.floor(PRODUCT.duration / shots.length);
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        paddingTop: 150,
        opacity: fadeInOut(frame, PRODUCT.duration),
        fontFamily: theme.font,
        color: theme.text,
      }}
    >
      <NapseLogo src={napseAssets.logoDarkBg} width={300} />
      <div
        style={{
          fontSize: 76,
          fontWeight: 800,
          letterSpacing: -2,
          textAlign: "center",
          padding: "0 80px",
          marginTop: 40,
          marginBottom: 80,
          opacity: title,
          transform: `translateY(${interpolate(title, [0, 1], [40, 0])}px)`,
        }}
      >
        {p.productTitle}
      </div>
      <div style={{ position: "relative", width: 1000, height: 1000 / (1915 / 907) }}>
        {shots.map((src, i) => {
          const local = frame - i * slot;
          const isLast = i === shots.length - 1;
          const visible =
            local < -10 || (!isLast && local > slot + 10)
              ? 0
              : Math.min(
                  interpolate(local, [-10, 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                  isLast
                    ? 1
                    : interpolate(local, [slot - 6, slot + 10], [1, 0], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      }),
                );
          if (visible <= 0) return null;
          return (
            <Sequence key={src} from={i * slot} layout="none" name={`Print ${i + 1}`}>
              <div style={{ position: "absolute", inset: 0, opacity: visible }}>
                <ScreenshotCard
                  src={src}
                  width={1000}
                  delay={0}
                  cursorSize={70}
                  cursorWaypoints={[
                    { frame: 0, x: 180, y: 400 },
                    { frame: 26, x: 640, y: 250, state: "hover" },
                    { frame: 38, x: 640, y: 250, click: true },
                  ]}
                />
              </div>
            </Sequence>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Result: React.FC<SaasReelVerticalProps> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 11, stiffness: 120 } });
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: 80,
        opacity: fadeInOut(frame, RESULT.duration),
        fontFamily: theme.font,
        color: theme.text,
      }}
    >
      <div
        style={{
          fontSize: 300,
          fontWeight: 900,
          letterSpacing: -10,
          lineHeight: 1,
          background: `linear-gradient(135deg, ${theme.accent2}, ${theme.accent})`,
          WebkitBackgroundClip: "text",
          color: "transparent",
          transform: `scale(${interpolate(pop, [0, 1], [0.6, 1])})`,
          opacity: pop,
        }}
      >
        {p.resultValue}
      </div>
      <div style={{ fontSize: 60, fontWeight: 700, marginTop: 20 }}>{p.resultLabel}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 70 }}>
        {p.resultPoints.map((point, i) => {
          const s = spring({ frame: frame - 14 - i * 6, fps, config: { damping: 16 } });
          return (
            <div
              key={point}
              style={{
                fontSize: 44,
                padding: "20px 44px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.05)",
                border: `1px solid ${theme.cardBorder}`,
                opacity: s,
                transform: `translateY(${interpolate(s, [0, 1], [30, 0])}px)`,
              }}
            >
              <span style={{ color: theme.accent2, marginRight: 18 }}>✓</span>
              {point}
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 60, fontSize: 28, color: theme.muted }}>Dados ilustrativos e fictícios</div>
    </AbsoluteFill>
  );
};

const Cta: React.FC<SaasReelVerticalProps> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 15 } });
  const btn = spring({ frame: frame - 14, fps, config: { damping: 12, stiffness: 130 } });
  const pulse = 1 + Math.sin(frame / 6) * 0.015;
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: 90,
        opacity: fadeIn,
        fontFamily: theme.font,
        color: theme.text,
      }}
    >
      <div style={{ marginBottom: 50 }}>
        <NapseLogo src={napseAssets.logoDarkBg} width={460} />
      </div>
      <div
        style={{
          fontSize: 84,
          fontWeight: 800,
          letterSpacing: -2,
          lineHeight: 1.08,
          marginTop: 36,
          opacity: s,
          transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)`,
        }}
      >
        {p.ctaTitle}
      </div>
      <div
        style={{
          marginTop: 70,
          padding: "34px 80px",
          borderRadius: 999,
          fontSize: 52,
          fontWeight: 800,
          color: "#06101F",
          background: `linear-gradient(135deg, ${theme.accent2}, #8FF0D2)`,
          transform: `scale(${btn * pulse})`,
          boxShadow: `0 24px 70px ${theme.accent2}55`,
        }}
      >
        {p.ctaButton}
      </div>
      <div style={{ marginTop: 44, fontSize: 40, color: theme.muted, opacity: btn }}>{p.ctaUrl}</div>
    </AbsoluteFill>
  );
};

export const SaasReelVertical: React.FC<SaasReelVerticalProps> = (props) => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.bg }}>
      <Backdrop />
      <Sequence from={HOOK.from} durationInFrames={HOOK.duration} name="1 · Gancho">
        <Hook {...props} />
      </Sequence>
      <Sequence from={PRODUCT.from} durationInFrames={PRODUCT.duration} name="2 · Produto">
        <ProductScene {...props} />
      </Sequence>
      <Sequence from={RESULT.from} durationInFrames={RESULT.duration} name="3 · Resultado">
        <Result {...props} />
      </Sequence>
      <Sequence from={CTA.from} durationInFrames={CTA.duration} name="4 · CTA">
        <Cta {...props} />
      </Sequence>
    </AbsoluteFill>
  );
};
