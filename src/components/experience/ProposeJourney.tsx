"use client";

import AnswerStage from "./AnswerStage";
import AskChapter from "./AskChapter";
import ProposeFinale from "./ProposeFinale";
import ProposeKeepsake from "./ProposeKeepsake";
import ProposeLetter from "./ProposeLetter";
import type { MotionMode } from "./GatherChapter";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";

interface ProposeJourneyProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
  onReplay: () => void;
  onCompose: () => void;
}

export default function ProposeJourney({
  data,
  engineRef,
  motionMode,
  onReplay,
  onCompose,
}: ProposeJourneyProps) {
  return (
    <div className="propose-journey" data-scope={data.scope}>
      <AskChapter data={data} engineRef={engineRef} motionMode={motionMode} />
      <AnswerStage data={data} />
      <ProposeLetter data={data} engineRef={engineRef} motionMode={motionMode} />
      <ProposeKeepsake data={data} motionMode={motionMode} />
      <ProposeFinale
        data={data}
        engineRef={engineRef}
        motionMode={motionMode}
        onReplay={onReplay}
        onCompose={onCompose}
      />
    </div>
  );
}
