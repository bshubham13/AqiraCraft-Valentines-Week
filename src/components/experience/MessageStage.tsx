"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import { firstName } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";
import type { MotionMode } from "./GatherChapter";

interface MessageStageProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
}

export default function MessageStage({
  data,
  engineRef,
  motionMode,
}: MessageStageProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || motionMode !== "enhanced") return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: {
          trigger: section,
          start: "top 46%",
          end: "top 6%",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onToggle: (self) => {
            if (self.isActive) engineRef.current?.setMode("ambient");
          },
        },
      });

      tl.fromTo(
        ".message-card",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.72, ease: "expo.out" },
        0,
      )
        .fromTo(
          ".message-ornament",
          { opacity: 0, scale: 0.84 },
          { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out" },
          0.08,
        )
        .fromTo(
          ".message-sign",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.26, ease: "expo.out" },
          0.74,
        )
        .fromTo(
          ".message-eyebrow",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.3, ease: "expo.out" },
          0.04,
        );
    }, section);

    return () => ctx.revert();
  }, [engineRef, motionMode]);

  return (
    <section
      className="message-section"
      ref={sectionRef}
      data-stage="message"
      aria-labelledby="message-heading"
    >
      <div className="message-halo" aria-hidden="true" />
      <span className="message-side message-side--left micro micro--dim" aria-hidden="true">
        A note, kept
      </span>
      <span className="message-side message-side--right micro micro--dim" aria-hidden="true">
        Read it slowly
      </span>

      <div className="message-inner">
        <p className="message-eyebrow micro micro--gold" id="message-heading">
          <span className="eyebrow-rule" aria-hidden="true" />
          For {firstName(data.receiver)}
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>

        <article className="message-card">
          <div className="message-ornament" aria-hidden="true">
            <span />
            <i className="diamond" />
            <span />
          </div>
          <p className="message-body">{data.message}</p>
          <footer className="message-sign">
            <span className="message-sign-rule" aria-hidden="true" />
            <span className="message-sign-label">With love,</span>
            <em>{data.giver}</em>
          </footer>
        </article>

        <p className="message-foot micro micro--dim" aria-hidden="true">
          Written for {firstName(data.receiver)} · 07.02
        </p>
      </div>
    </section>
  );
}
