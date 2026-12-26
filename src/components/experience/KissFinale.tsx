"use client";

import { useEffect, useRef } from "react";
import { KissMark } from "@/components/art/KissArt";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";
import type { MotionMode } from "./GatherChapter";

const FLAME_FINALE = { centerY: 0.5, scale: 1.06, alpha: 0.94 };

interface KissFinaleProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
  onReplay: () => void;
  onCompose: () => void;
}

export default function KissFinale({
  data,
  engineRef,
  motionMode,
  onReplay,
  onCompose,
}: KissFinaleProps) {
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
      engine.setFlameStyle(FLAME_FINALE);
      engine.setMode("flame");
    };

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
          ".kiss-finale .finale-kicker",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.22 },
          0,
        )
          .fromTo(
            ".kiss-finale .finale-names",
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.6 },
            0.04,
          )
          .fromTo(
            ".kiss-finale .finale-line",
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.28 },
            0.6,
          )
          .fromTo(
            ".kiss-finale .finale-sub",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.16 },
            0.72,
          )
          .fromTo(
            ".kiss-finale .finale-actions",
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.16 },
            0.84,
          )
          .fromTo(
            ".kiss-finale-mark",
            { opacity: 0, scale: 0.7 },
            { opacity: 1, scale: 1, duration: 0.3 },
            0.1,
          );

        modeTrigger = ScrollTrigger.create({
          trigger: section,
          start: "top 74%",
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
        start: "top 74%",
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
      className="finale-section kiss-finale"
      ref={sectionRef}
      data-stage="finale"
      aria-labelledby="kiss-finale-heading"
    >
      <div className="finale-veil" aria-hidden="true" />
      <div className="kiss-finale-embers" aria-hidden="true" />
      <div className="kiss-finale-glow" aria-hidden="true" />
      <div className="finale-inner">
        <p className="finale-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          {isJourney ? "Kiss Day · complete" : "Kiss Day · a single chapter"}
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>

        <span className="kiss-finale-mark" aria-hidden="true">
          <KissMark className="kiss-finale-mark-svg" />
        </span>

        <h2 className="finale-names" id="kiss-finale-heading">
          <span>{data.giver}</span>
          <em>&amp;</em>
          <span>{data.receiver}</span>
        </h2>

        <div className="finale-copy">
          <p className="finale-line">
            {isJourney ? "One flame, two of us." : "One kiss, kept warm."}
          </p>
          <p className="finale-sub micro micro--dim">
            {isJourney
              ? "The distance wasn't much, in the end."
              : "A single chapter, already leaning in."}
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
