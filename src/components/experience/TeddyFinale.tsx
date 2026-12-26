"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";
import type { MotionMode } from "./GatherChapter";

const TEDDY_FINALE = { centerY: 0.31, scale: 1, alpha: 0.86 };

interface TeddyFinaleProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
  onReplay: () => void;
  onCompose: () => void;
}

export default function TeddyFinale({
  data,
  engineRef,
  motionMode,
  onReplay,
  onCompose,
}: TeddyFinaleProps) {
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
      engine.setTeddyStyle(TEDDY_FINALE);
      engine.setMode("teddy");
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
          ".teddy-finale .finale-kicker",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.22, ease: "expo.out" },
          0,
        )
          .fromTo(
            ".teddy-finale .finale-names",
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.6, ease: "expo.out" },
            0.04,
          )
          .fromTo(
            ".teddy-finale .finale-line",
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.28, ease: "expo.out" },
            0.6,
          )
          .fromTo(
            ".teddy-finale .finale-sub",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.16, ease: "expo.out" },
            0.72,
          )
          .fromTo(
            ".teddy-finale .finale-actions",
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
      className="finale-section teddy-finale"
      ref={sectionRef}
      data-stage="finale"
      aria-labelledby="teddy-finale-heading"
    >
      <div className="finale-veil" aria-hidden="true" />
      <div className="teddy-finale-oval" aria-hidden="true" />
      <div className="teddy-finale-glow" aria-hidden="true" />
      <div className="finale-inner">
        <p className="finale-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          {isJourney ? "Teddy Day · complete" : "Teddy Day · a single chapter"}
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>

        <h2 className="finale-names" id="teddy-finale-heading">
          <span>{data.giver}</span>
          <em>&amp;</em>
          <span>{data.receiver}</span>
        </h2>

        <div className="finale-copy">
          <p className="finale-line">
            {isJourney ? "Something soft, still here." : "One day, held close."}
          </p>
          <p className="finale-sub micro micro--dim">
            {isJourney
              ? "It stays with you, wherever the week goes next."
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
