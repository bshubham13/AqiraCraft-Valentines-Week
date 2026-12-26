"use client";

import { useEffect, useRef } from "react";
import { KissMark } from "@/components/art/KissArt";
import { gsap } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import { firstName } from "@/lib/journey";
import type { MotionMode } from "./GatherChapter";

interface KissMessageProps {
  data: JourneyData;
  motionMode: MotionMode;
}

export default function KissMessage({ data, motionMode }: KissMessageProps) {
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
        ".kiss-note",
        { opacity: 0, y: 30, scale: 0.985 },
        { opacity: 1, y: 0, scale: 1, duration: 0.72 },
        0,
      )
        .fromTo(
          ".kiss-message-title",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.34 },
          0,
        )
        .fromTo(
          ".kiss-message-kicker",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.28 },
          0.02,
        )
        /* A breath of warmth clears across the card, softening it into view. */
        .fromTo(
          ".kiss-note-breath",
          { opacity: 0.8, scale: 0.6 },
          { opacity: 0, scale: 1.5, duration: 0.6, ease: "power1.out" },
          0.08,
        )
        .fromTo(
          ".kiss-note-para",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.32, stagger: 0.1 },
          0.2,
        )
        .fromTo(
          ".kiss-note-sign",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.26 },
          0.74,
        )
        /* The kiss is pressed onto the corner of the card last of all. */
        .fromTo(
          ".kiss-note-mark",
          { opacity: 0, scale: 1.5, filter: "blur(5px)" },
          { opacity: 0.92, scale: 1, filter: "blur(0px)", duration: 0.26, ease: "power3.in" },
          0.82,
        )
        .fromTo(
          ".kiss-message-foot",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.2 },
          0.86,
        );
    }, section);

    return () => ctx.revert();
  }, [motionMode]);

  return (
    <section
      className="kiss-message-section"
      id="kiss-message"
      ref={sectionRef}
      data-stage="message"
      aria-labelledby="kiss-message-heading"
    >
      <div className="kiss-message-warm" aria-hidden="true" />
      <div className="kiss-message-haze" aria-hidden="true" />
      <span className="kiss-message-side kiss-message-side--left micro micro--dim" aria-hidden="true">
        A word, nearer
      </span>
      <span className="kiss-message-side kiss-message-side--right micro micro--dim" aria-hidden="true">
        Read it slowly
      </span>

      <div className="kiss-message-inner">
        <p className="kiss-message-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          For {firstName(data.receiver)}
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>
        <h2 className="kiss-message-title" id="kiss-message-heading">
          Closer than <em>words.</em>
        </h2>

        <article className="kiss-note">
          <span className="kiss-note-edge" aria-hidden="true" />
          <span className="kiss-note-breath" aria-hidden="true" />

          <div className="kiss-note-body">
            {paragraphs.map((paragraph, index) => (
              <p className="kiss-note-para" key={index}>
                {paragraph}
              </p>
            ))}
          </div>

          <footer className="kiss-note-sign">
            <span className="kiss-note-sigrule" aria-hidden="true" />
            <span className="kiss-note-siglabel">Nearer than I can say,</span>
            <em>{data.giver}</em>
            <span className="kiss-note-mark" aria-hidden="true">
              <KissMark className="kiss-note-mark-svg" />
            </span>
          </footer>
        </article>

        <p className="kiss-message-foot micro micro--dim">
          <KissMark className="kiss-message-foot-mark" />
          Sealed with a kiss · 13.02
        </p>
      </div>
    </section>
  );
}
