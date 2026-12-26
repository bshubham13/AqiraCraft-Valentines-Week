"use client";

import HugFinale from "./HugFinale";
import HugMessage from "./HugMessage";
import HugPhoto from "./HugPhoto";
import ShelterChapter from "./ShelterChapter";
import type { MotionMode } from "./GatherChapter";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";

interface HugJourneyProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
  onReplay: () => void;
  onCompose: () => void;
}

export default function HugJourney({
  data,
  engineRef,
  motionMode,
  onReplay,
  onCompose,
}: HugJourneyProps) {
  return (
    <div className="hug-journey" data-scope={data.scope}>
      <ShelterChapter data={data} engineRef={engineRef} motionMode={motionMode} />
      <HugMessage data={data} motionMode={motionMode} />
      <HugPhoto data={data} motionMode={motionMode} />
      <HugFinale
        data={data}
        engineRef={engineRef}
        motionMode={motionMode}
        onReplay={onReplay}
        onCompose={onCompose}
      />
    </div>
  );
}
