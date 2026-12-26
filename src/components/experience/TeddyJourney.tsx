"use client";

import HoldChapter from "./HoldChapter";
import TeddyFinale from "./TeddyFinale";
import TeddyLetter from "./TeddyLetter";
import TeddyPhoto from "./TeddyPhoto";
import type { MotionMode } from "./GatherChapter";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";

interface TeddyJourneyProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
  onReplay: () => void;
  onCompose: () => void;
}

export default function TeddyJourney({
  data,
  engineRef,
  motionMode,
  onReplay,
  onCompose,
}: TeddyJourneyProps) {
  return (
    <div className="teddy-journey" data-scope={data.scope}>
      <HoldChapter data={data} engineRef={engineRef} motionMode={motionMode} />
      <TeddyLetter data={data} motionMode={motionMode} />
      <TeddyPhoto data={data} motionMode={motionMode} />
      <TeddyFinale
        data={data}
        engineRef={engineRef}
        motionMode={motionMode}
        onReplay={onReplay}
        onCompose={onCompose}
      />
    </div>
  );
}
