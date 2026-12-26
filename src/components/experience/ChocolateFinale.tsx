"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import { initialsFor } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";
import type { MotionMode } from "./GatherChapter";

interface ChocolateFinaleProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
  onReplay: () => void;
  onCompose: () => void;
}

export default function ChocolateFinale({
  data,
  engineRef,
  motionMode,
  onReplay,
  onCompose,
}: ChocolateFinaleProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isJourney = data.scope === "journey";
  const initials = initialsFor(data);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || motionMode === "loading") return;
    const engine = engineRef.current;
    const markStyle = {
      text: `${initials.first} & ${initials.second}`,
      alpha: 0.9,
      centerY: 0.3,
      widthFactor: 0.68,
    };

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
          ".chocolate-finale .finale-kicker",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.22, ease: "expo.out" },
          0,
        )
          .fromTo(
            ".chocolate-finale .finale-names",
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.6, ease: "expo.out" },
            0.04,
          )
          .fromTo(
            ".chocolate-finale .finale-line",
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.28, ease: "expo.out" },
            0.6,
          )
          .fromTo(
            ".chocolate-finale .finale-sub",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.16, ease: "expo.out" },
            0.72,
          )
          .fromTo(
            ".chocolate-finale .finale-actions",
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
              engine?.setInitials(markStyle);
              engine?.setMode("initials");
            } else {
              engine?.setMode("ambient");
            }
          },
        });

        if (modeTrigger.isActive) {
          engine?.setInitials(markStyle);
          engine?.setMode("initials");
        }
      }, section);
    } else if (motionMode === "reduced") {
      engine?.setInitials(markStyle);
      modeTrigger = ScrollTrigger.create({
        trigger: section,
        start: "top 72%",
        end: "bottom 40%",
        onToggle: (self) => {
          if (self.isActive) {
            engine?.setInitials(markStyle);
            engine?.setMode("initials");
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
  }, [engineRef, motionMode, initials.first, initials.second]);

  return (
    <section
      className="finale-section chocolate-finale"
      ref={sectionRef}
      data-stage="finale"
      aria-labelledby="chocolate-finale-heading"
    >
      <div className="finale-veil" aria-hidden="true" />
      <div className="chocolate-finale-oval" aria-hidden="true" />
      <div className="chocolate-finale-glow" aria-hidden="true" />
      <div className="finale-inner">
        <p className="finale-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          {isJourney ? "Chocolate Day · complete" : "Chocolate Day · a single chapter"}
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>

        <h2 className="finale-names" id="chocolate-finale-heading">
          <span>{data.giver}</span>
          <em>&amp;</em>
          <span>{data.receiver}</span>
        </h2>

        <div className="finale-copy">
          <p className="finale-line">
            {isJourney ? "The week keeps unfolding." : "One day, made to keep."}
          </p>
          <p className="finale-sub micro micro--dim">
            {isJourney
              ? "Slow-made, and entirely yours."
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
