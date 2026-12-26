"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { BrassDie, WaxBlob } from "@/components/art/PromiseArt";
import { gsap } from "@/lib/gsap";
import { initialsFor } from "@/lib/journey";
import type { JourneyData } from "@/lib/journey";
import type { MotionMode } from "./GatherChapter";
import type { ParticleEngine } from "@/lib/particle-engine";

interface SealChapterProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
}

/*
 * The signature chapter: a pool of burgundy wax, then the brass die descending
 * as the receiver scrolls — pressing, holding, and lifting to leave the two
 * initials set into the wax. Tap the finished seal to press it again.
 */
export default function SealChapter({ data, engineRef, motionMode }: SealChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pressRef = useRef<HTMLButtonElement>(null);
  const [pressed, setPressed] = useState(false);
  const { first, second } = initialsFor(data);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || motionMode === "loading") return;
    const engine = engineRef.current;

    if (motionMode !== "enhanced") {
      engine?.setMode("ambient");
      return;
    }

    let ctx: gsap.Context | null = null;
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

      tl.fromTo(
        ".seal-light",
        { opacity: 0.08, scale: 0.74 },
        { opacity: 0.95, scale: 1, duration: 0.4, ease: "power1.inOut" },
        0,
      )
        .fromTo(".seal-rim", { opacity: 0 }, { opacity: 0.5, duration: 0.4 }, 0)
        .fromTo(
          ".seal-word",
          { opacity: 0.03, y: "4svh", scale: 0.96 },
          { opacity: 0.2, y: "0svh", scale: 1.02, duration: 0.6 },
          0,
        )
        .to(".seal-cue", { opacity: 0, y: 8, duration: 0.08, ease: "power1.in" }, 0.02)
        .to(".seal-preface", { opacity: 0.6, duration: 0.1 }, 0.04)
        /* The wax pools. */
        .fromTo(
          ".seal-pool",
          { scale: 0.32, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.2, ease: "expo.out" },
          0.02,
        )
        .fromTo(
          ".seal-glow",
          { opacity: 0.05, scale: 0.5 },
          { opacity: 0.8, scale: 1, duration: 0.24, ease: "power2.out" },
          0.04,
        )
        /* The die descends and hovers. */
        .fromTo(
          ".seal-die",
          { yPercent: -210, scale: 1.28, opacity: 0, filter: "blur(3px)" },
          { yPercent: -104, scale: 1.14, opacity: 1, filter: "blur(0px)", duration: 0.22, ease: "power1.inOut" },
          0.18,
        )
        /* The press: the wax takes the weight. */
        .to(
          ".seal-die",
          { yPercent: 0, scale: 1, duration: 0.14, ease: "power3.in" },
          0.42,
        )
        .to(
          ".seal-pool",
          { scaleY: 0.88, scaleX: 1.07, duration: 0.14, ease: "power3.in" },
          0.42,
        )
        .fromTo(
          ".seal-squeeze",
          { opacity: 0, scale: 0.5 },
          { opacity: 0.9, scale: 1.5, duration: 0.16, ease: "power2.out" },
          0.44,
        )
        .to(".seal-squeeze", { opacity: 0, duration: 0.12 }, 0.56)
        .fromTo(
          ".seal-dust",
          { opacity: 0, scale: 0.35 },
          { opacity: 0.85, scale: 1.7, duration: 0.18, ease: "power2.out" },
          0.46,
        )
        .to(".seal-dust", { opacity: 0, duration: 0.12 }, 0.58)
        .to(".seal-glow", { scale: 1.12, opacity: 0.94, duration: 0.14 }, 0.46)
        /* Hold, then lift to reveal the initials. */
        .to(
          ".seal-die",
          { yPercent: -220, scale: 1.3, opacity: 0, filter: "blur(3px)", duration: 0.2, ease: "power2.out" },
          0.62,
        )
        .to(
          ".seal-pool",
          { scaleY: 1, scaleX: 1, duration: 0.16, ease: "expo.out" },
          0.64,
        )
        .fromTo(
          ".seal-print",
          { opacity: 0, scale: 0.82 },
          { opacity: 1, scale: 1, duration: 0.14, ease: "expo.out" },
          0.68,
        )
        .fromTo(
          ".seal-shine",
          { opacity: 0, xPercent: -40 },
          { opacity: 0.9, xPercent: 0, duration: 0.12, ease: "none" },
          0.72,
        )
        .to(".seal-shine", { opacity: 0, duration: 0.12 }, 0.84)
        .fromTo(
          ".seal-closer",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.14, ease: "expo.out" },
          0.82,
        )
        .fromTo(
          ".seal-tie",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.1, ease: "expo.out" },
          0.86,
        )
        .fromTo(
          ".seal-foot",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.1, ease: "expo.out" },
          0.9,
        );
    }, section);

    return () => ctx?.revert();
  }, [engineRef, motionMode]);

  const handlePress = (event: MouseEvent<HTMLButtonElement>) => {
    setPressed(true);
    const button = pressRef.current;
    if (button) {
      const rect = button.getBoundingClientRect();
      engineRef.current?.burstAt(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        "ambient",
      );
    }
    const section = sectionRef.current;
    if (!section) return;
    const pool = section.querySelector<HTMLElement>(".seal-pool");
    const squeeze = section.querySelector<HTMLElement>(".seal-squeeze");
    const print = section.querySelector<HTMLElement>(".seal-print");
    if (pool) {
      gsap
        .timeline()
        .to(pool, { scaleY: 0.9, scaleX: 1.06, duration: 0.12, ease: "power3.in" })
        .to(pool, { scaleY: 1, scaleX: 1, duration: 0.6, ease: "expo.out" }, 0.12);
    }
    if (squeeze) {
      gsap.fromTo(
        squeeze,
        { opacity: 0.85, scale: 0.5 },
        { opacity: 0, scale: 1.6, duration: 0.7, ease: "expo.out" },
      );
    }
    if (print) {
      gsap.fromTo(print, { scale: 1 }, { scale: 1.06, duration: 0.3, ease: "expo.out" });
    }
  };

  return (
    <section
      className="seal-section"
      ref={sectionRef}
      data-stage="seal"
      aria-labelledby="seal-heading"
    >
      <div className="seal-sticky">
        <div className="seal-light" aria-hidden="true" />
        <div className="seal-rim" aria-hidden="true" />
        <div className="seal-vignette" aria-hidden="true" />

        <div className="seal-depth" aria-hidden="true">
          <span className="seal-word">Seal</span>
        </div>

        <div className="seal-meta seal-meta--left" aria-hidden="true">
          <span className="micro micro--gold">11 February</span>
          <span className="meta-rule" />
          <span className="micro micro--dim">Promise Day</span>
        </div>
        <div className="seal-meta seal-meta--right" aria-hidden="true">
          <span className="micro micro--gold">Chapter 05</span>
          <span className="meta-rule" />
          <span className="micro micro--dim">Keep</span>
        </div>

        <p className="seal-preface" aria-hidden="true">
          Warm wax, a steady hand—
        </p>
        <h2 className="sr-only" id="seal-heading">
          A pool of wax pressed with the two initials, set and kept
        </h2>

        <div className="seal-stage">
          <div className="seal-glow" aria-hidden="true" />

          <button
            type="button"
            ref={pressRef}
            className={`seal-press${pressed ? " is-pressed" : ""}`}
            onClick={handlePress}
            aria-pressed={pressed}
            aria-label="Press the finished wax seal by hand"
          >
            <span className="seal-pool">
              <WaxBlob className="seal-wax" />
            </span>
            <span className="seal-print" aria-hidden="true">
              <span className="seal-initial">{first}</span>
              <span className="seal-amp">&amp;</span>
              <span className="seal-initial">{second}</span>
            </span>
            <span className="seal-shine" aria-hidden="true" />
          </button>

          <span className="seal-squeeze" aria-hidden="true" />
          <span className="seal-dust" aria-hidden="true" />

          <div className="seal-die" aria-hidden="true">
            <BrassDie className="seal-die-svg" />
          </div>
        </div>

        <p className="seal-cue micro micro--dim" aria-hidden="true">
          <span className="seal-cue-rule" />
          Scroll to press
        </p>
        <p className="seal-closer" aria-hidden="true">
          Not a word spoken,
          <br />
          <em>a seal set into the wax.</em>
        </p>
        <p className={`seal-tie micro${pressed ? " is-done" : ""}`} aria-live="polite">
          <span className="seal-tie-rule" aria-hidden="true" />
          {pressed ? "Held" : "Press it again"}
          <span className="seal-tie-rule seal-tie-rule--right" aria-hidden="true" />
        </p>
        <p className="seal-foot micro micro--dim" aria-hidden="true">
          The wax keeps the shape of the hand.
        </p>

        <p className="sr-only">
          On a dark ground under a warm upper-left light, a pool of burgundy wax
          settles into shape as the page is scrolled. A brass die descends from
          above, presses into the wax, holds, and lifts to reveal the initials{" "}
          {first} and {second} pressed into the surface, catching the light. The
          finished seal can be pressed by hand. The words read: Warm wax, a steady
          hand. Scroll to press. Not a word spoken, a seal set into the wax. The
          wax keeps the shape of the hand.
        </p>
      </div>
    </section>
  );
}
