"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";
import type { MotionMode } from "./GatherChapter";

const PROMISE_FINALE = { centerY: 0.46, scale: 1.14, alpha: 0.88 };

interface PromiseFinaleProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
  onReplay: () => void;
  onCompose: () => void;
}

export default function PromiseFinale({
  data,
  engineRef,
  motionMode,
  onReplay,
  onCompose,
}: PromiseFinaleProps) {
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
      engine.setCairnStyle(PROMISE_FINALE);
      engine.setMode("cairn");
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
          ".promise-finale .finale-kicker",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.22, ease: "expo.out" },
          0,
        )
          .fromTo(
            ".promise-finale .finale-names",
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.6, ease: "expo.out" },
            0.04,
          )
          .fromTo(
            ".promise-finale .finale-line",
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.28, ease: "expo.out" },
            0.6,
          )
          .fromTo(
            ".promise-finale .finale-sub",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.16, ease: "expo.out" },
            0.72,
          )
          .fromTo(
            ".promise-finale .finale-actions",
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.16, ease: "expo.out" },
            0.84,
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
      className="finale-section promise-finale"
      ref={sectionRef}
      data-stage="finale"
      aria-labelledby="promise-finale-heading"
    >
      <div className="finale-veil" aria-hidden="true" />
      <div className="promise-finale-oval" aria-hidden="true" />
      <div className="promise-finale-glow" aria-hidden="true" />
      <div className="finale-inner">
        <p className="finale-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          {isJourney ? "Promise Day · complete" : "Promise Day · a single chapter"}
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>

        <h2 className="finale-names" id="promise-finale-heading">
          <span>{data.giver}</span>
          <em>&amp;</em>
          <span>{data.receiver}</span>
        </h2>

        <div className="finale-copy">
          <p className="finale-line">
            {isJourney ? "A vow, kept in the ordinary." : "One promise, held steady."}
          </p>
          <p className="finale-sub micro micro--dim">
            {isJourney
              ? "Small things, set down, for as long as it takes."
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
