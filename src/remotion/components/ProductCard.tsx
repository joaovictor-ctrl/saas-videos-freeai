import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "./theme";

// ---------------------------------------------------------------------------
// DADOS 100% FICTÍCIOS do painel simulado. Edite à vontade.
// Nunca coloque nomes, e-mails ou números de clientes reais aqui.
// ---------------------------------------------------------------------------
export type Metric = { label: string; value: number; prefix?: string; suffix?: string; delta: string };

export const demoMetrics: Metric[] = [
  { label: "Receita do mês", value: 48200, prefix: "R$ ", delta: "+18%" },
  { label: "Clientes ativos", value: 1284, delta: "+9%" },
  { label: "Tarefas concluídas", value: 96, suffix: "%", delta: "+12%" },
];

export const demoBars = [38, 52, 46, 64, 58, 76, 70, 88, 82, 95];

export const demoRows = [
  { name: "Projeto Aurora", owner: "Equipe A", status: "Concluído", color: theme.accent2 },
  { name: "Onboarding Cliente Exemplo", owner: "Equipe B", status: "Em andamento", color: theme.accent },
  { name: "Relatório trimestral", owner: "Equipe A", status: "Em revisão", color: theme.accent3 },
];

const formatNumber = (n: number) => Math.round(n).toLocaleString("pt-BR");

type Props = {
  brand: string;
  width: number;
  /** Frame local (dentro da Sequence) em que o cartão começa a aparecer. */
  delay?: number;
  compact?: boolean;
};

/** Cartão de interface de produto SaaS, desenhado em código e animado. */
export const ProductCard: React.FC<Props> = ({ brand, width, delay = 0, compact = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame - delay;

  const enter = spring({ frame: t, fps, config: { damping: 16, stiffness: 90 } });
  const scale = interpolate(enter, [0, 1], [0.9, 1]);
  const translateY = interpolate(enter, [0, 1], [80, 0]);
  const tilt = interpolate(enter, [0, 1], [8, 0]);

  const countProgress = interpolate(t, [10, 55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pad = compact ? 28 : 36;
  const titleSize = compact ? 26 : 30;

  return (
    <div
      style={{
        width,
        borderRadius: 32,
        background: theme.card,
        border: `1px solid ${theme.cardBorder}`,
        boxShadow: "0 40px 120px rgba(0,0,0,0.55)",
        opacity: enter,
        transform: `perspective(1600px) translateY(${translateY}px) scale(${scale}) rotateX(${tilt}deg)`,
        overflow: "hidden",
        fontFamily: theme.font,
        color: theme.text,
      }}
    >
      {/* Barra da janela */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: `${pad * 0.6}px ${pad}px`,
          borderBottom: `1px solid ${theme.cardBorder}`,
          background: "rgba(255,255,255,0.02)",
        }}
      >
        {["#FF6B7A", "#FFB454", "#3DDCB0"].map((c) => (
          <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c, opacity: 0.9 }} />
        ))}
        <div style={{ marginLeft: 16, fontSize: titleSize * 0.75, color: theme.muted }}>
          app.meusaas.exemplo · {brand}
        </div>
      </div>

      <div style={{ padding: pad, display: "flex", flexDirection: "column", gap: pad * 0.8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: titleSize, fontWeight: 700 }}>Visão geral</div>
          <div
            style={{
              fontSize: titleSize * 0.6,
              padding: "8px 16px",
              borderRadius: 999,
              background: `${theme.accent}22`,
              color: theme.accent,
              fontWeight: 600,
            }}
          >
            Últimos 30 dias
          </div>
        </div>

        {/* Métricas */}
        <div style={{ display: "grid", gridTemplateColumns: compact ? "1fr" : "repeat(3, 1fr)", gap: 18 }}>
          {demoMetrics.map((m, i) => {
            const appear = spring({ frame: t - 8 - i * 5, fps, config: { damping: 18 } });
            return (
              <div
                key={m.label}
                style={{
                  padding: compact ? "18px 22px" : 22,
                  borderRadius: 20,
                  background: theme.bgSoft,
                  border: `1px solid ${theme.cardBorder}`,
                  opacity: appear,
                  transform: `translateY(${interpolate(appear, [0, 1], [24, 0])}px)`,
                  display: compact ? "flex" : "block",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ fontSize: titleSize * 0.62, color: theme.muted }}>{m.label}</div>
                <div style={{ fontSize: compact ? titleSize * 1.2 : titleSize * 1.35, fontWeight: 800, marginTop: compact ? 0 : 8 }}>
                  {m.prefix ?? ""}
                  {formatNumber(m.value * countProgress)}
                  {m.suffix ?? ""}
                </div>
                {!compact && (
                  <div style={{ fontSize: titleSize * 0.58, color: theme.accent2, marginTop: 6, fontWeight: 600 }}>{m.delta}</div>
                )}
              </div>
            );
          })}
        </div>

        {/* Gráfico de barras */}
        <div
          style={{
            padding: 22,
            borderRadius: 20,
            background: theme.bgSoft,
            border: `1px solid ${theme.cardBorder}`,
          }}
        >
          <div style={{ fontSize: titleSize * 0.62, color: theme.muted, marginBottom: 16 }}>Crescimento semanal</div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 14, height: compact ? 150 : 190 }}>
            {demoBars.map((h, i) => {
              const grow = spring({ frame: t - 16 - i * 3, fps, config: { damping: 14, stiffness: 110 } });
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: `${h * grow}%`,
                    borderRadius: 10,
                    background:
                      i === demoBars.length - 1
                        ? `linear-gradient(180deg, ${theme.accent2}, ${theme.accent})`
                        : `linear-gradient(180deg, ${theme.accent}cc, ${theme.accent}55)`,
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Lista */}
        {!compact && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {demoRows.map((r, i) => {
              const appear = spring({ frame: t - 30 - i * 6, fps, config: { damping: 18 } });
              return (
                <div
                  key={r.name}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "16px 22px",
                    borderRadius: 16,
                    background: "rgba(255,255,255,0.03)",
                    opacity: appear,
                    transform: `translateX(${interpolate(appear, [0, 1], [-30, 0])}px)`,
                    fontSize: titleSize * 0.68,
                  }}
                >
                  <div style={{ fontWeight: 600 }}>{r.name}</div>
                  <div style={{ color: theme.muted }}>{r.owner}</div>
                  <div style={{ color: r.color, fontWeight: 600 }}>● {r.status}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
