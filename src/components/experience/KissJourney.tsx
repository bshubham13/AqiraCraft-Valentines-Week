"use client";

import KissChapter from "./KissChapter";
import KissFinale from "./KissFinale";
import KissMessage from "./KissMessage";
import KissPhoto from "./KissPhoto";
import type { MotionMode } from "./GatherChapter";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";

interface KissJourneyProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
  onReplay: () => void;
  onCompose: () => void;
}

export default function KissJourney({
  data,
  engineRef,
  motionMode,
  onReplay,
  onCompose,
}: KissJourneyProps) {
  return (
    <div className="kiss-journey" data-scope={data.scope}>
      <KissChapter data={data} engineRef={engineRef} motionMode={motionMode} />
      <KissMessage data={data} motionMode={motionMode} />
      <KissPhoto data={data} motionMode={motionMode} />
      <KissFinale
        data={data}
        engineRef={engineRef}
        motionMode={motionMode}
        onReplay={onReplay}
        onCompose={onCompose}
      />
    </div>
  );
}
