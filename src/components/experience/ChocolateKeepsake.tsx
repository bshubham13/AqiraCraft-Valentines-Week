"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { gsap } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import { initialsFor } from "@/lib/journey";
import type { MotionMode } from "./GatherChapter";

const MOTES = [
  { left: 16, top: 22, size: 2.8, dur: 7.4, delay: 0.3, drift: 10 },
  { left: 78, top: 34, size: 2.2, dur: 8.6, delay: 1.2, drift: -12 },
  { left: 32, top: 58, size: 3.2, dur: 7, delay: 2.1, drift: 8 },
  { left: 64, top: 68, size: 2.4, dur: 9.2, delay: 0.8, drift: -9 },
  { left: 24, top: 76, size: 1.9, dur: 8.9, delay: 3.1, drift: 12 },
  { left: 82, top: 56, size: 2.5, dur: 7.8, delay: 1.7, drift: -7 },
  { left: 45, top: 16, size: 2.1, dur: 8.2, delay: 2.6, drift: 6 },
  { left: 57, top: 44, size: 1.8, dur: 9.7, delay: 0.5, drift: -10 },
  { left: 30, top: 39, size: 1.6, dur: 10.2, delay: 3.5, drift: 8 },
  { left: 72, top: 80, size: 2, dur: 8.7, delay: 2.2, drift: -8 },
];

interface ChocolateKeepsakeProps {
  data: JourneyData;
  motionMode: MotionMode;
}

export default function ChocolateKeepsake({
  data,
  motionMode,
}: ChocolateKeepsakeProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const initials = initialsFor(data);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || motionMode !== "enhanced") return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: {
          trigger: section,
          start: "top 62%",
          end: "top 14%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        ".cocoa-frame",
        {
          opacity: 0,
          y: 30,
          scale: 0.95,
          rotateY: -10,
          transformPerspective: 900,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateY: 0,
          duration: 0.72,
          ease: "expo.out",
          transformPerspective: 900,
        },
        0,
      )
        .fromTo(
          ".cocoa-keepsake-title",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.34, ease: "expo.out" },
          0,
        )
        .fromTo(
          ".cocoa-keepsake-lede",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.24, ease: "expo.out" },
          0.08,
        )
        .fromTo(
          ".cocoa-keepsake-caption",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.26, ease: "expo.out" },
          0.72,
        );
    }, section);

    return () => ctx.revert();
  }, [motionMode]);

  return (
    <section
      className="cocoa-keepsake-section"
      ref={sectionRef}
      data-stage="keepsake"
      aria-labelledby="cocoa-keepsake-heading"
    >
      <div className="cocoa-keepsake-ambient" aria-hidden="true" />
      <span className="cocoa-keepsake-side cocoa-keepsake-side--left micro micro--dim" aria-hidden="true">
        A photograph, when you have one
      </span>
      <span className="cocoa-keepsake-side cocoa-keepsake-side--right micro micro--dim" aria-hidden="true">
        Or just the two of you
      </span>

      <div className="cocoa-keepsake-inner">
        <p className="cocoa-keepsake-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          A place for two
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>
        <h2 className="cocoa-keepsake-title" id="cocoa-keepsake-heading">
          Something sweet to <em>remember.</em>
        </h2>
        <p className="cocoa-keepsake-lede">
          An oval frame, already complete — a photograph can join it whenever
          you&rsquo;re ready, or it can stay exactly as it is.
        </p>

        <figure className="cocoa-keepsake-figure">
          <div className="cocoa-frame">
            <span className="cocoa-frame-rim" aria-hidden="true" />
            <span className="cocoa-frame-beads" aria-hidden="true" />
            <div className="cocoa-frame-interior">
              <span className="cocoa-frame-light" aria-hidden="true" />
              <span className="cocoa-frame-candle" aria-hidden="true" />
              <span className="cocoa-frame-arch" aria-hidden="true" />
              <div className="cocoa-frame-dust" aria-hidden="true">
                {MOTES.map((mote, index) => (
                  <span
                    key={index}
                    className="cocoa-frame-mote"
                    style={
                      {
                        left: `${mote.left}%`,
                        top: `${mote.top}%`,
                        "--mote-size": `${mote.size}px`,
                        "--mote-dur": `${mote.dur}s`,
                        "--mote-delay": `${mote.delay}s`,
                        "--mote-drift": `${mote.drift}px`,
                      } as CSSProperties
                    }
                  />
                ))}
              </div>
              <div className="cocoa-frame-monogram" aria-hidden="true">
                <span>{initials.first}</span>
                <i>&amp;</i>
                <span>{initials.second}</span>
              </div>
              <span className="cocoa-frame-vine" aria-hidden="true" />
              <span className="cocoa-frame-floor" aria-hidden="true" />
            </div>
            <span className="cocoa-frame-clasp" aria-hidden="true" />
          </div>

          <figcaption className="cocoa-keepsake-caption">
            <p className="micro micro--gold">A photograph, when you have one</p>
            <p className="cocoa-keepsake-note">
              Until then, just your{" "}
              <em>
                {initials.first} &amp; {initials.second}
              </em>{" "}
              under the candlelight.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
