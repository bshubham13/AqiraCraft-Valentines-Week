"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { KnotMark } from "@/components/art/PromiseArt";
import { gsap } from "@/lib/gsap";
import type { MotionMode } from "./GatherChapter";
import type { ParticleEngine } from "@/lib/particle-engine";

interface PromiseVowsProps {
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
}

const VOWS = [
  "I will learn the shape of your quiet, and leave room for it.",
  "On the heavy days, I&rsquo;ll carry the small half first.",
  "I&rsquo;ll keep choosing you in the ordinary hours, not only the bright ones.",
];

const ROMAN = ["I", "II", "III"];

export default function PromiseVows({ engineRef, motionMode }: PromiseVowsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [pressed, setPressed] = useState<boolean[]>([false, false, false]);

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
        },
      });

      tl.fromTo(
        ".vows-glow",
        { opacity: 0.1, scale: 0.8 },
        { opacity: 0.72, scale: 1, duration: 0.5, ease: "power1.inOut" },
        0,
      ).to(".vows-cue", { opacity: 0, y: 8, duration: 0.05, ease: "power1.in" }, 0.02);

      const beat = 1 / 3;
      ROMAN.forEach((_, i) => {
        const base = i * beat;
        const sel = `.vow-beat--${i + 1}`;
        const enterAt = i === 0 ? 0 : base - 0.03;

        tl.fromTo(
          `${sel} .vow-text`,
          { opacity: 0, y: 46, scale: 0.985 },
          { opacity: 1, y: 0, scale: 1, duration: 0.1, ease: "expo.out" },
          enterAt,
        )
          .fromTo(
            `${sel} .vow-numeral`,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.08, ease: "expo.out" },
            enterAt,
          )
          .fromTo(
            `${sel} .vow-light`,
            { opacity: 0, scale: 0.6 },
            { opacity: 0.9, scale: 1, duration: 0.12, ease: "power2.out" },
            enterAt,
          )
          .fromTo(
            `${sel} .vow-stamp`,
            { opacity: 0, y: -58, rotate: -7 },
            { opacity: 1, y: 0, rotate: 0, duration: 0.07, ease: "power2.in" },
            base + 0.11,
          )
          .fromTo(
            `${sel} .vow-stamp-ring`,
            { opacity: 0.8, scale: 0.35 },
            { opacity: 0, scale: 1.7, duration: 0.08, ease: "power2.out" },
            base + 0.16,
          )
          .fromTo(
            `${sel} .vow-seal`,
            { opacity: 0, scale: 0.5, rotate: -18 },
            { opacity: 1, scale: 1, rotate: 0, duration: 0.08, ease: "expo.out" },
            base + 0.17,
          )
          .fromTo(
            `${sel} .vow-sealed`,
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, duration: 0.06, ease: "expo.out" },
            base + 0.19,
          )
          .fromTo(
            `.vow-tray-dot--${i + 1}`,
            { opacity: 0.22, scale: 0.7 },
            { opacity: 1, scale: 1, duration: 0.07, ease: "expo.out" },
            base + 0.18,
          );

        if (i < ROMAN.length - 1) {
          tl.to(
            `${sel} .vow-text, ${sel} .vow-numeral, ${sel} .vow-stamp, ${sel} .vow-sealed`,
            { opacity: 0, y: -34, duration: 0.08, ease: "power1.in" },
            base + 0.27,
          ).to(
            `${sel} .vow-light`,
            { opacity: 0, duration: 0.08, ease: "power1.in" },
            base + 0.27,
          );
        }
      });

      tl.fromTo(
        ".vows-foot",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.06, ease: "expo.out" },
        0.9,
      );
    }, section);

    return () => ctx.revert();
  }, [motionMode]);

  const handleStamp = (event: MouseEvent<HTMLButtonElement>, index: number) => {
    const zone = event.currentTarget.closest<HTMLElement>(".vow-beat");
    const plate = zone?.querySelector<HTMLElement>(".vow-stamp-plate");
    const ring = zone?.querySelector<HTMLElement>(".vow-stamp-ring");
    if (plate) {
      gsap
        .timeline()
        .to(plate, { scale: 0.82, duration: 0.12, ease: "power2.in" })
        .to(plate, { scale: 1, duration: 0.6, ease: "expo.out" }, 0.12);
      const rect = plate.getBoundingClientRect();
      engineRef.current?.burstAt(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        "ambient",
      );
    }
    if (ring) {
      gsap.fromTo(
        ring,
        { opacity: 0.85, scale: 0.4 },
        { opacity: 0, scale: 1.75, duration: 0.7, ease: "expo.out" },
      );
    }
    setPressed((prev) => prev.map((value, i) => (i === index ? true : value)));
  };

  return (
    <section
      className="vows-section"
      ref={sectionRef}
      data-stage="vows"
      aria-labelledby="vows-heading"
    >
      <div className="vows-sticky">
        <div className="vows-glow" aria-hidden="true" />
        <div className="vows-vignette" aria-hidden="true" />
        <span className="vows-side vows-side--left micro micro--dim" aria-hidden="true">
          A quiet ledger
        </span>
        <span className="vows-side vows-side--right micro micro--dim" aria-hidden="true">
          Kept, not spoken
        </span>

        <div className="vows-inner">
          <p className="vows-kicker micro micro--gold">
            <span className="eyebrow-rule" aria-hidden="true" />
            Three small promises
            <span className="eyebrow-rule" aria-hidden="true" />
          </p>
          <h2 className="sr-only" id="vows-heading">
            Three promises, sealed one at a time
          </h2>

          <div className="vows-beats">
            {VOWS.map((vow, index) => (
              <article
                className={`vow-beat vow-beat--${index + 1}${
                  pressed[index] ? " is-pressed" : ""
                }`}
                key={index}
              >
                <span className="vow-light" aria-hidden="true" />
                <span className="vow-numeral" aria-hidden="true">
                  {ROMAN[index]}
                </span>
                <p
                  className="vow-text"
                  dangerouslySetInnerHTML={{ __html: vow }}
                />
                <div className="vow-stampzone">
                  <span className="vow-seal" aria-hidden="true">
                    <KnotMark className="vow-seal-mark" />
                  </span>
                  <button
                    type="button"
                    className="vow-stamp"
                    onClick={(event) => handleStamp(event, index)}
                    aria-label={`Press the seal onto promise ${ROMAN[index]}`}
                  >
                    <span className="vow-stamp-plate" aria-hidden="true">
                      <KnotMark className="vow-stamp-mark" />
                    </span>
                    <span className="vow-stamp-knob" aria-hidden="true" />
                    <span className="vow-stamp-ring" aria-hidden="true" />
                  </button>
                  <span className="vow-sealed micro micro--gold">
                    <KnotMark className="vow-sealed-mark" />
                    Sealed
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="vow-tray" aria-hidden="true">
            {ROMAN.map((numeral, index) => (
              <span
                className={`vow-tray-dot vow-tray-dot--${index + 1}`}
                key={numeral}
              >
                {numeral}
              </span>
            ))}
          </div>

          <p className="vows-foot micro micro--dim">
            Not once, not loudly — every ordinary day, quietly.
          </p>
        </div>
      </div>

      <p className="sr-only">
        Three promises arrive one at a time, each huge and italic in its own warm
        light: I will learn the shape of your quiet, and leave room for it. On the
        heavy days, I&rsquo;ll carry the small half first. I&rsquo;ll keep choosing
        you in the ordinary hours, not only the bright ones. A gold stamp with a
        knot on its face presses onto each promise as it lands, with a ring of
        dust, and the word Sealed. A row of three marks fills at the bottom. Each
        stamp can also be pressed by hand.
      </p>
    </section>
  );
}
