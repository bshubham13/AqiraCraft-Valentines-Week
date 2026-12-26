"use client";

import { useEffect, useRef } from "react";
import { KnotMark } from "@/components/art/PromiseArt";
import { gsap } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import { firstName } from "@/lib/journey";
import type { MotionMode } from "./GatherChapter";

interface PromiseLetterProps {
  data: JourneyData;
  motionMode: MotionMode;
}

export default function PromiseLetter({ data, motionMode }: PromiseLetterProps) {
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
        ".promise-glass",
        { opacity: 0, y: 28, scale: 0.985 },
        { opacity: 1, y: 0, scale: 1, duration: 0.72, ease: "expo.out" },
        0,
      )
        .fromTo(
          ".promise-letter-kicker",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.3, ease: "expo.out" },
          0.02,
        )
        .fromTo(
          ".promise-letter-title",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.36, ease: "expo.out" },
          0,
        )
        .fromTo(
          ".promise-glass-engrave",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.36, ease: "power2.out" },
          0.08,
        )
        .fromTo(
          ".promise-glass-para",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.32, stagger: 0.11, ease: "expo.out" },
          0.2,
        )
        .fromTo(
          ".promise-glass-sign",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.26, ease: "expo.out" },
          0.74,
        )
        .fromTo(
          ".promise-glass-tag",
          { opacity: 0, scale: 0.8, y: -10 },
          { opacity: 1, scale: 1, y: 0, duration: 0.24, ease: "expo.out" },
          0.8,
        );
    }, section);

    return () => ctx.revert();
  }, [motionMode]);

  return (
    <section
      className="promise-letter-section"
      id="promise-message"
      ref={sectionRef}
      data-stage="letter"
      aria-labelledby="promise-letter-heading"
    >
      <div className="promise-letter-candle" aria-hidden="true" />
      <div className="promise-letter-haze" aria-hidden="true" />
      <span className="promise-letter-side promise-letter-side--left micro micro--dim" aria-hidden="true">
        A note, set down
      </span>
      <span className="promise-letter-side promise-letter-side--right micro micro--dim" aria-hidden="true">
        Read it slowly
      </span>

      <div className="promise-letter-inner">
        <p className="promise-letter-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          For {firstName(data.receiver)}
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>
        <h2 className="promise-letter-title" id="promise-letter-heading">
          Small promises, <em>kept.</em>
        </h2>

        <article className="promise-glass">
          <span className="promise-glass-edge" aria-hidden="true" />
          <span className="promise-glass-sheen" aria-hidden="true" />
          <span className="promise-glass-engrave" aria-hidden="true" />
          <svg
            className="promise-glass-thread"
            viewBox="0 0 320 40"
            fill="none"
            aria-hidden="true"
          >
            <path
              className="promise-glass-thread-a"
              d="M8 10 C 74 34 132 -2 192 20 C 244 39 288 15 312 25"
            />
            <path
              className="promise-glass-thread-b"
              d="M8 26 C 74 2 132 38 192 14 C 244 -6 288 19 312 9"
            />
          </svg>

          <div className="promise-glass-body">
            {paragraphs.map((paragraph, index) => (
              <p className="promise-glass-para" key={index}>
                {paragraph}
              </p>
            ))}
          </div>

          <footer className="promise-glass-sign">
            <span className="promise-glass-sigrule" aria-hidden="true" />
            <span className="promise-glass-siglabel">Quietly, and for as long as it takes,</span>
            <em>{data.giver}</em>
          </footer>

          <span className="promise-glass-tag" aria-hidden="true">
            <span className="promise-glass-tag-mark">05</span>
          </span>
        </article>

        <p className="promise-letter-foot micro micro--dim">
          <KnotMark className="promise-letter-mark" />
          Written for {firstName(data.receiver)} · 11.02
        </p>
      </div>
    </section>
  );
}
