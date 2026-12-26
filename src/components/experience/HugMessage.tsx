"use client";

import { useEffect, useRef } from "react";
import { HugMark } from "@/components/art/HugArt";
import { gsap } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import { firstName } from "@/lib/journey";
import type { MotionMode } from "./GatherChapter";

interface HugMessageProps {
  data: JourneyData;
  motionMode: MotionMode;
}

export default function HugMessage({ data, motionMode }: HugMessageProps) {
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
          start: "top 54%",
          end: "top 8%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        ".hug-note",
        { opacity: 0, y: 30, scale: 0.985 },
        { opacity: 1, y: 0, scale: 1, duration: 0.72 },
        0,
      )
        .fromTo(
          ".hug-message-title",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.34 },
          0,
        )
        .fromTo(
          ".hug-message-kicker",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.28 },
          0.02,
        )
        /* The shawl of light unfolds from above and settles over the note. */
        .fromTo(
          ".hug-note-drape",
          { yPercent: -46, scaleY: 0.55, opacity: 0, skewY: -2.4 },
          { yPercent: 0, scaleY: 1, opacity: 0.62, skewY: 0, duration: 0.6, ease: "power2.out" },
          0.06,
        )
        .fromTo(
          ".hug-note-fold",
          { xPercent: -30, opacity: 0 },
          { xPercent: 120, opacity: 0.8, duration: 0.5, ease: "none" },
          0.24,
        )
        .to(".hug-note-fold", { opacity: 0, duration: 0.16 }, 0.7)
        .fromTo(
          ".hug-note-para",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.32, stagger: 0.1 },
          0.24,
        )
        .fromTo(
          ".hug-note-sign",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.26 },
          0.76,
        )
        .fromTo(
          ".hug-note-mark",
          { opacity: 0, scale: 0.7, rotate: -8 },
          { opacity: 1, scale: 1, rotate: 0, duration: 0.24, ease: "expo.out" },
          0.82,
        )
        .fromTo(
          ".hug-message-foot",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.2 },
          0.84,
        );
    }, section);

    return () => ctx.revert();
  }, [motionMode]);

  return (
    <section
      className="hug-message-section"
      id="hug-message"
      ref={sectionRef}
      data-stage="message"
      aria-labelledby="hug-message-heading"
    >
      <div className="hug-message-warm" aria-hidden="true" />
      <div className="hug-message-haze" aria-hidden="true" />
      <span className="hug-message-side hug-message-side--left micro micro--dim" aria-hidden="true">
        A word, held
      </span>
      <span className="hug-message-side hug-message-side--right micro micro--dim" aria-hidden="true">
        Read it unhurried
      </span>

      <div className="hug-message-inner">
        <p className="hug-message-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          For {firstName(data.receiver)}
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>
        <h2 className="hug-message-title" id="hug-message-heading">
          No need to <em>say anything.</em>
        </h2>

        <article className="hug-note">
          <span className="hug-note-edge" aria-hidden="true" />
          <span className="hug-note-drape" aria-hidden="true" />
          <span className="hug-note-fold" aria-hidden="true" />

          <div className="hug-note-body">
            {paragraphs.map((paragraph, index) => (
              <p className="hug-note-para" key={index}>
                {paragraph}
              </p>
            ))}
          </div>

          <footer className="hug-note-sign">
            <span className="hug-note-sigrule" aria-hidden="true" />
            <span className="hug-note-siglabel">Warmly, and without hurry,</span>
            <em>{data.giver}</em>
            <span className="hug-note-mark" aria-hidden="true">
              <HugMark className="hug-note-mark-svg" />
            </span>
          </footer>
        </article>

        <p className="hug-message-foot micro micro--dim">
          <HugMark className="hug-message-foot-mark" />
          Held, and holding on · 12.02
        </p>
      </div>
    </section>
  );
}
