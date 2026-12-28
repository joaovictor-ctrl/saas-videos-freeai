import { Player, type PlayerRef } from "@remotion/player";
import { useCallback, useEffect, useRef, useState } from "react";
import { DURATION_IN_FRAMES, FPS } from "./remotion/components/theme";
import { SaasDemoHorizontal, saasDemoHorizontalDefaults } from "./remotion/compositions/SaasDemoHorizontal";
import { SaasReelVertical, saasReelVerticalDefaults } from "./remotion/compositions/SaasReelVertical";

type FormatId = "vertical" | "horizontal";

const FORMATS: Record<
  FormatId,
  { label: string; detail: string; width: number; height: number; compositionId: string; renderScript: string }
> = {
  vertical: {
    label: "Reels / Shorts",
    detail: "9:16 · 1080×1920 · 30fps",
    width: 1080,
    height: 1920,
    compositionId: "SaasReelVertical",
    renderScript: "npm run render:vertical",
  },
  horizontal: {
    label: "Demo horizontal",
    detail: "16:9 · 1920×1080 · 30fps",
    width: 1920,
    height: 1080,
    compositionId: "SaasDemoHorizontal",
    renderScript: "npm run render:horizontal",
  },
};

const formatTime = (frame: number) => {
  const totalSeconds = frame / FPS;
  const seconds = Math.floor(totalSeconds);
  const frames = Math.floor(frame % FPS);
  return `0:${String(seconds).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;
};

export default function App() {
  const [format, setFormat] = useState<FormatId>("vertical");
  const [playing, setPlaying] = useState(false);
  const [loop, setLoop] = useState(true);
  const [frame, setFrame] = useState(0);
  const playerRef = useRef<PlayerRef>(null);

  const current = FORMATS[format];
  const lastFrame = DURATION_IN_FRAMES - 1;

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    const onFrame = (e: { detail: { frame: number } }) => setFrame(e.detail.frame);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => setPlaying(false);
    player.addEventListener("frameupdate", onFrame);
    player.addEventListener("play", onPlay);
    player.addEventListener("pause", onPause);
    player.addEventListener("ended", onEnded);
    setFrame(player.getCurrentFrame());
    setPlaying(player.isPlaying());
    return () => {
      player.removeEventListener("frameupdate", onFrame);
      player.removeEventListener("play", onPlay);
      player.removeEventListener("pause", onPause);
      player.removeEventListener("ended", onEnded);
    };
  }, [format]);

  const togglePlay = useCallback(() => {
    playerRef.current?.toggle();
  }, []);

  const seek = (value: number) => {
    playerRef.current?.seekTo(value);
    setFrame(value);
  };

  const step = (delta: number) => {
    const next = Math.max(0, Math.min(lastFrame, (playerRef.current?.getCurrentFrame() ?? frame) + delta));
    seek(next);
  };

  const switchFormat = (id: FormatId) => {
    if (id === format) return;
    setFormat(id);
    setFrame(0);
    setPlaying(false);
  };

  return (
    <div className="studio">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">▶</div>
          <div>
            <div className="brand-title">Estúdio de vídeos NAPSE</div>
            <div className="brand-sub">Remotion + preview web · identidade NAPSE</div>
          </div>
        </div>
        <div className="format-switch" role="tablist" aria-label="Formato do vídeo">
          {(Object.keys(FORMATS) as FormatId[]).map((id) => (
            <button
              key={id}
              role="tab"
              aria-selected={format === id}
              className={format === id ? "format-btn active" : "format-btn"}
              onClick={() => switchFormat(id)}
            >
              <span>{FORMATS[id].label}</span>
              <small>{FORMATS[id].detail}</small>
            </button>
          ))}
        </div>
      </header>

      <main className="stage">
        <div
          className={format === "vertical" ? "player-shell vertical" : "player-shell horizontal"}
          style={{ aspectRatio: `${current.width} / ${current.height}` }}
        >
          {format === "vertical" ? (
            <Player
              key="vertical"
              ref={playerRef}
              component={SaasReelVertical}
              inputProps={saasReelVerticalDefaults}
              durationInFrames={DURATION_IN_FRAMES}
              compositionWidth={1080}
              compositionHeight={1920}
              fps={FPS}
              loop={loop}
              controls={false}
              clickToPlay
              style={{ width: "100%", height: "100%" }}
            />
          ) : (
            <Player
              key="horizontal"
              ref={playerRef}
              component={SaasDemoHorizontal}
              inputProps={saasDemoHorizontalDefaults}
              durationInFrames={DURATION_IN_FRAMES}
              compositionWidth={1920}
              compositionHeight={1080}
              fps={FPS}
              loop={loop}
              controls={false}
              clickToPlay
              style={{ width: "100%", height: "100%" }}
            />
          )}
        </div>
      </main>

      <footer className="controls">
        <div className="timeline">
          <input
            type="range"
            min={0}
            max={lastFrame}
            step={1}
            value={Math.min(frame, lastFrame)}
            onChange={(e) => seek(Number(e.target.value))}
            aria-label="Linha do tempo"
            style={{ ["--progress" as string]: `${(Math.min(frame, lastFrame) / lastFrame) * 100}%` }}
          />
        </div>
        <div className="control-row">
          <div className="control-group">
            <button className="icon-btn" onClick={() => seek(0)} aria-label="Voltar ao início" title="Voltar ao início">
              ⏮
            </button>
            <button className="icon-btn" onClick={() => step(-1)} aria-label="Quadro anterior" title="Quadro anterior">
              −1
            </button>
            <button className="play-btn" onClick={togglePlay} aria-label={playing ? "Pausar" : "Reproduzir"}>
              {playing ? "❚❚ Pausar" : "▶ Reproduzir"}
            </button>
            <button className="icon-btn" onClick={() => step(1)} aria-label="Próximo quadro" title="Próximo quadro">
              +1
            </button>
            <button
              className={loop ? "icon-btn loop on" : "icon-btn loop"}
              onClick={() => setLoop((v) => !v)}
              aria-pressed={loop}
              title="Repetir em loop"
            >
              ↻ Loop {loop ? "ligado" : "desligado"}
            </button>
          </div>
          <div className="readout">
            <span className="mono">
              {formatTime(frame)} / {formatTime(DURATION_IN_FRAMES)}
            </span>
            <span className="sep">·</span>
            <span className="mono">
              quadro {Math.min(frame, lastFrame)} / {lastFrame}
            </span>
            <span className="sep">·</span>
            <span>{current.compositionId}</span>
          </div>
          <div className="render-hint">
            Exportar MP4: <code>{current.renderScript}</code>
          </div>
        </div>
      </footer>
    </div>
  );
}
