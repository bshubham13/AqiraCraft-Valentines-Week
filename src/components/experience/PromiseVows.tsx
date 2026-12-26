"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { BrassDie, WaxBlob } from "@/components/art/PromiseArt";
import { gsap } from "@/lib/gsap";
import { initialsFor } from "@/lib/journey";
import type { JourneyData } from "@/lib/journey";
import type { MotionMode } from "./GatherChapter";
import type { ParticleEngine } from "@/lib/particle-engine";

interface PromiseVowsProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
}

const VOWS = [
  "I will learn the shape of your quiet, and leave room for it.",
  "On the heavy days, I&rsquo;ll carry the small half first.",
  "I&rsquo;ll keep choosing you in the ordinary hours, not only the bright ones.",
];

const ROMAN = ["I", "II", "III"];

/* Each promise is sealed the same way — but staged differently: the die comes
   from another angle, at another scale, under another light. */
const STAGE = [
  { from: { yPercent: -220, x: 0, rotate: -6 }, pressX: 0 },
  { from: { yPercent: -190, x: 46, rotate: 13 }, pressX: 12 },
  { from: { yPercent: -260, x: -40, rotate: -17 }, pressX: -10 },
];

export default function PromiseVows({ data, engineRef, motionMode }: PromiseVowsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [pressed, setPressed] = useState<boolean[]>([false, false, false]);
  const { first, second } = initialsFor(data);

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
          onUpdate: (self) => {
            const p = self.progress;
            const active = p < 1 / 3 ? "1" : p < 2 / 3 ? "2" : "3";
            if (section.dataset.active !== active) section.dataset.active = active;
          },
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
        const stage = STAGE[i];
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
          /* The wax pools under each promise. */
          .fromTo(
            `${sel} .vow-pool`,
            { scale: 0.28, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.08, ease: "expo.out" },
            base + 0.02,
          )
          /* The die descends from its own angle. */
          .fromTo(
            `${sel} .vow-die`,
            { ...stage.from, opacity: 0, scale: 1.24, filter: "blur(2.5px)" },
            {
              yPercent: -104,
              x: stage.pressX * 0.35,
              rotate: 0,
              opacity: 1,
              scale: 1.1,
              filter: "blur(0px)",
              duration: 0.07,
              ease: "power1.inOut",
            },
            base + 0.1,
          )
          /* Press. */
          .to(
            `${sel} .vow-die`,
            { yPercent: 0, x: stage.pressX, scale: 1, duration: 0.05, ease: "power3.in" },
            base + 0.17,
          )
          .to(
            `${sel} .vow-pool`,
            { scaleY: 0.88, scaleX: 1.07, duration: 0.05, ease: "power3.in" },
            base + 0.17,
          )
          .fromTo(
            `${sel} .vow-squeeze`,
            { opacity: 0, scale: 0.5 },
            { opacity: 0.9, scale: 1.5, duration: 0.06, ease: "power2.out" },
            base + 0.18,
          )
          .to(`${sel} .vow-squeeze`, { opacity: 0, duration: 0.05 }, base + 0.23)
          .fromTo(
            `${sel} .vow-dust`,
            { opacity: 0, scale: 0.35 },
            { opacity: 0.8, scale: 1.7, duration: 0.06, ease: "power2.out" },
            base + 0.19,
          )
          .to(`${sel} .vow-dust`, { opacity: 0, duration: 0.05 }, base + 0.24)
          /* Lift, and the initials remain. */
          .to(
            `${sel} .vow-die`,
            { yPercent: -240, x: stage.pressX, opacity: 0, scale: 1.3, filter: "blur(2.5px)", duration: 0.07, ease: "power2.out" },
            base + 0.24,
          )
          .to(
            `${sel} .vow-pool`,
            { scaleY: 1, scaleX: 1, duration: 0.06, ease: "expo.out" },
            base + 0.25,
          )
          .fromTo(
            `${sel} .vow-print`,
            { opacity: 0, scale: 0.82 },
            { opacity: 1, scale: 1, duration: 0.06, ease: "expo.out" },
            base + 0.26,
          )
          .fromTo(
            `${sel} .vow-sealed`,
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, duration: 0.05, ease: "expo.out" },
            base + 0.28,
          )
          .fromTo(
            `.vow-tray-dot--${i + 1}`,
            { opacity: 0.22, scale: 0.7 },
            { opacity: 1, scale: 1, duration: 0.06, ease: "expo.out" },
            base + 0.27,
          );

        if (i < ROMAN.length - 1) {
          tl.to(
            `${sel} .vow-text, ${sel} .vow-numeral, ${sel} .vow-sealzone, ${sel} .vow-sealed`,
            { opacity: 0, y: -34, duration: 0.07, ease: "power1.in" },
            base + 0.32,
          ).to(
            `${sel} .vow-light`,
            { opacity: 0, duration: 0.07, ease: "power1.in" },
            base + 0.32,
          );
        }
      });

      tl.fromTo(
        ".vows-foot",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.05, ease: "expo.out" },
        0.94,
      );
    }, section);

    return () => ctx.revert();
  }, [motionMode]);

  const handlePress = (event: MouseEvent<HTMLButtonElement>, index: number) => {
    const zone = event.currentTarget.closest<HTMLElement>(".vow-sealzone");
    const pool = zone?.querySelector<HTMLElement>(".vow-pool");
    const print = zone?.querySelector<HTMLElement>(".vow-print");
    const squeeze = zone?.querySelector<HTMLElement>(".vow-squeeze");
    if (pool) {
      gsap
        .timeline()
        .to(pool, { scaleY: 0.9, scaleX: 1.06, duration: 0.12, ease: "power3.in" })
        .to(pool, { scaleY: 1, scaleX: 1, duration: 0.6, ease: "expo.out" }, 0.12);
      const rect = pool.getBoundingClientRect();
      engineRef.current?.burstAt(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        "ambient",
      );
    }
    if (print) {
      gsap.fromTo(print, { scale: 1 }, { scale: 1.06, duration: 0.3, ease: "expo.out" });
    }
    if (squeeze) {
      gsap.fromTo(
        squeeze,
        { opacity: 0.85, scale: 0.5 },
        { opacity: 0, scale: 1.6, duration: 0.7, ease: "expo.out" },
      );
    }
    setPressed((prev) => prev.map((value, i) => (i === index ? true : value)));
  };

  return (
    <section
      className="vows-section"
      ref={sectionRef}
      data-stage="vows"
      data-active="1"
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
            Three promises, set in wax
            <span className="eyebrow-rule" aria-hidden="true" />
          </p>
          <h2 className="sr-only" id="vows-heading">
            Three promises, each pressed into warm wax with the initials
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
                <div className="vow-sealzone">
                  <button
                    type="button"
                    className="vow-waxbtn"
                    onClick={(event) => handlePress(event, index)}
                    aria-label={`Press the wax seal onto promise ${ROMAN[index]}`}
                  >
                    <span className="vow-pool">
                      <WaxBlob className="vow-wax" />
                    </span>
                    <span className="vow-print" aria-hidden="true">
                      <span>{first}</span>
                      <span className="vow-amp">&amp;</span>
                      <span>{second}</span>
                    </span>
                  </button>
                  <span className="vow-squeeze" aria-hidden="true" />
                  <span className="vow-dust" aria-hidden="true" />
                  <span className="vow-die" aria-hidden="true">
                    <BrassDie className="vow-die-svg" />
                  </span>
                  <span className="vow-sealed micro micro--gold">Sealed</span>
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
        you in the ordinary hours, not only the bright ones. Under each promise a
        pool of wax forms and a brass die descends from a different angle to press
        it, leaving the initials in the wax with a ring of dust and the word
        Sealed. A row of three marks fills at the bottom. Each finished seal can
        also be pressed by hand.
      </p>
    </section>
  );
}
