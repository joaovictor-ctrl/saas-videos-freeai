import React from "react";
import { Composition } from "remotion";
import { DURATION_IN_FRAMES, FPS } from "./components/theme";
import { SaasDemoHorizontal, saasDemoHorizontalDefaults } from "./compositions/SaasDemoHorizontal";
import { SaasReelVertical, saasReelVerticalDefaults } from "./compositions/SaasReelVertical";

// Registro das composições usado pelo Remotion CLI (studio e render).
// Para criar um vídeo novo, adicione outra <Composition /> aqui.
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SaasReelVertical"
        component={SaasReelVertical}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={saasReelVerticalDefaults}
      />
      <Composition
        id="SaasDemoHorizontal"
        component={SaasDemoHorizontal}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={saasDemoHorizontalDefaults}
      />
    </>
  );
};
