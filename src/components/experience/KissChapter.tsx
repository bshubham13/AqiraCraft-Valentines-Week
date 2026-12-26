"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Candle, Flame, KissMark } from "@/components/art/KissArt";
import { gsap } from "@/lib/gsap";
import { firstName } from "@/lib/journey";
import type { JourneyData } from "@/lib/journey";
import type { MotionMode } from "./GatherChapter";
import type { ParticleEngine } from "@/lib/particle-engine";

const MOTES = [
  { left: 22, top: 34, size: 3, dur: 9.4, delay: 0.4, drift: 12 },
  { left: 74, top: 40, size: 2.4, dur: 10.8, delay: 1.4, drift: -10 },
  { left: 36, top: 58, size: 3.4, dur: 8.2, delay: 2.2, drift: 9 },
  { left: 62, top: 66, size: 2.6, dur: 11.2, delay: 0.9, drift: -11 },
  { left: 28, top: 76, size: 2.2, dur: 10.4, delay: 3.1, drift: 13 },
  { left: 80, top: 56, size: 2.8, dur: 9.1, delay: 1.8, drift: -8 },
  { left: 48, top: 26, size: 2.2, dur: 10.9, delay: 2.7, drift: 7 },
  { left: 54, top: 48, size: 1.8, dur: 12.1, delay: 0.6, drift: -12 },
  { left: 43, top: 46, size: 1.7, dur: 11.4, delay: 3.6, drift: 9 },
  { left: 68, top: 80, size: 2.3, dur: 10.2, delay: 2.4, drift: -9 },
];

interface KissChapterProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
}

export default function KissChapter({ data, engineRef, motionMode }: KissChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [kissed, setKissed] = useState(false);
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
        ".kiss-light",
        { opacity: 0.08, scale: 0.78 },
        { opacity: 0.62, scale: 1.04, duration: 0.44, ease: "power1.inOut" },
        0,
      )
        .fromTo(
          ".kiss-word",
          { opacity: 0.02, scale: 0.96 },
          { opacity: 0.14, scale: 1.03, duration: 0.8, ease: "none" },
          0,
        )
        .to(".kiss-cue", { opacity: 0, y: 8, duration: 0.08, ease: "power1.in" }, 0.02)
        .to(".kiss-preface", { opacity: 0.4, duration: 0.16 }, 0.04)
        /* The two flames wake and lean toward each other. */
        .fromTo(
          ".kiss-flame--left",
          { opacity: 0.4, scale: 0.82, y: 8 },
          { opacity: 1, scale: 1, y: 0, duration: 0.2, ease: "power1.out" },
          0.02,
        )
        .fromTo(
          ".kiss-flame--right",
          { opacity: 0.4, scale: 0.82, y: 8 },
          { opacity: 1, scale: 1, y: 0, duration: 0.2, ease: "power1.out" },
          0.02,
        )
        .to(
          ".kiss-flame--left",
          { rotate: 18, x: 12, duration: 0.3, ease: "power1.inOut" },
          0.06,
        )
        .to(
          ".kiss-flame--right",
          { rotate: -18, x: -12, duration: 0.3, ease: "power1.inOut" },
          0.06,
        )
        /* The hesitation — a small waver, as if unsure, then willing. */
        .to(".kiss-flame--left", { rotate: 10, x: 6, duration: 0.07 }, 0.36)
        .to(".kiss-flame--right", { rotate: -10, x: -6, duration: 0.07 }, 0.36)
        .to(".kiss-flame--left", { rotate: 19, x: 12, duration: 0.07 }, 0.43)
        .to(".kiss-flame--right", { rotate: -19, x: -12, duration: 0.07 }, 0.43)
        .to(".kiss-flame--left", { rotate: 12, x: 7, duration: 0.07 }, 0.5)
        .to(".kiss-flame--right", { rotate: -12, x: -7, duration: 0.07 }, 0.5)
        /* The distance closes; the two flame tips meet. */
        .to(
          ".kiss-flame--left",
          { rotate: 34, x: 46, scaleX: 0.86, duration: 0.22, ease: "power2.in" },
          0.6,
        )
        .to(
          ".kiss-flame--right",
          { rotate: -34, x: -46, scaleX: 0.86, duration: 0.22, ease: "power2.in" },
          0.6,
        )
        .fromTo(
          ".kiss-meet",
          { opacity: 0, scale: 0.3 },
          { opacity: 1, scale: 1, duration: 0.16, ease: "power2.out" },
          0.8,
        )
        .to(".kiss-meet", { opacity: 0.55, scale: 1.35, duration: 0.18 }, 0.94)
        /* The warmth spreads across the table and up the glass. */
        .to(".kiss-light", { opacity: 0.95, scale: 1.28, duration: 0.24 }, 0.8)
        .fromTo(
          ".kiss-glass-fog",
          { opacity: 0, scaleY: 0.4 },
          { opacity: 0.9, scaleY: 1, duration: 0.3, ease: "power1.out" },
          0.74,
        )
        .fromTo(
          ".kiss-glass-kiss",
          { opacity: 0, scale: 0.6, rotate: -8, filter: "blur(4px)" },
          { opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)", duration: 0.26, ease: "expo.out" },
          0.84,
        )
        .fromTo(
          ".kiss-closer",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.14, ease: "expo.out" },
          0.84,
        )
        .fromTo(
          ".kiss-tie",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.1, ease: "expo.out" },
          0.9,
        )
        .fromTo(
          ".kiss-foot",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.1, ease: "expo.out" },
          0.94,
        );
    }, section);

    return () => ctx.revert();
  }, [engineRef, motionMode]);

  const handleKiss = () => {
    if (kissed) return;
    setKissed(true);
    engineRef.current?.setMode("ambient");
    const section = sectionRef.current;
    const meet = section?.querySelector<HTMLElement>(".kiss-meet");
    if (meet) {
      const rect = meet.getBoundingClientRect();
      engineRef.current?.burstAt(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        "ambient",
      );
    }
  };

  return (
    <section
      className={`kiss-section${kissed ? " is-kissed" : ""}`}
      ref={sectionRef}
      data-stage="kiss"
      aria-labelledby="kiss-heading"
    >
      <div className="kiss-sticky">
        <div className="kiss-light" aria-hidden="true" />
        <div className="kiss-vignette" aria-hidden="true" />
        <div className="kiss-dust" aria-hidden="true">
          {MOTES.map((mote, index) => (
            <span
              key={index}
              className="kiss-mote"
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

        <span className="kiss-word" aria-hidden="true">
          near
        </span>

        <p className="kiss-preface">Two small flames, a little apart.</p>
        <p className="kiss-cue micro micro--gold">
          <span className="kiss-cue-rule" aria-hidden="true" />
          Scroll, and lean in
          <span className="kiss-cue-rule" aria-hidden="true" />
        </p>

        <div className="kiss-stage">
          <div className="kiss-table" aria-hidden="true" />

          <div className="kiss-glass" aria-hidden="true">
            <span className="kiss-glass-fog" />
            <span className="kiss-glass-sheen" />
            <span className="kiss-glass-kiss">
              <KissMark className="kiss-glass-kiss-svg" />
            </span>
            <span className="kiss-glass-own">
              <KissMark className="kiss-glass-own-svg" />
            </span>
          </div>

          <div className="kiss-stand kiss-stand--left">
            <span className="kiss-glow" aria-hidden="true" />
            <span className="kiss-flame kiss-flame--left" aria-hidden="true">
              <Flame className="kiss-flame-svg" />
            </span>
            <Candle className="kiss-candle" kiss />
          </div>

          <div className="kiss-stand kiss-stand--right">
            <span className="kiss-glow" aria-hidden="true" />
            <span className="kiss-flame kiss-flame--right" aria-hidden="true">
              <Flame className="kiss-flame-svg" />
            </span>
            <Candle className="kiss-candle" />
          </div>

          <span className="kiss-meet" aria-hidden="true" />

          <button
            type="button"
            className="kiss-tapbtn"
            onClick={handleKiss}
            aria-label={`Tap the glass to leave a kiss of your own beside ${name}'s`}
          />
        </div>

        <h2 className="sr-only" id="kiss-heading">
          The distance, closing
        </h2>

        <p className="kiss-closer">
          The distance, <em>closing.</em>
        </p>
        <p className={`kiss-tie micro${kissed ? " is-done" : ""}`} aria-live="polite">
          <span className="kiss-tie-rule" aria-hidden="true" />
          {kissed ? "A kiss of your own, left too" : "Tap the glass, if you like"}
          <span className="kiss-tie-rule" aria-hidden="true" />
        </p>
        <p className="kiss-foot micro micro--dim" aria-hidden="true">
          Kiss Day · 13 February · a little closer
        </p>
      </div>

      <p className="sr-only">
        Two candles stand on a dark table a little apart. As you scroll, their
        flames wake and lean toward one another, hesitate, and close the distance
        until they meet in a single flare of warm light. The warmth spreads up a
        breath-fogged pane of glass, and a lipstick kiss appears on it. Tap the
        glass to leave a kiss of your own beside it. Scrolling alone completes the
        moment.
      </p>
    </section>
  );
}
