"use client";

import { useEffect, useRef } from "react";
import { HugMark } from "@/components/art/HugArt";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";
import type { MotionMode } from "./GatherChapter";

const EMBRACE_FINALE = { centerY: 0.54, scale: 1.12, alpha: 0.9 };

interface HugFinaleProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
  onReplay: () => void;
  onCompose: () => void;
}

export default function HugFinale({
  data,
  engineRef,
  motionMode,
  onReplay,
  onCompose,
}: HugFinaleProps) {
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
      engine.setEmbraceStyle(EMBRACE_FINALE);
      engine.setMode("embrace");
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
          ".hug-finale .finale-kicker",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.22 },
          0,
        )
          .fromTo(
            ".hug-finale .finale-names",
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.6 },
            0.04,
          )
          .fromTo(
            ".hug-finale .finale-line",
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.28 },
            0.6,
          )
          .fromTo(
            ".hug-finale .finale-sub",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.16 },
            0.72,
          )
          .fromTo(
            ".hug-finale .finale-actions",
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.16 },
            0.84,
          )
          .fromTo(
            ".hug-finale-mark",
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
      className="finale-section hug-finale"
      ref={sectionRef}
      data-stage="finale"
      aria-labelledby="hug-finale-heading"
    >
      <div className="finale-veil" aria-hidden="true" />
      <div className="hug-finale-oval" aria-hidden="true" />
      <div className="hug-finale-glow" aria-hidden="true" />
      <div className="finale-inner">
        <p className="finale-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          {isJourney ? "Hug Day · complete" : "Hug Day · a single chapter"}
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>

        <span className="hug-finale-mark" aria-hidden="true">
          <HugMark className="hug-finale-mark-svg" />
        </span>

        <h2 className="finale-names" id="hug-finale-heading">
          <span>{data.giver}</span>
          <em>&amp;</em>
          <span>{data.receiver}</span>
        </h2>

        <div className="finale-copy">
          <p className="finale-line">
            {isJourney ? "Held, and holding on." : "One embrace, kept warm."}
          </p>
          <p className="finale-sub micro micro--dim">
            {isJourney
              ? "The kind of safe you can feel in your shoulders."
              : "A single chapter, arms already open."}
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
