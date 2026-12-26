"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { KissMark } from "@/components/art/KissArt";
import { gsap } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import { initialsFor } from "@/lib/journey";
import type { MotionMode } from "./GatherChapter";

const MOTES = [
  { left: 30, top: 34, size: 3, dur: 8.6, delay: 0.4, drift: 10 },
  { left: 64, top: 30, size: 2.4, dur: 9.9, delay: 1.3, drift: -11 },
  { left: 40, top: 58, size: 3.2, dur: 7.8, delay: 2.2, drift: 8 },
  { left: 58, top: 68, size: 2.6, dur: 10.4, delay: 0.9, drift: -9 },
  { left: 48, top: 78, size: 2, dur: 9.6, delay: 3.1, drift: 11 },
  { left: 72, top: 52, size: 2.4, dur: 8.9, delay: 1.8, drift: -7 },
  { left: 35, top: 24, size: 2.2, dur: 9.2, delay: 2.6, drift: 6 },
  { left: 52, top: 44, size: 1.8, dur: 10.8, delay: 0.6, drift: -10 },
];

interface KissPhotoProps {
  data: JourneyData;
  motionMode: MotionMode;
}

export default function KissPhoto({ data, motionMode }: KissPhotoProps) {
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
        ".kiss-frame",
        {
          opacity: 0,
          y: 30,
          scale: 0.95,
          rotateY: 9,
          rotateX: 4,
          transformPerspective: 900,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateY: 0,
          rotateX: 0,
          duration: 0.74,
          transformPerspective: 900,
        },
        0,
      )
        .fromTo(
          ".kiss-photo-title",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.34 },
          0,
        )
        .fromTo(
          ".kiss-photo-lede",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.24 },
          0.08,
        )
        .fromTo(
          ".kiss-frame-light",
          { opacity: 0, scale: 0.7 },
          { opacity: 1, scale: 1, duration: 0.5 },
          0.14,
        )
        .fromTo(
          ".kiss-frame-kiss",
          { opacity: 0, scale: 0.6, filter: "blur(4px)" },
          { opacity: 0.85, scale: 1, filter: "blur(0px)", duration: 0.3, ease: "power2.out" },
          0.5,
        )
        .fromTo(
          ".kiss-photo-caption",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.26 },
          0.72,
        );
    }, section);

    return () => ctx.revert();
  }, [motionMode]);

  return (
    <section
      className="kiss-photo-section"
      ref={sectionRef}
      data-stage="photo"
      aria-labelledby="kiss-photo-heading"
    >
      <div className="kiss-photo-ambient" aria-hidden="true" />
      <span className="kiss-photo-side kiss-photo-side--left micro micro--dim" aria-hidden="true">
        A photograph, when you have one
      </span>
      <span className="kiss-photo-side kiss-photo-side--right micro micro--dim" aria-hidden="true">
        Or just the two of you
      </span>

      <div className="kiss-photo-inner">
        <p className="kiss-photo-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          Under the same glass
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>
        <h2 className="kiss-photo-title" id="kiss-photo-heading">
          A little nearer <em>every day.</em>
        </h2>
        <p className="kiss-photo-lede">
          The glass is already polished and lit from within. A photograph can rest
          behind it whenever you&rsquo;re ready, or it can stay exactly as it is:
          the two of you, close enough to fog it.
        </p>

        <figure className="kiss-photo-figure">
          <div className="kiss-frame">
            <span className="kiss-frame-halo" aria-hidden="true" />
            <span className="kiss-frame-grain" aria-hidden="true" />
            <div className="kiss-frame-oval">
              <span className="kiss-frame-light" aria-hidden="true" />
              <span className="kiss-frame-glow" aria-hidden="true" />
              <div className="kiss-frame-dust" aria-hidden="true">
                {MOTES.map((mote, index) => (
                  <span
                    key={index}
                    className="kiss-frame-mote"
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
              <div className="kiss-frame-monogram" aria-hidden="true">
                <span>{initials.first}</span>
                <i>&amp;</i>
                <span>{initials.second}</span>
              </div>
              <span className="kiss-frame-kiss" aria-hidden="true">
                <KissMark className="kiss-frame-kiss-svg" />
              </span>
              <span className="kiss-frame-floor" aria-hidden="true" />
            </div>
            <span className="kiss-frame-tag" aria-hidden="true">13 · 02</span>
          </div>

          <figcaption className="kiss-photo-caption">
            <p className="micro micro--gold">A photograph, when you have one</p>
            <p className="kiss-photo-note">
              Until then, just your{" "}
              <em>
                {initials.first} &amp; {initials.second}
              </em>{" "}
              behind the glass, still warm.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
