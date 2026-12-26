"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { gsap } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import { initialsFor } from "@/lib/journey";
import type { MotionMode } from "./GatherChapter";

interface PhotoStageProps {
  data: JourneyData;
  motionMode: MotionMode;
}

const MOTES = [
  { left: 16, top: 26, size: 3.2, dur: 6.4, delay: 0.2, drift: 10 },
  { left: 74, top: 34, size: 2.2, dur: 7.8, delay: 1.1, drift: -12 },
  { left: 34, top: 58, size: 2.8, dur: 8.6, delay: 2.3, drift: 8 },
  { left: 62, top: 68, size: 3.6, dur: 6.9, delay: 0.7, drift: -9 },
  { left: 22, top: 76, size: 2, dur: 9.2, delay: 3.1, drift: 13 },
  { left: 83, top: 56, size: 2.6, dur: 7.2, delay: 1.8, drift: -7 },
  { left: 46, top: 18, size: 2.2, dur: 8.1, delay: 2.7, drift: 6 },
  { left: 56, top: 44, size: 1.8, dur: 9.8, delay: 0.4, drift: -11 },
  { left: 28, top: 40, size: 1.6, dur: 10.4, delay: 3.6, drift: 9 },
  { left: 70, top: 82, size: 2, dur: 8.8, delay: 2, drift: -8 },
];

export default function PhotoStage({ data, motionMode }: PhotoStageProps) {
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
          end: "top 16%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        ".photo-frame",
        { opacity: 0, y: 24, scale: 0.975 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "expo.out" },
        0,
      )
        .fromTo(
          ".photo-title",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.34, ease: "expo.out" },
          0,
        )
        .fromTo(
          ".photo-caption",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.26, ease: "expo.out" },
          0.74,
        );
    }, section);

    return () => {
      ctx.revert();
    };
  }, [motionMode]);

  return (
    <section
      className="photo-section"
      ref={sectionRef}
      data-stage="photo"
      aria-labelledby="photo-heading"
    >
      <div className="photo-ambient" aria-hidden="true" />
      <div className="photo-inner">
        <p className="photo-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          A place for two
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>
        <h2 className="photo-title" id="photo-heading">
          Some things are better <em>kept.</em>
        </h2>

        <figure className="photo-figure">
          <div className="photo-frame">
            <div className="photo-interior">
              <span className="photo-light" aria-hidden="true" />
              <div className="photo-dust" aria-hidden="true">
                {MOTES.map((mote, index) => (
                  <span
                    key={index}
                    className="mote"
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
              <div className="photo-monogram" aria-hidden="true">
                <span>{initials.first}</span>
                <i>&amp;</i>
                <span>{initials.second}</span>
              </div>
              <span className="photo-floor" aria-hidden="true" />
            </div>
            <span className="frame-corner frame-corner--tl" aria-hidden="true" />
            <span className="frame-corner frame-corner--tr" aria-hidden="true" />
            <span className="frame-corner frame-corner--bl" aria-hidden="true" />
            <span className="frame-corner frame-corner--br" aria-hidden="true" />
          </div>

          <figcaption className="photo-caption">
            <p className="micro micro--gold">A photograph, when you have one</p>
            <p className="photo-note">
              Until then, just your{" "}
              <em>
                {initials.first} &amp; {initials.second}
              </em>{" "}
              in the warm light.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
