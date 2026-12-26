"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ShelterArm } from "@/components/art/HugArt";
import { gsap } from "@/lib/gsap";
import { firstName } from "@/lib/journey";
import type { JourneyData } from "@/lib/journey";
import type { MotionMode } from "./GatherChapter";
import type { ParticleEngine } from "@/lib/particle-engine";

const MOTES = [
  { left: 16, top: 30, size: 3, dur: 9.4, delay: 0.4, drift: 12 },
  { left: 78, top: 36, size: 2.4, dur: 10.8, delay: 1.4, drift: -10 },
  { left: 32, top: 62, size: 3.4, dur: 8.2, delay: 2.2, drift: 9 },
  { left: 64, top: 70, size: 2.6, dur: 11.2, delay: 0.9, drift: -11 },
  { left: 24, top: 82, size: 2.2, dur: 10.4, delay: 3.1, drift: 13 },
  { left: 84, top: 60, size: 2.8, dur: 9.1, delay: 1.8, drift: -8 },
  { left: 44, top: 22, size: 2.2, dur: 10.9, delay: 2.7, drift: 7 },
  { left: 56, top: 48, size: 1.8, dur: 12.1, delay: 0.6, drift: -12 },
  { left: 39, top: 44, size: 1.7, dur: 11.4, delay: 3.6, drift: 9 },
  { left: 71, top: 84, size: 2.3, dur: 10.2, delay: 2.4, drift: -9 },
];

interface ShelterChapterProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
}

export default function ShelterChapter({ data, engineRef, motionMode }: ShelterChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [held, setHeld] = useState(false);
  const [everHeld, setEverHeld] = useState(false);
  const name = firstName(data.receiver);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || motionMode !== "enhanced") return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          invalidateOnRefresh: true,
          onToggle: (self) => {
            if (self.isActive) engineRef.current?.setMode("ambient");
          },
        },
      });

      tl.fromTo(
        ".shelter-light",
        { opacity: 0.1, scale: 0.8 },
        { opacity: 0.95, scale: 1, duration: 0.42, ease: "power1.inOut" },
        0,
      )
        .fromTo(
          ".shelter-word",
          { opacity: 0.02, scale: 0.96 },
          { opacity: 0.14, scale: 1.03, duration: 0.8, ease: "none" },
          0,
        )
        .to(".shelter-cue", { opacity: 0, y: 8, duration: 0.08, ease: "power1.in" }, 0.02)
        .to(".shelter-preface", { opacity: 0.62, duration: 0.12 }, 0.04)
        /* The arms of light arrive from the two lower edges. */
        .fromTo(
          ".shelter-arm--left",
          { xPercent: -16, yPercent: 22, rotate: -9, scale: 1.08, opacity: 0 },
          { xPercent: -2, yPercent: 6, rotate: -2, scale: 1.02, opacity: 0.85, duration: 0.34, ease: "power1.out" },
          0,
        )
        .fromTo(
          ".shelter-arm--right",
          { xPercent: 16, yPercent: 22, rotate: 9, scale: 1.08, opacity: 0 },
          { xPercent: 2, yPercent: 6, rotate: 2, scale: 1.02, opacity: 0.85, duration: 0.34, ease: "power1.out" },
          0,
        )
        /* They rise and curve inward around the name. */
        .to(
          ".shelter-arm--left",
          { xPercent: 0, yPercent: 0, rotate: 0, scale: 1, opacity: 1, duration: 0.3, ease: "power2.out" },
          0.34,
        )
        .to(
          ".shelter-arm--right",
          { xPercent: 0, yPercent: 0, rotate: 0, scale: 1, opacity: 1, duration: 0.3, ease: "power2.out" },
          0.34,
        )
        .fromTo(
          ".shelter-arm-edge",
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.46, ease: "none" },
          0.16,
        )
        .fromTo(
          ".shelter-name",
          { opacity: 0.16, yPercent: 6, scale: 0.94, filter: "blur(2px)" },
          { opacity: 1, yPercent: 0, scale: 1, filter: "blur(0px)", duration: 0.58, ease: "power1.out" },
          0.18,
        )
        /* The last, gentle settle — the embrace holds. */
        .to(
          ".shelter-arm--left",
          { xPercent: 1.6, yPercent: -1.6, rotate: 0.6, duration: 0.34, ease: "sine.inOut" },
          0.64,
        )
        .to(
          ".shelter-arm--right",
          { xPercent: -1.6, yPercent: -1.6, rotate: -0.6, duration: 0.34, ease: "sine.inOut" },
          0.64,
        )
        .fromTo(
          ".shelter-seam",
          { opacity: 0, scaleY: 0.3 },
          { opacity: 0.9, scaleY: 1, duration: 0.24, ease: "power2.out" },
          0.62,
        )
        .to(".shelter-word", { opacity: 0.06, duration: 0.18 }, 0.84)
        .fromTo(
          ".shelter-closer",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.14, ease: "expo.out" },
          0.84,
        )
        .fromTo(
          ".shelter-tie",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.1, ease: "expo.out" },
          0.9,
        )
        .fromTo(
          ".shelter-foot",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.1, ease: "expo.out" },
          0.94,
        );
    }, section);

    return () => ctx.revert();
  }, [engineRef, motionMode]);

  const press = () => {
    setHeld(true);
    if (!everHeld) setEverHeld(true);
    engineRef.current?.setMode("ambient");
  };
  const release = () => setHeld(false);

  return (
    <section
      className={`shelter-section${held ? " is-held" : ""}${everHeld ? " is-warm" : ""}`}
      ref={sectionRef}
      data-stage="shelter"
      aria-labelledby="shelter-heading"
    >
      <div className="shelter-sticky">
        <div className="shelter-light" aria-hidden="true" />
        <div className="shelter-vignette" aria-hidden="true" />
        <div className="shelter-dust" aria-hidden="true">
          {MOTES.map((mote, index) => (
            <span
              key={index}
              className="shelter-mote"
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

        <span className="shelter-word" aria-hidden="true">
          held
        </span>

        <p className="shelter-preface">
          Come here — no need to say anything at all.
        </p>
        <p className="shelter-cue micro micro--gold">
          <span className="shelter-cue-rule" aria-hidden="true" />
          Press, and hold
          <span className="shelter-cue-rule" aria-hidden="true" />
        </p>

        <div className="shelter-stage">
          <div className="shelter-embrace" aria-hidden="true">
            <ShelterArm side="left" className="shelter-arm shelter-arm--left" />
            <ShelterArm side="right" className="shelter-arm shelter-arm--right" />
            <span className="shelter-seam" />
          </div>
          <span className="shelter-heart" aria-hidden="true" />
          <h2 className="shelter-name" id="shelter-heading">
            <span className="shelter-name-first">{name}</span>
            <span className="shelter-name-second">held</span>
          </h2>

          <button
            type="button"
            className="shelter-holdbtn"
            aria-pressed={held}
            aria-label="Press and hold to draw the warmth close; release to let it breathe out"
            onPointerDown={press}
            onPointerUp={release}
            onPointerLeave={release}
            onPointerCancel={release}
            onKeyDown={(event) => {
              if (event.key === " " || event.key === "Enter") {
                event.preventDefault();
                press();
              }
            }}
            onKeyUp={(event) => {
              if (event.key === " " || event.key === "Enter") release();
            }}
            onBlur={release}
          />
        </div>

        <p className="shelter-closer">
          Safe. Warm. <em>In no hurry to let go.</em>
        </p>
        <p className={`shelter-tie micro${held ? " is-done" : ""}`} aria-live="polite">
          <span className="shelter-tie-rule" aria-hidden="true" />
          {held ? "Held close" : everHeld ? "Breathing out" : "Arms open, then closed"}
          <span className="shelter-tie-rule" aria-hidden="true" />
        </p>
        <p className="shelter-foot micro micro--dim" aria-hidden="true">
          Hug Day · 12 February · stay as long as you like
        </p>
      </div>

      <p className="sr-only">
        Two great arms of warm light enter from the left and right edges and close
        around {name}&rsquo;s name as you scroll, their light meeting in a seam of
        golden dust. Press and hold anywhere on the stage to draw the warmth close
        and feel a heartbeat of light; release and it breathes out. Scrolling alone
        completes the embrace.
      </p>
    </section>
  );
}
