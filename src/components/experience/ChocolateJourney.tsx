"use client";

import ChocolateFinale from "./ChocolateFinale";
import ChocolateKeepsake from "./ChocolateKeepsake";
import ChocolateLetter from "./ChocolateLetter";
import CrackChapter from "./CrackChapter";
import TastingStage from "./TastingStage";
import type { MotionMode } from "./GatherChapter";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";

interface ChocolateJourneyProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
  onReplay: () => void;
  onCompose: () => void;
}

export default function ChocolateJourney({
  data,
  engineRef,
  motionMode,
  onReplay,
  onCompose,
}: ChocolateJourneyProps) {
  return (
    <div className="chocolate-journey" data-scope={data.scope}>
      <CrackChapter engineRef={engineRef} motionMode={motionMode} />
      <TastingStage motionMode={motionMode} />
      <ChocolateLetter data={data} motionMode={motionMode} />
      <ChocolateKeepsake data={data} motionMode={motionMode} />
      <ChocolateFinale
        data={data}
        engineRef={engineRef}
        motionMode={motionMode}
        onReplay={onReplay}
        onCompose={onCompose}
      />
    </div>
  );
}
