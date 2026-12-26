"use client";

import { useEffect, useRef } from "react";
import WaxSeal from "@/components/art/WaxSeal";
import { gsap } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import { firstName, initialOf } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";
import type { MotionMode } from "./GatherChapter";

interface ProposeLetterProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
}

export default function ProposeLetter({
  data,
  engineRef,
  motionMode,
}: ProposeLetterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const paragraphs = data.message.split(/\n{2,}/).filter(Boolean);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || motionMode !== "enhanced") return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: {
          trigger: section,
          start: "top 48%",
          end: "top 8%",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onToggle: (self) => {
            if (self.isActive) engineRef.current?.setMode("ambient");
          },
        },
      });

      tl.fromTo(
        ".propose-letter",
        { opacity: 0, y: 26, rotate: -0.6 },
        { opacity: 1, y: 0, rotate: 0, duration: 0.7, ease: "expo.out" },
        0,
      )
        .fromTo(
          ".letter-open-mark",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.3, ease: "expo.out" },
          0.03,
        )
        .fromTo(
          ".letter-rule",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.38, ease: "power2.out" },
          0.08,
        )
        .fromTo(
          ".letter-para",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.32, stagger: 0.11, ease: "expo.out" },
          0.2,
        )
        .fromTo(
          ".letter-sign",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.26, ease: "expo.out" },
          0.72,
        )
        .fromTo(
          ".letter-seal",
          { opacity: 0, scale: 0.82, rotate: -12 },
          { opacity: 1, scale: 1, rotate: 0, duration: 0.24, ease: "expo.out" },
          0.78,
        );
    }, section);

    return () => ctx.revert();
  }, [engineRef, motionMode]);

  return (
    <section
      className="propose-letter-section"
      id="propose-message"
      ref={sectionRef}
      data-stage="letter"
      aria-labelledby="propose-letter-heading"
    >
      <div className="letter-candle" aria-hidden="true" />
      <div className="letter-haze" aria-hidden="true" />
      <span className="letter-side letter-side--left micro micro--dim" aria-hidden="true">
        A letter, left open
      </span>
      <span className="letter-side letter-side--right micro micro--dim" aria-hidden="true">
        Read it slowly
      </span>

      <div className="letter-inner">
        <p className="letter-open-mark micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          After the question
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>
        <h2 className="letter-title" id="propose-letter-heading">
          Some things are better <em>said slowly.</em>
        </h2>

        <article className="propose-letter">
          <span className="letter-rule" aria-hidden="true" />
          <header className="letter-head">
            <span className="micro micro--gold">For {firstName(data.receiver)}</span>
            <span className="letter-date micro micro--dim">08 · 02</span>
          </header>

          <div className="letter-body">
            {paragraphs.map((paragraph, index) => (
              <p className="letter-para" key={index}>
                {paragraph}
              </p>
            ))}
          </div>

          <footer className="letter-sign">
            <span className="letter-sign-label">All my tomorrows,</span>
            <em>{data.giver}</em>
          </footer>

          <span className="letter-seal" aria-hidden="true">
            <WaxSeal glyph={initialOf(data.giver, "A")} />
          </span>
        </article>

        <p className="letter-foot micro micro--dim" aria-hidden="true">
          Written for {firstName(data.receiver)} · 08.02
        </p>
      </div>
    </section>
  );
}
