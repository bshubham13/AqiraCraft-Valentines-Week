"use client";

import KeepsakeChapter from "./KeepsakeChapter";
import ValentineFinale from "./ValentineFinale";
import ValentineMessage from "./ValentineMessage";
import ValentinePhoto from "./ValentinePhoto";
import type { MotionMode } from "./GatherChapter";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";

interface ValentineJourneyProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
  onReplayWeek: () => void;
  onCompose: () => void;
}

export default function ValentineJourney({
  data,
  engineRef,
  motionMode,
  onReplayWeek,
  onCompose,
}: ValentineJourneyProps) {
  return (
    <div className="valentine-journey" data-scope={data.scope}>
      <KeepsakeChapter data={data} engineRef={engineRef} motionMode={motionMode} />
      <ValentineMessage data={data} motionMode={motionMode} />
      <ValentinePhoto data={data} motionMode={motionMode} />
      <ValentineFinale
        data={data}
        engineRef={engineRef}
        motionMode={motionMode}
        onReplayWeek={onReplayWeek}
        onCompose={onCompose}
      />
    </div>
  );
}
