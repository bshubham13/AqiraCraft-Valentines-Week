"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { gsap } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import { initialsFor } from "@/lib/journey";
import type { MotionMode } from "./GatherChapter";

const MOTES = [
  { left: 18, top: 24, size: 2.8, dur: 7.2, delay: 0.3, drift: 9 },
  { left: 76, top: 38, size: 2.2, dur: 8.4, delay: 1.2, drift: -11 },
  { left: 34, top: 57, size: 3.4, dur: 6.8, delay: 2.1, drift: 7 },
  { left: 64, top: 66, size: 2.6, dur: 9.1, delay: 0.8, drift: -8 },
  { left: 24, top: 78, size: 1.9, dur: 8.8, delay: 3.2, drift: 12 },
  { left: 82, top: 58, size: 2.4, dur: 7.6, delay: 1.8, drift: -6 },
  { left: 44, top: 18, size: 2.1, dur: 8.2, delay: 2.6, drift: 6 },
  { left: 58, top: 46, size: 1.7, dur: 9.6, delay: 0.5, drift: -10 },
  { left: 30, top: 41, size: 1.6, dur: 10.1, delay: 3.5, drift: 8 },
  { left: 71, top: 82, size: 2, dur: 8.9, delay: 2.2, drift: -7 },
];

interface ProposeKeepsakeProps {
  data: JourneyData;
  motionMode: MotionMode;
}

export default function ProposeKeepsake({
  data,
  motionMode,
}: ProposeKeepsakeProps) {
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
        ".keepsake-frame",
        {
          opacity: 0,
          y: 30,
          scale: 0.96,
          rotateY: -9,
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
          ".keepsake-title",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.34, ease: "expo.out" },
          0,
        )
        .fromTo(
          ".keepsake-caption",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.26, ease: "expo.out" },
          0.72,
        );
    }, section);

    return () => ctx.revert();
  }, [motionMode]);

  return (
    <section
      className="keepsake-section"
      ref={sectionRef}
      data-stage="keepsake"
      aria-labelledby="keepsake-heading"
    >
      <div className="keepsake-ambient" aria-hidden="true" />
      <div className="keepsake-inner">
        <p className="keepsake-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          A place for two
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>
        <h2 className="keepsake-title" id="keepsake-heading">
          Some moments ask to be <em>kept.</em>
        </h2>

        <figure className="keepsake-figure">
          <div className="keepsake-frame">
            <span className="keepsake-rim" aria-hidden="true" />
            <div className="keepsake-interior">
              <span className="keepsake-arch" aria-hidden="true" />
              <span className="keepsake-light" aria-hidden="true" />
              <span className="keepsake-candle" aria-hidden="true" />
              <div className="keepsake-dust" aria-hidden="true">
                {MOTES.map((mote, index) => (
                  <span
                    key={index}
                    className="keepsake-mote"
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
              <div className="keepsake-monogram" aria-hidden="true">
                <span>{initials.first}</span>
                <i>&amp;</i>
                <span>{initials.second}</span>
              </div>
              <span className="keepsake-ringline" aria-hidden="true" />
              <span className="keepsake-floor" aria-hidden="true" />
            </div>
            <span className="keepsake-corner keepsake-corner--tl" aria-hidden="true" />
            <span className="keepsake-corner keepsake-corner--tr" aria-hidden="true" />
            <span className="keepsake-corner keepsake-corner--bl" aria-hidden="true" />
            <span className="keepsake-corner keepsake-corner--br" aria-hidden="true" />
          </div>

          <figcaption className="keepsake-caption">
            <p className="micro micro--gold">A photograph, when you have one</p>
            <p className="keepsake-note">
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
