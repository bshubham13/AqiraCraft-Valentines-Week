"use client";

import { useEffect, useRef } from "react";
import { HeartMark } from "@/components/art/KeepsakeArt";
import { gsap } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import { firstName } from "@/lib/journey";
import type { MotionMode } from "./GatherChapter";

interface ValentineMessageProps {
  data: JourneyData;
  motionMode: MotionMode;
}

export default function ValentineMessage({ data, motionMode }: ValentineMessageProps) {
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
        ".valentine-note",
        { opacity: 0, y: 32, scale: 0.985 },
        { opacity: 1, y: 0, scale: 1, duration: 0.72 },
        0,
      )
        .fromTo(
          ".valentine-message-title",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.34 },
          0,
        )
        .fromTo(
          ".valentine-message-kicker",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.28 },
          0.02,
        )
        /* A seam of gold foil opens across the head of the card. */
        .fromTo(
          ".valentine-note-foil",
          { xPercent: -70, opacity: 0 },
          { xPercent: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
          0.06,
        )
        .fromTo(
          ".valentine-note-heart",
          { opacity: 0, scale: 0.5, rotate: -10 },
          { opacity: 1, scale: 1, rotate: 0, duration: 0.3, ease: "expo.out" },
          0.18,
        )
        .fromTo(
          ".valentine-note-para",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.32, stagger: 0.1 },
          0.2,
        )
        .fromTo(
          ".valentine-note-sign",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.26 },
          0.74,
        )
        .fromTo(
          ".valentine-message-foot",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.2 },
          0.86,
        );
    }, section);

    return () => ctx.revert();
  }, [motionMode]);

  return (
    <section
      className="valentine-message-section"
      id="valentine-message"
      ref={sectionRef}
      data-stage="message"
      aria-labelledby="valentine-message-heading"
    >
      <div className="valentine-message-warm" aria-hidden="true" />
      <div className="valentine-message-haze" aria-hidden="true" />
      <span className="valentine-message-side valentine-message-side--left micro micro--dim" aria-hidden="true">
        The last letter
      </span>
      <span className="valentine-message-side valentine-message-side--right micro micro--dim" aria-hidden="true">
        Read it once more
      </span>

      <div className="valentine-message-inner">
        <p className="valentine-message-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          For {firstName(data.receiver)}
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>
        <h2 className="valentine-message-title" id="valentine-message-heading">
          Every day was <em>this.</em>
        </h2>

        <article className="valentine-note">
          <span className="valentine-note-edge" aria-hidden="true" />
          <span className="valentine-note-foil" aria-hidden="true" />
          <span className="valentine-note-heart" aria-hidden="true">
            <HeartMark className="valentine-note-heart-svg" />
          </span>

          <div className="valentine-note-body">
            {paragraphs.map((paragraph, index) => (
              <p className="valentine-note-para" key={index}>
                {paragraph}
              </p>
            ))}
          </div>

          <footer className="valentine-note-sign">
            <span className="valentine-note-sigrule" aria-hidden="true" />
            <span className="valentine-note-siglabel">With all of it, all at once,</span>
            <em>{data.giver}</em>
          </footer>
        </article>

        <p className="valentine-message-foot micro micro--dim">
          <HeartMark className="valentine-message-foot-mark" />
          The whole week, and then you · 14.02
        </p>
      </div>
    </section>
  );
}
