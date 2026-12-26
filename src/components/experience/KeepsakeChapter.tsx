"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { Filigree, HeartBevel, HeartClipDefs } from "@/components/art/KeepsakeArt";
import { gsap } from "@/lib/gsap";
import { DAYS, initialsFor } from "@/lib/journey";
import type { JourneyData } from "@/lib/journey";
import type { MotionMode } from "./GatherChapter";
import type { ParticleEngine } from "@/lib/particle-engine";

const MOTES = [
  { left: 20, top: 30, size: 3, dur: 9.4, delay: 0.4, drift: 12 },
  { left: 76, top: 38, size: 2.4, dur: 10.8, delay: 1.4, drift: -10 },
  { left: 34, top: 60, size: 3.4, dur: 8.2, delay: 2.2, drift: 9 },
  { left: 64, top: 68, size: 2.6, dur: 11.2, delay: 0.9, drift: -11 },
  { left: 26, top: 78, size: 2.2, dur: 10.4, delay: 3.1, drift: 13 },
  { left: 82, top: 58, size: 2.8, dur: 9.1, delay: 1.8, drift: -8 },
  { left: 46, top: 22, size: 2.2, dur: 10.9, delay: 2.7, drift: 7 },
  { left: 56, top: 46, size: 1.8, dur: 12.1, delay: 0.6, drift: -12 },
  { left: 41, top: 44, size: 1.7, dur: 11.4, delay: 3.6, drift: 9 },
  { left: 70, top: 82, size: 2.3, dur: 10.2, delay: 2.4, drift: -9 },
];

const WEEK = DAYS.slice(0, 7);

interface KeepsakeChapterProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
}

export default function KeepsakeChapter({ data, engineRef, motionMode }: KeepsakeChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, base: 0, moved: 0 });
  const spin = useRef(0);
  const initials = initialsFor(data);

  const applyTilt = () => {
    if (tiltRef.current) {
      tiltRef.current.style.transform = `rotateY(${spin.current.toFixed(2)}deg)`;
    }
  };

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
        ".keepsake-light",
        { opacity: 0.1, scale: 0.8 },
        { opacity: 0.6, scale: 1.05, duration: 0.4, ease: "power1.inOut" },
        0,
      )
        .fromTo(
          ".keepsake-word",
          { opacity: 0.02, scale: 0.96 },
          { opacity: 0.13, scale: 1.03, duration: 0.8, ease: "none" },
          0,
        )
        .to(".keepsake-cue", { opacity: 0, y: 8, duration: 0.08, ease: "power1.in" }, 0.02)
        .to(".keepsake-preface", { opacity: 0.45, duration: 0.16 }, 0.04)
        /* The heart rises out of the box, catching light. */
        .fromTo(
          ".keepsake-heartwrap",
          { opacity: 0.15, yPercent: 40, scale: 0.8, rotate: -4 },
          { opacity: 1, yPercent: 0, scale: 1, rotate: 0, duration: 0.4, ease: "power2.out" },
          0.03,
        )
        .fromTo(
          ".keepsake-heart-glow",
          { opacity: 0.1, scale: 0.7 },
          { opacity: 0.9, scale: 1, duration: 0.4, ease: "power1.out" },
          0.1,
        )
        /* The gold light pours up into the glass. */
        .fromTo(
          ".keepsake-heart-fill",
          { yPercent: 108 },
          { yPercent: 0, duration: 0.42, ease: "power1.inOut" },
          0.32,
        )
        .fromTo(
          ".keepsake-heart-shine",
          { opacity: 0, xPercent: -40 },
          { opacity: 0.8, xPercent: 40, duration: 0.34, ease: "none" },
          0.34,
        )
        /* The light overflows the rim and floods the table. */
        .fromTo(
          ".keepsake-overflow",
          { opacity: 0, scale: 0.5 },
          { opacity: 0.9, scale: 1.1, duration: 0.3, ease: "power1.out" },
          0.66,
        )
        .to(".keepsake-light", { opacity: 0.96, scale: 1.3, duration: 0.26 }, 0.66)
        .to(".keepsake-heart-glow", { opacity: 1, scale: 1.12, duration: 0.26 }, 0.7)
        /* The names are lit inside the glass. */
        .fromTo(
          ".keepsake-heart-names",
          { opacity: 0, scale: 0.9, filter: "blur(3px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.22, ease: "expo.out" },
          0.8,
        )
        .fromTo(
          ".keepsake-week",
          { opacity: 0.4 },
          { opacity: 0.95, duration: 0.16 },
          0.82,
        )
        .fromTo(
          ".keepsake-closer",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.14, ease: "expo.out" },
          0.84,
        )
        .fromTo(
          ".keepsake-tie",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.1, ease: "expo.out" },
          0.9,
        )
        .fromTo(
          ".keepsake-foot",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.1, ease: "expo.out" },
          0.94,
        );
    }, section);

    return () => ctx.revert();
  }, [engineRef, motionMode]);

  const onPointerDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    drag.current.active = true;
    drag.current.startX = event.clientX;
    drag.current.base = spin.current;
    drag.current.moved = 0;
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (!drag.current.active) return;
    const dx = event.clientX - drag.current.startX;
    drag.current.moved = Math.max(drag.current.moved, Math.abs(dx));
    spin.current = Math.max(-34, Math.min(34, drag.current.base + dx * 0.34));
    applyTilt();
  };

  const onPointerUp = () => {
    drag.current.active = false;
  };

  const onHeartClick = () => {
    if (drag.current.moved > 8) {
      drag.current.moved = 0;
      return;
    }
    spin.current = spin.current > 12 ? -18 : 20;
    applyTilt();
  };

  return (
    <section
      className="keepsake-section"
      ref={sectionRef}
      data-stage="keepsake"
      aria-labelledby="keepsake-heading"
    >
      <HeartClipDefs />
      <div className="keepsake-sticky">
        <div className="keepsake-light" aria-hidden="true" />
        <div className="keepsake-vignette" aria-hidden="true" />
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

        <span className="keepsake-word" aria-hidden="true">
          always
        </span>

        <p className="keepsake-preface">The whole week, kept in one place.</p>
        <p className="keepsake-cue micro micro--gold">
          <span className="keepsake-cue-rule" aria-hidden="true" />
          Scroll, and lift the heart
          <span className="keepsake-cue-rule" aria-hidden="true" />
        </p>

        <div className="keepsake-stage">
          <div className="keepsake-scene">
            <span className="keepsake-shadow" aria-hidden="true" />

            <div className="keepsake-lid" aria-hidden="true">
              <span className="keepsake-lid-face" />
              <div className="keepsake-week">
                <span className="keepsake-week-head">The week, engraved</span>
                <div className="keepsake-week-grid">
                  {WEEK.map((day) => (
                    <span className="keepsake-week-day" key={day.day}>
                      <em>{day.number}</em>
                      {day.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="keepsake-box" aria-hidden="true">
              <span className="keepsake-interior" />
              <span className="keepsake-overflow" />
              <Filigree className="keepsake-filigree keepsake-filigree--tl" />
              <Filigree className="keepsake-filigree keepsake-filigree--br" />
              <span className="keepsake-rim" />
            </div>

            <div className="keepsake-heartwrap">
              <span className="keepsake-heart-glow" aria-hidden="true" />
              <div className="keepsake-heart-tilt" ref={tiltRef}>
                <div className="keepsake-heart8">
                  <div className="keepsake-heart-glass" aria-hidden="true">
                    <span className="keepsake-heart-face" />
                    <span className="keepsake-heart-facets" />
                    <span className="keepsake-heart-fill" />
                    <span className="keepsake-heart-shine" />
                  </div>
                  <HeartBevel className="keepsake-heart-bevel" />
                  <span className="keepsake-heart-monogram" aria-hidden="true">
                    {initials.first}
                    <i>&amp;</i>
                    {initials.second}
                  </span>
                  <span className="keepsake-heart-names">
                    <span>{data.giver}</span>
                    <i>&amp;</i>
                    <span>{data.receiver}</span>
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="keepsake-heart-turn"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onClick={onHeartClick}
                aria-label="Turn the keepsake heart in the light, or just keep scrolling"
              />
            </div>
          </div>
        </div>

        <h2 className="sr-only" id="keepsake-heading">
          The whole week, kept in one heart
        </h2>

        <p className="keepsake-closer">
          Seven days, and then <em>you.</em>
        </p>
        <p className="keepsake-tie micro">
          <span className="keepsake-tie-rule" aria-hidden="true" />
          Turn the heart, if you like
          <span className="keepsake-tie-rule" aria-hidden="true" />
        </p>
        <p className="keepsake-foot micro micro--dim" aria-hidden="true">
          Valentine Day · 14 February · always
        </p>
      </div>

      <p className="sr-only">
        A lacquered keepsake box stands open on velvet, its lid engraved with the
        seven days of the week. As you scroll, a heart of layered glass rises out
        of the box and golden light pours up into it until it brims and overflows
        across the table. Both of your names are lit inside the glass. You can
        drag the heart to turn it in the light; scrolling alone fills it.
      </p>
    </section>
  );
}
