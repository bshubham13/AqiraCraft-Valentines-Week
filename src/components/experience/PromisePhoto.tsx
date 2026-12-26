"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { SealMark } from "@/components/art/PromiseArt";
import { gsap } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import { initialsFor } from "@/lib/journey";
import type { MotionMode } from "./GatherChapter";

const MOTES = [
  { left: 20, top: 28, size: 3, dur: 8.4, delay: 0.3, drift: 10 },
  { left: 72, top: 34, size: 2.4, dur: 9.8, delay: 1.2, drift: -12 },
  { left: 35, top: 58, size: 3.4, dur: 7.6, delay: 2.1, drift: 8 },
  { left: 61, top: 68, size: 2.6, dur: 10.1, delay: 0.8, drift: -9 },
  { left: 26, top: 78, size: 2, dur: 9.7, delay: 3.1, drift: 12 },
  { left: 80, top: 56, size: 2.6, dur: 8.8, delay: 1.7, drift: -7 },
  { left: 46, top: 20, size: 2.2, dur: 9.3, delay: 2.6, drift: 6 },
  { left: 55, top: 46, size: 1.8, dur: 10.5, delay: 0.5, drift: -10 },
  { left: 31, top: 42, size: 1.7, dur: 11.1, delay: 3.5, drift: 8 },
  { left: 69, top: 82, size: 2.1, dur: 9.6, delay: 2.2, drift: -8 },
];

interface PromisePhotoProps {
  data: JourneyData;
  motionMode: MotionMode;
}

export default function PromisePhoto({ data, motionMode }: PromisePhotoProps) {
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
        ".promise-frame",
        {
          opacity: 0,
          y: 30,
          scale: 0.95,
          rotateY: 8,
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
          ".promise-photo-title",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.34, ease: "expo.out" },
          0,
        )
        .fromTo(
          ".promise-photo-lede",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.24, ease: "expo.out" },
          0.08,
        )
        .fromTo(
          ".promise-photo-caption",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.26, ease: "expo.out" },
          0.72,
        );
    }, section);

    return () => ctx.revert();
  }, [motionMode]);

  return (
    <section
      className="promise-photo-section"
      ref={sectionRef}
      data-stage="photo"
      aria-labelledby="promise-photo-heading"
    >
      <div className="promise-photo-ambient" aria-hidden="true" />
      <span className="promise-photo-side promise-photo-side--left micro micro--dim" aria-hidden="true">
        A photograph, when you have one
      </span>
      <span className="promise-photo-side promise-photo-side--right micro micro--dim" aria-hidden="true">
        Or just the two of you
      </span>

      <div className="promise-photo-inner">
        <p className="promise-photo-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          A place for a memory
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>
        <h2 className="promise-photo-title" id="promise-photo-heading">
          Something worth <em>keeping.</em>
        </h2>
        <p className="promise-photo-lede">
          The frame is already finished — cut, engraved and warmed. A photograph
          can rest inside it whenever you&rsquo;re ready, or it can stay exactly
          as it is.
        </p>

        <figure className="promise-photo-figure">
          <div className="promise-frame">
            <span className="promise-frame-halo" aria-hidden="true" />
            <span className="promise-frame-grain" aria-hidden="true" />
            <div className="promise-frame-mat">
              <div className="promise-frame-interior">
                <span className="promise-frame-light" aria-hidden="true" />
                <span className="promise-frame-glow" aria-hidden="true" />
                <div className="promise-frame-dust" aria-hidden="true">
                  {MOTES.map((mote, index) => (
                    <span
                      key={index}
                      className="promise-frame-mote"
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
                <div className="promise-frame-monogram" aria-hidden="true">
                  <span>{initials.first}</span>
                  <i>&amp;</i>
                  <span>{initials.second}</span>
                </div>
                <SealMark className="promise-frame-mark" monogram="&" />
                <span className="promise-frame-floor" aria-hidden="true" />
              </div>
            </div>
            <span className="promise-frame-corner promise-frame-corner--tl" aria-hidden="true" />
            <span className="promise-frame-corner promise-frame-corner--tr" aria-hidden="true" />
            <span className="promise-frame-corner promise-frame-corner--bl" aria-hidden="true" />
            <span className="promise-frame-corner promise-frame-corner--br" aria-hidden="true" />
            <span className="promise-frame-tag" aria-hidden="true">11 · 02</span>
          </div>

          <figcaption className="promise-photo-caption">
            <p className="micro micro--gold">A photograph, when you have one</p>
            <p className="promise-photo-note">
              Until then, just your{" "}
              <em>
                {initials.first} &amp; {initials.second}
              </em>{" "}
              held in the lamplight.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
