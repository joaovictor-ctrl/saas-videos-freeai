import React from "react";
import { AbsoluteFill, interpolate, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { NapseLogo, ScreenshotCard } from "../components/ScreenshotCard";
import { napseAssets } from "../components/theme";
import { theme } from "../components/theme";

// ===========================================================================
// EDITE AQUI: textos e dados da demo horizontal (16:9).
// Use somente dados FICTÍCIOS.
// ===========================================================================
export type SaasDemoHorizontalProps = {
  brand: string;
  hookEyebrow: string;
  hookTitle: string;
  hookSubtitle: string;
  productTitle: string;
  productBullets: string[];
  productScreen: string;
  resultValue: string;
  resultLabel: string;
  resultStats: { value: string; label: string }[];
  ctaTitle: string;
  ctaButton: string;
  ctaUrl: string;
};

export const saasDemoHorizontalDefaults: SaasDemoHorizontalProps = {
  brand: "NAPSE",
  hookEyebrow: "Demo do produto",
  hookTitle: "Gestão clara, decisões rápidas.",
  hookSubtitle: "Uma equipe de IA para estruturar o consultório e a presença digital.",
  productTitle: "Sua clínica inteira em uma tela",
  productBullets: ["Onboarding guiado pelo Otto", "Marca e site criados com o Rafa", "Agenda, prontuário e gestão no mesmo lugar"],
  // Print em public/assets/napse/prints (troque pelo print que quiser mostrar)
  productScreen: napseAssets.prints.boasVindasOtto,
  resultValue: "12h",
  resultLabel: "economizadas por semana pela equipe",
  resultStats: [
    { value: "+18%", label: "receita no mês" },
    { value: "96%", label: "tarefas no prazo" },
    { value: "4,9", label: "satisfação (exemplo)" },
  ],
  ctaTitle: "Leve a NAPSE para o seu consultório",
  ctaButton: "Agendar demonstração",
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

const Hook: React.FC<SaasDemoHorizontalProps> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s1 = spring({ frame, fps, config: { damping: 16 } });
  const s2 = spring({ frame: frame - 8, fps, config: { damping: 16 } });
  const s3 = spring({ frame: frame - 18, fps, config: { damping: 16 } });
  const line = interpolate(frame, [20, 55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        padding: "0 180px",
        opacity: fadeInOut(frame, HOOK.duration),
        fontFamily: theme.font,
        color: theme.text,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignSelf: "flex-start",
          gap: 14,
          alignItems: "center",
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: 2,
          textTransform: "uppercase",
          color: theme.accent2,
          opacity: s1,
          transform: `translateY(${interpolate(s1, [0, 1], [24, 0])}px)`,
        }}
      >
        <span style={{ width: 14, height: 14, borderRadius: 7, background: theme.accent2 }} />
        {p.brand} · {p.hookEyebrow}
      </div>
      <div
        style={{
          fontSize: 128,
          fontWeight: 800,
          letterSpacing: -4,
          lineHeight: 1.02,
          marginTop: 36,
          maxWidth: 1500,
          opacity: s2,
          transform: `translateY(${interpolate(s2, [0, 1], [60, 0])}px)`,
        }}
      >
        {p.hookTitle}
      </div>
      <div
        style={{
          height: 8,
          width: 420 * line,
          borderRadius: 4,
          marginTop: 40,
          background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent2})`,
        }}
      />
      <div
        style={{
          fontSize: 46,
          color: theme.muted,
          marginTop: 36,
          maxWidth: 1200,
          opacity: s3,
          transform: `translateY(${interpolate(s3, [0, 1], [30, 0])}px)`,
        }}
      >
        {p.hookSubtitle}
      </div>
    </AbsoluteFill>
  );
};

const ProductScene: React.FC<SaasDemoHorizontalProps> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const title = spring({ frame, fps, config: { damping: 16 } });
  return (
    <AbsoluteFill
      style={{
        flexDirection: "row",
        alignItems: "center",
        padding: "0 120px",
        gap: 80,
        opacity: fadeInOut(frame, PRODUCT.duration),
        fontFamily: theme.font,
        color: theme.text,
      }}
    >
      <div style={{ flex: "0 0 640px" }}>
        <div style={{ opacity: title }}>
          <NapseLogo src={napseAssets.logoDarkBg} width={240} />
        </div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 800,
            letterSpacing: -2,
            lineHeight: 1.05,
            marginTop: 20,
            opacity: title,
            transform: `translateX(${interpolate(title, [0, 1], [-50, 0])}px)`,
          }}
        >
          {p.productTitle}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 26, marginTop: 56 }}>
          {p.productBullets.map((b, i) => {
            const s = spring({ frame: frame - 18 - i * 8, fps, config: { damping: 16 } });
            return (
              <div
                key={b}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                  fontSize: 36,
                  color: theme.text,
                  opacity: s,
                  transform: `translateX(${interpolate(s, [0, 1], [-40, 0])}px)`,
                }}
              >
                <span
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 14,
                    background: `${theme.accent2}26`,
                    color: theme.accent2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 28,
                    fontWeight: 800,
                    flexShrink: 0,
                  }}
                >
                  ✓
                </span>
                {b}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
        <ScreenshotCard
          src={p.productScreen}
          width={1000}
          delay={6}
          cursorSize={64}
          cursorWaypoints={[
            { frame: 0, x: 200, y: 420 },
            { frame: 40, x: 560, y: 300, state: "hover" },
            { frame: 56, x: 560, y: 300, click: true },
            { frame: 100, x: 820, y: 380 },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};

const Result: React.FC<SaasDemoHorizontalProps> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 11, stiffness: 120 } });
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        opacity: fadeInOut(frame, RESULT.duration),
        fontFamily: theme.font,
        color: theme.text,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 60 }}>
        <div
          style={{
            fontSize: 280,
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
        <div style={{ fontSize: 64, fontWeight: 700, maxWidth: 760, lineHeight: 1.15, opacity: pop }}>{p.resultLabel}</div>
      </div>
      <div style={{ display: "flex", gap: 36, marginTop: 80 }}>
        {p.resultStats.map((st, i) => {
          const s = spring({ frame: frame - 14 - i * 6, fps, config: { damping: 16 } });
          return (
            <div
              key={st.label}
              style={{
                width: 380,
                padding: "34px 40px",
                borderRadius: 28,
                background: "rgba(255,255,255,0.05)",
                border: `1px solid ${theme.cardBorder}`,
                opacity: s,
                transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)`,
              }}
            >
              <div style={{ fontSize: 72, fontWeight: 800 }}>{st.value}</div>
              <div style={{ fontSize: 32, color: theme.muted, marginTop: 6 }}>{st.label}</div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 50, fontSize: 26, color: theme.muted }}>Dados ilustrativos e fictícios</div>
    </AbsoluteFill>
  );
};

const Cta: React.FC<SaasDemoHorizontalProps> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 15 } });
  const btn = spring({ frame: frame - 14, fps, config: { damping: 12, stiffness: 130 } });
  const pulse = 1 + Math.sin(frame / 6) * 0.015;
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        opacity: fadeIn,
        fontFamily: theme.font,
        color: theme.text,
      }}
    >
      <NapseLogo src={napseAssets.logoDarkBg} width={380} />
      <div
        style={{
          fontSize: 96,
          fontWeight: 800,
          letterSpacing: -3,
          marginTop: 50,
          maxWidth: 1500,
          lineHeight: 1.05,
          opacity: s,
          transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)`,
        }}
      >
        {p.ctaTitle}
      </div>
      <div
        style={{
          marginTop: 64,
          padding: "30px 72px",
          borderRadius: 999,
          fontSize: 46,
          fontWeight: 800,
          color: "#06101F",
          background: `linear-gradient(135deg, ${theme.accent2}, #8FF0D2)`,
          transform: `scale(${btn * pulse})`,
          boxShadow: `0 24px 70px ${theme.accent2}55`,
        }}
      >
        {p.ctaButton}
      </div>
      <div style={{ marginTop: 40, fontSize: 36, color: theme.muted, opacity: btn }}>{p.ctaUrl}</div>
    </AbsoluteFill>
  );
};

export const SaasDemoHorizontal: React.FC<SaasDemoHorizontalProps> = (props) => {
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
