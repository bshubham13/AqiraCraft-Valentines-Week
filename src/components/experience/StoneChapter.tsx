"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { MotionMode } from "./GatherChapter";
import type { ParticleEngine } from "@/lib/particle-engine";

const DUST = [
  { left: 14, top: 30, size: 3.4, dur: 9.4, delay: 0.2, drift: 16 },
  { left: 24, top: 46, size: 2.2, dur: 11.2, delay: 1.4, drift: -12 },
  { left: 9, top: 62, size: 4.2, dur: 10.1, delay: 2.2, drift: 20 },
  { left: 33, top: 72, size: 2.6, dur: 12.4, delay: 0.8, drift: -16 },
  { left: 66, top: 34, size: 2.8, dur: 10.6, delay: 1.9, drift: 14 },
  { left: 78, top: 56, size: 3.6, dur: 9.8, delay: 0.5, drift: -18 },
  { left: 87, top: 72, size: 2.2, dur: 11.8, delay: 2.8, drift: 12 },
  { left: 56, top: 80, size: 3, dur: 10.3, delay: 1.1, drift: -14 },
  { left: 44, top: 24, size: 2.4, dur: 12.5, delay: 3.1, drift: 10 },
  { left: 21, top: 84, size: 3.8, dur: 9.9, delay: 1.6, drift: 18 },
  { left: 72, top: 90, size: 2, dur: 11.1, delay: 2.4, drift: -12 },
  { left: 50, top: 66, size: 2.6, dur: 10.8, delay: 0.9, drift: 8 },
];

interface StoneChapterProps {
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
}

export default function StoneChapter({ engineRef, motionMode }: StoneChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cairnRef = useRef<HTMLDivElement>(null);
  const steadyTimer = useRef<number | null>(null);
  const [steadying, setSteadying] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || motionMode === "loading") return;
    const engine = engineRef.current;

    let ctx: gsap.Context | null = null;
    let modeTrigger: ScrollTrigger | null = null;

    if (motionMode === "enhanced") {
      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            invalidateOnRefresh: true,
            onToggle: (self) => {
              if (self.isActive) engine?.setMode("ambient");
            },
          },
        });

        /* p 0 → 0.55 · the lamplight finds the table, the word breathes in */
        tl.fromTo(
          ".stone-light",
          { opacity: 0.05, scale: 0.7 },
          { opacity: 0.92, scale: 1, duration: 0.55, ease: "power1.inOut" },
          0,
        )
          .fromTo(
            ".stone-rim",
            { opacity: 0 },
            { opacity: 0.5, duration: 0.55, ease: "power1.inOut" },
            0,
          )
          .fromTo(
            ".stone-word",
            { opacity: 0.05, y: "5svh", scale: 0.96 },
            { opacity: 0.22, y: "0svh", scale: 1.02, duration: 0.55, ease: "none" },
            0,
          )
          .fromTo(
            ".stone-dust",
            { y: 0, opacity: 0.4 },
            { y: -60, opacity: 0.82, duration: 0.55, ease: "none" },
            0,
          )
          .to(".stone-cue", { opacity: 0, y: 8, duration: 0.1, ease: "power1.in" }, 0)
          .to(".stone-preface", { opacity: 0, y: -10, duration: 0.12, ease: "power1.in" }, 0.1);

        /* The cairn builds itself, stone by stone, each landing with weight. */
        const drop = (
          sel: string,
          at: number,
          dur: number,
          fromY: number,
          fromX: number,
          rot: number,
        ) => {
          tl.fromTo(
            sel,
            { y: fromY, x: fromX, rotation: rot, opacity: 0, scale: 0.92 },
            { y: 0, x: 0, rotation: 0, opacity: 1, scale: 1, duration: dur, ease: "power2.out" },
            at,
          );
        };
        drop(".cairn-stone--1", 0.04, 0.22, 92, -22, -9);
        drop(".cairn-stone--2", 0.18, 0.22, 108, 24, 8);
        drop(".cairn-stone--3", 0.32, 0.22, 120, -18, 7);
        drop(".cairn-stone--4", 0.46, 0.22, 132, 16, -6);
        drop(".cairn-stone--5", 0.6, 0.22, 148, -10, 5);

        /* p 0.55 → 1 · the seams warm, the kept flame lights, the vow holds */
        tl.to(".stone-light", { opacity: 1, scale: 1.05, duration: 0.45, ease: "power1.out" }, 0.55)
          .to(".stone-word", { opacity: 0.34, y: "-3svh", duration: 0.45, ease: "none" }, 0.55)
          .to(".stone-dust", { y: -130, opacity: 1, duration: 0.45, ease: "none" }, 0.55)
          .fromTo(
            ".cairn-seam",
            { opacity: 0, scaleX: 0.55 },
            { opacity: 0.9, scaleX: 1, duration: 0.24, stagger: 0.03, ease: "power2.out" },
            0.58,
          )
          .fromTo(
            ".cairn-spark",
            { opacity: 0, scale: 0.3, y: 10 },
            { opacity: 1, scale: 1, y: 0, duration: 0.26, ease: "power2.out" },
            0.74,
          )
          .fromTo(
            ".stone-closer",
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.16, ease: "expo.out" },
            0.78,
          )
          .fromTo(
            ".stone-hint",
            { opacity: 0 },
            { opacity: 1, duration: 0.1, ease: "expo.out" },
            0.84,
          )
          .fromTo(
            ".stone-foot",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.1, ease: "expo.out" },
            0.86,
          );
      }, section);
    } else if (motionMode === "reduced") {
      engine?.setMode("ambient");
      modeTrigger = ScrollTrigger.create({
        trigger: section,
        start: "top 60%",
        end: "bottom 40%",
        onToggle: (self) => {
          if (self.isActive) engine?.setMode("ambient");
        },
      });
    }

    setSteadying(false);
    return () => {
      modeTrigger?.kill?.();
      ctx?.revert();
    };
  }, [engineRef, motionMode]);

  useEffect(() => {
    return () => {
      if (steadyTimer.current) window.clearTimeout(steadyTimer.current);
    };
  }, []);

  const startSteady = () => {
    if (steadyTimer.current) {
      window.clearTimeout(steadyTimer.current);
      steadyTimer.current = null;
    }
    setSteadying(true);
    const cairn = cairnRef.current;
    if (cairn) {
      const rect = cairn.getBoundingClientRect();
      engineRef.current?.burstAt(
        rect.left + rect.width / 2,
        rect.top + rect.height * 0.5,
        "ambient",
      );
    }
  };

  const endSteady = () => setSteadying(false);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (event.detail === 0) {
      startSteady();
      steadyTimer.current = window.setTimeout(() => setSteadying(false), 1600);
    }
  };

  return (
    <section className="stone-section" ref={sectionRef} data-stage="stone" aria-labelledby="stone-heading">
      <div className="stone-sticky">
        <div className="stone-light" aria-hidden="true" />
        <div className="stone-rim" aria-hidden="true" />
        <div className="stone-vignette" aria-hidden="true" />

        <div className="stone-depth stone-depth--back" aria-hidden="true">
          <span className="stone-word">Keep</span>
        </div>

        <div className="stone-meta stone-meta--left" aria-hidden="true">
          <span className="micro micro--gold">11 February</span>
          <span className="meta-rule" />
          <span className="micro micro--dim">Promise Day</span>
        </div>
        <div className="stone-meta stone-meta--right" aria-hidden="true">
          <span className="micro micro--gold">Chapter 05</span>
          <span className="meta-rule" />
          <span className="micro micro--dim">Keep</span>
        </div>

        <p className="stone-preface" aria-hidden="true">
          Not the grand words—
        </p>
        <h2 className="sr-only" id="stone-heading">
          A cairn of small promises
        </h2>

        <div className="stone-stage">
          <div className="stone-glow" aria-hidden="true" />
          <div className="stone-plinth" aria-hidden="true">
            <span />
          </div>

          <div className="stone-dust" aria-hidden="true">
            {DUST.map((mote, index) => (
              <span
                key={index}
                className="stone-mote"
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

          <button
            type="button"
            className={`stone-cairn-button${steadying ? " is-steadying" : ""}`}
            onPointerDown={startSteady}
            onPointerUp={endSteady}
            onPointerLeave={endSteady}
            onPointerCancel={endSteady}
            onClick={handleClick}
            aria-pressed={steadying}
            aria-label="Press and hold to steady the cairn of promises"
          >
            <div className="stone-cairn" ref={cairnRef}>
              <span className="cairn-flame" aria-hidden="true">
                <span className="cairn-spark" />
              </span>
              <span className="cairn-stone cairn-stone--5" aria-hidden="true">
                <i className="cairn-stone-face" />
                <i className="cairn-stone-edge" />
              </span>
              <span className="cairn-stone cairn-stone--4" aria-hidden="true">
                <i className="cairn-stone-face" />
                <i className="cairn-stone-edge" />
              </span>
              <span className="cairn-stone cairn-stone--3" aria-hidden="true">
                <i className="cairn-stone-face" />
                <i className="cairn-stone-edge" />
              </span>
              <span className="cairn-stone cairn-stone--2" aria-hidden="true">
                <i className="cairn-stone-face" />
                <i className="cairn-stone-edge" />
              </span>
              <span className="cairn-stone cairn-stone--1" aria-hidden="true">
                <i className="cairn-stone-face" />
                <i className="cairn-stone-edge" />
              </span>
              <span className="cairn-seam cairn-seam--1" aria-hidden="true" />
              <span className="cairn-seam cairn-seam--2" aria-hidden="true" />
              <span className="cairn-seam cairn-seam--3" aria-hidden="true" />
              <span className="cairn-seam cairn-seam--4" aria-hidden="true" />
            </div>
          </button>
        </div>

        <p className="stone-cue micro micro--dim" aria-hidden="true">
          <span className="stone-cue-rule" />
          Scroll to build
        </p>
        <p className="stone-closer" aria-hidden="true">
          Small things, set down
          <br />
          <em>and kept.</em>
        </p>
        <p className="stone-hint micro micro--dim" aria-hidden="true">
          Press and hold to steady · optional
        </p>
        <p className="stone-foot micro micro--dim" aria-hidden="true">
          Stone by stone, a vow that holds.
        </p>

        <p className="sr-only">
          On a dark table under a warm upper-left light, five smooth stones rise
          one at a time out of the shadows and settle into a steady cairn, each
          seam catching a thin gold light. A single small flame waits above the
          top stone. As the page is scrolled, the lamplight widens, the stones
          stack with weight, the seams warm, and the kept flame lights. Pressing
          and holding the cairn draws the stones a fraction closer together while
          golden dust rises. The words read: Not the grand words. Keep. Small
          things, set down and kept.
        </p>
      </div>
    </section>
  );
}
