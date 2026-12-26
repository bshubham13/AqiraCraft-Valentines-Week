"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { HeartMark } from "@/components/art/KeepsakeArt";
import { gsap } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import { initialsFor } from "@/lib/journey";
import type { MotionMode } from "./GatherChapter";

const MOTES = [
  { left: 28, top: 30, size: 3, dur: 8.6, delay: 0.4, drift: 10 },
  { left: 66, top: 28, size: 2.4, dur: 9.9, delay: 1.3, drift: -11 },
  { left: 38, top: 56, size: 3.2, dur: 7.8, delay: 2.2, drift: 8 },
  { left: 60, top: 66, size: 2.6, dur: 10.4, delay: 0.9, drift: -9 },
  { left: 46, top: 76, size: 2, dur: 9.6, delay: 3.1, drift: 11 },
  { left: 74, top: 50, size: 2.4, dur: 8.9, delay: 1.8, drift: -7 },
  { left: 33, top: 22, size: 2.2, dur: 9.2, delay: 2.6, drift: 6 },
  { left: 54, top: 42, size: 1.8, dur: 10.8, delay: 0.6, drift: -10 },
];

interface ValentinePhotoProps {
  data: JourneyData;
  motionMode: MotionMode;
}

export default function ValentinePhoto({ data, motionMode }: ValentinePhotoProps) {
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
        ".valentine-frame",
        {
          opacity: 0,
          y: 30,
          scale: 0.95,
          rotateY: 8,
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
          ".valentine-photo-title",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.34 },
          0,
        )
        .fromTo(
          ".valentine-photo-lede",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.24 },
          0.08,
        )
        .fromTo(
          ".valentine-frame-light",
          { opacity: 0, scale: 0.7 },
          { opacity: 1, scale: 1, duration: 0.5 },
          0.14,
        )
        .fromTo(
          ".valentine-frame-crest",
          { opacity: 0, scale: 0.6, rotate: -8 },
          { opacity: 1, scale: 1, rotate: 0, duration: 0.3, ease: "expo.out" },
          0.5,
        )
        .fromTo(
          ".valentine-photo-caption",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.26 },
          0.72,
        );
    }, section);

    return () => ctx.revert();
  }, [motionMode]);

  return (
    <section
      className="valentine-photo-section"
      ref={sectionRef}
      data-stage="photo"
      aria-labelledby="valentine-photo-heading"
    >
      <div className="valentine-photo-ambient" aria-hidden="true" />
      <span className="valentine-photo-side valentine-photo-side--left micro micro--dim" aria-hidden="true">
        A photograph, when you have one
      </span>
      <span className="valentine-photo-side valentine-photo-side--right micro micro--dim" aria-hidden="true">
        Or just the two of you
      </span>

      <div className="valentine-photo-inner">
        <p className="valentine-photo-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          In a gilt frame
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>
        <h2 className="valentine-photo-title" id="valentine-photo-heading">
          Somewhere to <em>keep us.</em>
        </h2>
        <p className="valentine-photo-lede">
          The frame is already finished — gilded, glazed and warmed from within. A
          photograph can rest inside it whenever you&rsquo;re ready, or it can stay
          exactly as it is: the two of you, held in the light of the whole week.
        </p>

        <figure className="valentine-photo-figure">
          <div className="valentine-frame">
            <span className="valentine-frame-halo" aria-hidden="true" />
            <span className="valentine-frame-crest" aria-hidden="true">
              <HeartMark className="valentine-frame-crest-svg" />
            </span>
            <div className="valentine-frame-body">
              <span className="valentine-frame-grain" aria-hidden="true" />
              <div className="valentine-frame-pane">
                <span className="valentine-frame-light" aria-hidden="true" />
                <span className="valentine-frame-glow" aria-hidden="true" />
                <div className="valentine-frame-dust" aria-hidden="true">
                  {MOTES.map((mote, index) => (
                    <span
                      key={index}
                      className="valentine-frame-mote"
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
                <div className="valentine-frame-monogram" aria-hidden="true">
                  <span>{initials.first}</span>
                  <i>&amp;</i>
                  <span>{initials.second}</span>
                </div>
                <span className="valentine-frame-floor" aria-hidden="true" />
              </div>
            </div>
            <span className="valentine-frame-tag" aria-hidden="true">14 · 02</span>
          </div>

          <figcaption className="valentine-photo-caption">
            <p className="micro micro--gold">A photograph, when you have one</p>
            <p className="valentine-photo-note">
              Until then, just your{" "}
              <em>
                {initials.first} &amp; {initials.second}
              </em>{" "}
              in the gilt, still warm.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
