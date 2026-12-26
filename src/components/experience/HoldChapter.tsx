"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";
import TeddyArt from "@/components/art/TeddyArt";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { initialOf } from "@/lib/journey";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";
import type { MotionMode } from "./GatherChapter";

const DUST = [
  { left: 16, top: 24, size: 3.4, dur: 9.2, delay: 0.2, drift: 16 },
  { left: 26, top: 40, size: 2.2, dur: 11.4, delay: 1.4, drift: -12 },
  { left: 11, top: 58, size: 4.2, dur: 10.2, delay: 2.2, drift: 20 },
  { left: 34, top: 68, size: 2.6, dur: 12.1, delay: 0.8, drift: -16 },
  { left: 68, top: 30, size: 2.8, dur: 10.8, delay: 1.9, drift: 14 },
  { left: 79, top: 52, size: 3.6, dur: 9.7, delay: 0.5, drift: -18 },
  { left: 88, top: 70, size: 2.2, dur: 11.9, delay: 2.8, drift: 12 },
  { left: 58, top: 78, size: 3, dur: 10.4, delay: 1.1, drift: -14 },
  { left: 45, top: 20, size: 2.4, dur: 12.6, delay: 3.1, drift: 10 },
  { left: 22, top: 82, size: 3.8, dur: 9.9, delay: 1.6, drift: 18 },
  { left: 74, top: 88, size: 2, dur: 11.2, delay: 2.4, drift: -12 },
  { left: 52, top: 62, size: 2.6, dur: 10.9, delay: 0.9, drift: 8 },
];

const HOLD_TEDDY = { centerY: 0.44, scale: 1, alpha: 0.82 };

interface HoldChapterProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
}

export default function HoldChapter({ data, engineRef, motionMode }: HoldChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bearRef = useRef<HTMLDivElement>(null);
  const hugTimer = useRef<number | null>(null);
  const [hugging, setHugging] = useState(false);
  const initial = initialOf(data.receiver, "M");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || motionMode === "loading") return;
    const engine = engineRef.current;

    let ctx: gsap.Context | null = null;
    let modeTrigger: ScrollTrigger | null = null;

    const setHug = (value: boolean) => setHugging(value);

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
              if (self.isActive) {
                engine?.setMode("ambient");
              }
            },
          },
        });

        /* p 0 → 0.5 · the light arrives, the bear lifts out of the dark */
        tl.fromTo(
          ".hold-light",
          { opacity: 0.06, scale: 0.72 },
          { opacity: 0.9, scale: 1, duration: 0.5, ease: "power1.inOut" },
          0,
        )
          .fromTo(
            ".hold-bear",
            { opacity: 0.15, y: 56, scale: 0.9, rotate: -1.5 },
            { opacity: 0.7, y: 20, scale: 0.97, rotate: -0.4, duration: 0.5, ease: "power2.out" },
            0,
          )
          .fromTo(
            ".hold-word",
            { opacity: 0.04, y: "4svh" },
            { opacity: 0.24, y: "0svh", duration: 0.5, ease: "none" },
            0,
          )
          .fromTo(
            ".hold-dust",
            { y: 0, opacity: 0.5 },
            { y: -70, opacity: 0.9, duration: 0.5, ease: "none" },
            0,
          )
          .to(".hold-cue", { opacity: 0, y: 8, duration: 0.12, ease: "power1.in" }, 0)
          .to(".hold-preface", { opacity: 0, y: -10, duration: 0.14, ease: "power1.in" }, 0.12)
          .fromTo(
            ".hold-bear .teddy-head",
            { rotate: 0 },
            { rotate: 2.5, duration: 0.5, ease: "power1.inOut" },
            0,
          );

        /* p 0.5 → 1 · it sits up, tilts toward you, and the heart opens */
        tl.to(
          ".hold-bear",
          { opacity: 1, y: 0, scale: 1, rotate: 0, duration: 0.5, ease: "power2.out" },
          0.5,
        )
          .to(
            ".hold-light",
            { opacity: 1, scale: 1.04, duration: 0.5, ease: "power1.out" },
            0.5,
          )
          .to(
            ".hold-word",
            { opacity: 0.4, y: "-3svh", duration: 0.5, ease: "none" },
            0.5,
          )
          .to(".hold-dust", { y: -150, opacity: 1, duration: 0.5, ease: "none" }, 0.5)
          .to(
            ".hold-bear .teddy-head",
            { rotate: 1.2, duration: 0.5, ease: "power1.inOut" },
            0.5,
          )
          .fromTo(
            ".teddy-heart-stitch",
            { strokeDashoffset: 0 },
            { strokeDashoffset: 40, duration: 0.28, ease: "power2.in" },
            0.54,
          )
          .fromTo(
            ".teddy-heart-core",
            { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" },
            { opacity: 1, scale: 1.15, duration: 0.26, ease: "power2.out" },
            0.6,
          )
          .fromTo(
            ".teddy-heart-initial",
            { opacity: 0, scale: 0.5, transformOrigin: "50% 50%" },
            { opacity: 1, scale: 1, duration: 0.22, ease: "power2.out" },
            0.72,
          )
          .fromTo(
            ".hold-closer",
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.16, ease: "expo.out" },
            0.8,
          )
          .fromTo(
            ".hold-foot",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.1, ease: "expo.out" },
            0.88,
          )
          .fromTo(
            ".hold-hint",
            { opacity: 0 },
            { opacity: 1, duration: 0.12, ease: "expo.out" },
            0.9,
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

    setHug(false);
    return () => {
      modeTrigger?.kill?.();
      ctx?.revert();
    };
  }, [engineRef, motionMode]);

  useEffect(() => {
    return () => {
      if (hugTimer.current) window.clearTimeout(hugTimer.current);
    };
  }, []);

  const startHug = () => {
    if (hugTimer.current) {
      window.clearTimeout(hugTimer.current);
      hugTimer.current = null;
    }
    setHugging(true);
    const bear = bearRef.current;
    if (bear) {
      const rect = bear.getBoundingClientRect();
      engineRef.current?.burstAt(
        rect.left + rect.width / 2,
        rect.top + rect.height * 0.56,
        "ambient",
      );
    }
  };

  const endHug = () => setHugging(false);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (event.detail === 0) {
      startHug();
      hugTimer.current = window.setTimeout(() => setHugging(false), 1600);
    }
  };

  return (
    <section className="hold-section" ref={sectionRef} data-stage="hold" aria-labelledby="hold-heading">
      <div className="hold-sticky">
        <div className="hold-light" aria-hidden="true" />
        <div className="hold-vignette" aria-hidden="true" />

        <div className="hold-depth hold-depth--back" aria-hidden="true">
          <span className="hold-word">Stay</span>
        </div>

        <div className="hold-meta hold-meta--left" aria-hidden="true">
          <span className="micro micro--gold">10 February</span>
          <span className="meta-rule" />
          <span className="micro micro--dim">Teddy Day</span>
        </div>
        <div className="hold-meta hold-meta--right" aria-hidden="true">
          <span className="micro micro--gold">Chapter 04</span>
          <span className="meta-rule" />
          <span className="micro micro--dim">Hold</span>
        </div>

        <p className="hold-preface" aria-hidden="true">
          For the days we&rsquo;re apart—
        </p>
        <h2 className="sr-only" id="hold-heading">
          A companion that stays
        </h2>

        <div className="hold-stage">
          <div className="hold-glow" aria-hidden="true" />
          <div className="hold-ground" aria-hidden="true" />

          <div className="hold-dust" aria-hidden="true">
            {DUST.map((mote, index) => (
              <span
                key={index}
                className="hold-mote"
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
            className={`hold-bear-button${hugging ? " is-hugging" : ""}`}
            onPointerDown={startHug}
            onPointerUp={endHug}
            onPointerLeave={endHug}
            onPointerCancel={endHug}
            onClick={handleClick}
            aria-pressed={hugging}
            aria-label="Press and hold to give the teddy bear a hug"
          >
            <div className="hold-bear" ref={bearRef}>
              <TeddyArt initial={initial} />
            </div>
          </button>
        </div>

        <p className="hold-cue micro micro--dim" aria-hidden="true">
          <span className="hold-cue-rule" />
          Scroll to hold
        </p>
        <p className="hold-closer" aria-hidden="true">
          Distance, made smaller.
          <br />
          <em>Something soft that stays.</em>
        </p>
        <p className="hold-hint micro micro--dim" aria-hidden="true">
          Press and hold to hug · optional
        </p>
        <p className="hold-foot micro micro--dim" aria-hidden="true">
          Stitched, stuffed and warmed for you.
        </p>

        <p className="sr-only">
          In a warm upper-left light, a hand-stitched caramel teddy bear sits up
          holding a felt heart. As the page is scrolled, the lamplight widens, the
          bear&rsquo;s fur catches a gold rim, its head tilts toward you, and the
          stitched heart at its chest loosens and opens to reveal the letter {initial}{" "}
          in warm light. Pressing and holding the bear closes its arms into a hug
          while golden dust rises.
        </p>
      </div>
    </section>
  );
}
