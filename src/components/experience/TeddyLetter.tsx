"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import { firstName } from "@/lib/journey";
import type { MotionMode } from "./GatherChapter";

interface TeddyLetterProps {
  data: JourneyData;
  motionMode: MotionMode;
}

export default function TeddyLetter({ data, motionMode }: TeddyLetterProps) {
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
          start: "top 50%",
          end: "top 8%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        ".teddy-glass",
        { opacity: 0, y: 28, scale: 0.985 },
        { opacity: 1, y: 0, scale: 1, duration: 0.72, ease: "expo.out" },
        0,
      )
        .fromTo(
          ".teddy-letter-kicker",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.3, ease: "expo.out" },
          0.02,
        )
        .fromTo(
          ".teddy-letter-title",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.36, ease: "expo.out" },
          0,
        )
        .fromTo(
          ".teddy-glass-stitch",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.36, ease: "power2.out" },
          0.08,
        )
        .fromTo(
          ".teddy-glass-para",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.32, stagger: 0.11, ease: "expo.out" },
          0.2,
        )
        .fromTo(
          ".teddy-glass-sign",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.26, ease: "expo.out" },
          0.74,
        )
        .fromTo(
          ".teddy-glass-tag",
          { opacity: 0, scale: 0.8, rotate: -12 },
          { opacity: 1, scale: 1, rotate: -4, duration: 0.24, ease: "expo.out" },
          0.8,
        );
    }, section);

    return () => ctx.revert();
  }, [motionMode]);

  return (
    <section
      className="teddy-letter-section"
      id="teddy-message"
      ref={sectionRef}
      data-stage="letter"
      aria-labelledby="teddy-letter-heading"
    >
      <div className="teddy-letter-candle" aria-hidden="true" />
      <div className="teddy-letter-haze" aria-hidden="true" />
      <span className="teddy-letter-side teddy-letter-side--left micro micro--dim" aria-hidden="true">
        A note, kept warm
      </span>
      <span className="teddy-letter-side teddy-letter-side--right micro micro--dim" aria-hidden="true">
        Read it slowly
      </span>

      <div className="teddy-letter-inner">
        <p className="teddy-letter-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          For {firstName(data.receiver)}
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>
        <h2 className="teddy-letter-title" id="teddy-letter-heading">
          Some warmth <em>travels.</em>
        </h2>

        <article className="teddy-glass">
          <span className="teddy-glass-edge" aria-hidden="true" />
          <span className="teddy-glass-sheen" aria-hidden="true" />
          <span className="teddy-glass-stitch" aria-hidden="true" />

          <div className="teddy-glass-body">
            {paragraphs.map((paragraph, index) => (
              <p className="teddy-glass-para" key={index}>
                {paragraph}
              </p>
            ))}
          </div>

          <footer className="teddy-glass-sign">
            <span className="teddy-glass-sigrule" aria-hidden="true" />
            <span className="teddy-glass-siglabel">Always, from wherever I am,</span>
            <em>{data.giver}</em>
          </footer>

          <span className="teddy-glass-tag" aria-hidden="true">
            <span className="teddy-glass-tag-hole" />
            <span className="teddy-glass-tag-mark">04</span>
          </span>
        </article>

        <p className="teddy-letter-foot micro micro--dim" aria-hidden="true">
          Written for {firstName(data.receiver)} · 10.02
        </p>
      </div>
    </section>
  );
}
