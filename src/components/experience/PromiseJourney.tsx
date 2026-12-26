"use client";

import PromiseFinale from "./PromiseFinale";
import PromiseLetter from "./PromiseLetter";
import PromisePhoto from "./PromisePhoto";
import PromiseVows from "./PromiseVows";
import BraidChapter from "./BraidChapter";
import type { MotionMode } from "./GatherChapter";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";

interface PromiseJourneyProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
  onReplay: () => void;
  onCompose: () => void;
}

export default function PromiseJourney({
  data,
  engineRef,
  motionMode,
  onReplay,
  onCompose,
}: PromiseJourneyProps) {
  return (
    <div className="promise-journey" data-scope={data.scope}>
      <BraidChapter engineRef={engineRef} motionMode={motionMode} />
      <PromiseVows engineRef={engineRef} motionMode={motionMode} />
      <PromiseLetter data={data} motionMode={motionMode} />
      <PromisePhoto data={data} motionMode={motionMode} />
      <PromiseFinale
        data={data}
        engineRef={engineRef}
        motionMode={motionMode}
        onReplay={onReplay}
        onCompose={onCompose}
      />
    </div>
  );
}
