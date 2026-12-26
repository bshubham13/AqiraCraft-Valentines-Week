"use client";

import { useEffect, useRef } from "react";
import { HeartMark } from "@/components/art/KeepsakeArt";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";
import type { MotionMode } from "./GatherChapter";

const VALENTINE_FINALE = { centerY: 0.5, scale: 1.14, alpha: 0.97 };

interface ValentineFinaleProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
  onReplayWeek: () => void;
  onCompose: () => void;
}

export default function ValentineFinale({
  data,
  engineRef,
  motionMode,
  onReplayWeek,
  onCompose,
}: ValentineFinaleProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isJourney = data.scope === "journey";

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || motionMode === "loading") return;
    const engine = engineRef.current;
    if (!engine) return;

    let ctx: gsap.Context | null = null;
    let modeTrigger: ScrollTrigger | null = null;

    const enter = () => {
      engine.setValentineStyle(VALENTINE_FINALE);
      engine.setMode("valentine");
    };

    if (motionMode === "enhanced") {
      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: {
            trigger: section,
            start: "top 64%",
            end: "top 12%",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          ".valentine-finale .finale-kicker",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.22 },
          0,
        )
          .fromTo(
            ".valentine-finale .finale-names",
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.6 },
            0.04,
          )
          .fromTo(
            ".valentine-finale .finale-line",
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.28 },
            0.6,
          )
          .fromTo(
            ".valentine-finale .finale-sub",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.16 },
            0.72,
          )
          .fromTo(
            ".valentine-finale .finale-actions",
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.16 },
            0.84,
          )
          .fromTo(
            ".valentine-finale-mark",
            { opacity: 0, scale: 0.7 },
            { opacity: 1, scale: 1, duration: 0.3 },
            0.1,
          );

        modeTrigger = ScrollTrigger.create({
          trigger: section,
          start: "top 76%",
          end: "bottom 38%",
          invalidateOnRefresh: true,
          onToggle: (self) => {
            if (self.isActive) enter();
            else engine.setMode("ambient");
          },
        });

        if (modeTrigger.isActive) enter();
      }, section);
    } else if (motionMode === "reduced") {
      modeTrigger = ScrollTrigger.create({
        trigger: section,
        start: "top 76%",
        end: "bottom 38%",
        onToggle: (self) => {
          if (self.isActive) enter();
          else engine.setMode("ambient");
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
      className="finale-section valentine-finale"
      ref={sectionRef}
      data-stage="finale"
      aria-labelledby="valentine-finale-heading"
    >
      <div className="finale-veil" aria-hidden="true" />
      <div className="valentine-finale-halo" aria-hidden="true" />
      <div className="valentine-finale-glow" aria-hidden="true" />
      <div className="finale-inner">
        <p className="finale-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          {isJourney ? "Valentine Day · the whole week" : "Valentine Day · a single chapter"}
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>

        <span className="valentine-finale-mark" aria-hidden="true">
          <HeartMark className="valentine-finale-mark-svg" />
        </span>

        <h2 className="finale-names" id="valentine-finale-heading">
          <span>{data.giver}</span>
          <em>&amp;</em>
          <span>{data.receiver}</span>
        </h2>

        <div className="finale-copy">
          <p className="finale-line">
            {isJourney ? "Eight days. One heart. Yours." : "One day, kept for good."}
          </p>
          <p className="finale-sub micro micro--dim">
            {isJourney
              ? "Everything this week was only ever you."
              : "A single chapter, already lit from within."}
          </p>
        </div>

        <div className="finale-actions">
          <button type="button" className="btn btn--gold btn--wide" onClick={onReplayWeek}>
            Replay the whole week
          </button>
          <button type="button" className="link-quiet" onClick={onCompose}>
            Compose your own
          </button>
        </div>
      </div>
    </section>
  );
}
