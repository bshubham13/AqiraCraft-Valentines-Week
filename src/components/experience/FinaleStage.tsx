"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";
import type { MotionMode } from "./GatherChapter";

const FINALE_HEART = { centerY: 0.335, scale: 0.78, alpha: 0.96 };

interface FinaleStageProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
  onReplay: () => void;
  onCompose: () => void;
}

export default function FinaleStage({
  data,
  engineRef,
  motionMode,
  onReplay,
  onCompose,
}: FinaleStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isJourney = data.scope === "journey";

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || motionMode === "loading") return;
    const engine = engineRef.current;

    let ctx: gsap.Context | null = null;
    let modeTrigger: ScrollTrigger | null = null;

    if (motionMode === "enhanced") {
      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: {
            trigger: section,
            start: "top 64%",
            end: "top 14%",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          ".finale-kicker",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.22, ease: "expo.out" },
          0,
        )
          .fromTo(
            ".finale-names",
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.6, ease: "expo.out" },
            0.04,
          )
          .fromTo(
            ".finale-line",
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.28, ease: "expo.out" },
            0.6,
          )
          .fromTo(
            ".finale-sub",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.16, ease: "expo.out" },
            0.72,
          )
          .fromTo(
            ".finale-actions",
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.16, ease: "expo.out" },
            0.84,
          );

        modeTrigger = ScrollTrigger.create({
          trigger: section,
          start: "top 72%",
          end: "bottom 40%",
          invalidateOnRefresh: true,
          onToggle: (self) => {
            if (self.isActive) {
              engine?.setHeartStyle(FINALE_HEART);
              engine?.setMode("heart");
            } else {
              engine?.setMode("ambient");
            }
          },
        });
      }, section);
    } else if (motionMode === "reduced") {
      engine?.setHeartStyle(FINALE_HEART);
      modeTrigger = ScrollTrigger.create({
        trigger: section,
        start: "top 72%",
        end: "bottom 40%",
        onToggle: (self) => {
          if (self.isActive) {
            engine?.setHeartStyle(FINALE_HEART);
            engine?.setMode("heart");
          } else {
            engine?.setMode("ambient");
          }
        },
      });
    }

    return () => {
      modeTrigger?.kill();
      ctx?.revert();
    };
  }, [engineRef, motionMode]);

  return (
    <section
      className="finale-section"
      ref={sectionRef}
      data-stage="finale"
      aria-labelledby="finale-heading"
    >
      <div className="finale-veil" aria-hidden="true" />
      <div className="finale-inner">
        <p className="finale-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          {isJourney ? "Rose Day · complete" : "Rose Day · a single chapter"}
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>

        <h2 className="finale-names" id="finale-heading">
          <span>{data.giver}</span>
          <em>&amp;</em>
          <span>{data.receiver}</span>
        </h2>

        <div className="finale-copy">
          <p className="finale-line">
            {isJourney
              ? "Tomorrow, another day opens."
              : "One day, held close."}
          </p>
          <p className="finale-sub micro micro--dim">
            {isJourney
              ? "Until then, stay in this one."
              : "A single chapter, kept exactly as it is."}
          </p>
        </div>

        <div className="finale-actions">
          <button type="button" className="btn btn--gold" onClick={onReplay}>
            Replay the day
          </button>
          <button type="button" className="link-quiet" onClick={onCompose}>
            Compose your own
          </button>
        </div>
      </div>
    </section>
  );
}
