"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { gsap } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import { initialsFor } from "@/lib/journey";
import type { MotionMode } from "./GatherChapter";

const MOTES = [
  { left: 18, top: 26, size: 3, dur: 8.2, delay: 0.3, drift: 10 },
  { left: 74, top: 32, size: 2.4, dur: 9.6, delay: 1.2, drift: -12 },
  { left: 33, top: 56, size: 3.6, dur: 7.4, delay: 2.1, drift: 8 },
  { left: 63, top: 66, size: 2.6, dur: 10.2, delay: 0.8, drift: -9 },
  { left: 24, top: 76, size: 2, dur: 9.9, delay: 3.1, drift: 12 },
  { left: 82, top: 54, size: 2.6, dur: 8.6, delay: 1.7, drift: -7 },
  { left: 45, top: 18, size: 2.2, dur: 9.1, delay: 2.6, drift: 6 },
  { left: 57, top: 44, size: 1.8, dur: 10.7, delay: 0.5, drift: -10 },
  { left: 30, top: 40, size: 1.7, dur: 11.2, delay: 3.5, drift: 8 },
  { left: 71, top: 80, size: 2.1, dur: 9.7, delay: 2.2, drift: -8 },
];

interface TeddyPhotoProps {
  data: JourneyData;
  motionMode: MotionMode;
}

export default function TeddyPhoto({ data, motionMode }: TeddyPhotoProps) {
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
        ".teddy-frame",
        {
          opacity: 0,
          y: 30,
          scale: 0.95,
          rotateY: -9,
          rotateX: 5,
          transformPerspective: 900,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateY: 0,
          rotateX: 0,
          duration: 0.72,
          ease: "expo.out",
          transformPerspective: 900,
        },
        0,
      )
        .fromTo(
          ".teddy-photo-title",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.34, ease: "expo.out" },
          0,
        )
        .fromTo(
          ".teddy-photo-lede",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.24, ease: "expo.out" },
          0.08,
        )
        .fromTo(
          ".teddy-photo-caption",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.26, ease: "expo.out" },
          0.72,
        );
    }, section);

    return () => ctx.revert();
  }, [motionMode]);

  return (
    <section
      className="teddy-photo-section"
      ref={sectionRef}
      data-stage="photo"
      aria-labelledby="teddy-photo-heading"
    >
      <div className="teddy-photo-ambient" aria-hidden="true" />
      <span className="teddy-photo-side teddy-photo-side--left micro micro--dim" aria-hidden="true">
        A photograph, when you have one
      </span>
      <span className="teddy-photo-side teddy-photo-side--right micro micro--dim" aria-hidden="true">
        Or just the two of you
      </span>

      <div className="teddy-photo-inner">
        <p className="teddy-photo-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          A place for a memory
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>
        <h2 className="teddy-photo-title" id="teddy-photo-heading">
          Something warm to <em>keep.</em>
        </h2>
        <p className="teddy-photo-lede">
          The frame is already finished — stitched, warm, and waiting. A
          photograph can rest inside it whenever you&rsquo;re ready, or it can
          stay exactly as it is.
        </p>

        <figure className="teddy-photo-figure">
          <div className="teddy-frame">
            <span className="teddy-frame-halo" aria-hidden="true" />
            <span className="teddy-frame-stitch" aria-hidden="true" />
            <div className="teddy-frame-mat">
              <div className="teddy-frame-interior">
                <span className="teddy-frame-light" aria-hidden="true" />
                <span className="teddy-frame-glow" aria-hidden="true" />
                <div className="teddy-frame-dust" aria-hidden="true">
                  {MOTES.map((mote, index) => (
                    <span
                      key={index}
                      className="teddy-frame-mote"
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
                <div className="teddy-frame-monogram" aria-hidden="true">
                  <span>{initials.first}</span>
                  <i>&amp;</i>
                  <span>{initials.second}</span>
                </div>
                <span className="teddy-frame-heart" aria-hidden="true" />
                <span className="teddy-frame-floor" aria-hidden="true" />
              </div>
            </div>
            <span className="teddy-frame-tag" aria-hidden="true">10 · 02</span>
          </div>

          <figcaption className="teddy-photo-caption">
            <p className="micro micro--gold">A photograph, when you have one</p>
            <p className="teddy-photo-note">
              Until then, just your{" "}
              <em>
                {initials.first} &amp; {initials.second}
              </em>{" "}
              under the lamplight.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
