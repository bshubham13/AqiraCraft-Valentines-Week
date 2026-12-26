"use client";

import FinaleStage from "./FinaleStage";
import GatherChapter, { type MotionMode } from "./GatherChapter";
import MessageStage from "./MessageStage";
import PhotoStage from "./PhotoStage";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";

interface RoseJourneyProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
  onReplay: () => void;
  onCompose: () => void;
}

export default function RoseJourney({
  data,
  engineRef,
  motionMode,
  onReplay,
  onCompose,
}: RoseJourneyProps) {
  return (
    <div className="rose-journey" data-scope={data.scope}>
      <GatherChapter engineRef={engineRef} motionMode={motionMode} />
      <MessageStage data={data} engineRef={engineRef} motionMode={motionMode} />
      <PhotoStage data={data} motionMode={motionMode} />
      <FinaleStage
        data={data}
        engineRef={engineRef}
        motionMode={motionMode}
        onReplay={onReplay}
        onCompose={onCompose}
      />
    </div>
  );
}
