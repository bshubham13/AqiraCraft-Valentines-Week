"use client";

import { useEffect, useRef } from "react";
import { CairnMark } from "@/components/art/PromiseArt";
import { gsap } from "@/lib/gsap";
import type { MotionMode } from "./GatherChapter";

interface PromiseVowsProps {
  motionMode: MotionMode;
}

const VOWS = [
  "I will learn the shape of your quiet, and leave room for it.",
  "On the heavy days, I&rsquo;ll carry the small half first.",
  "I&rsquo;ll keep choosing you in the ordinary hours, not only the bright ones.",
];

export default function PromiseVows({ motionMode }: PromiseVowsProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || motionMode !== "enhanced") return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: {
          trigger: section,
          start: "top 66%",
          end: "top 22%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        ".vows-kicker",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.24, ease: "expo.out" },
        0,
      )
        .fromTo(
          ".vows-title",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.4, ease: "expo.out" },
          0.02,
        )
        .fromTo(
          ".vow",
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.12, ease: "expo.out" },
          0.16,
        )
        .fromTo(
          ".vow-rule",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.32, stagger: 0.12, ease: "power2.out" },
          0.2,
        )
        .fromTo(
          ".vows-foot",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.24, ease: "expo.out" },
          0.66,
        );
    }, section);

    return () => ctx.revert();
  }, [motionMode]);

  return (
    <section
      className="vows-section"
      ref={sectionRef}
      data-stage="vows"
      aria-labelledby="vows-heading"
    >
      <div className="vows-ambient" aria-hidden="true" />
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
        <h2 className="vows-title" id="vows-heading">
          What I actually <em>mean.</em>
        </h2>

        <ol className="vows-list">
          {VOWS.map((vow, index) => (
            <li className="vow" key={index}>
              <span className="vow-num" aria-hidden="true">
                {["I", "II", "III"][index]}
              </span>
              <p
                className="vow-text"
                dangerouslySetInnerHTML={{ __html: vow }}
              />
              <span className="vow-rule" aria-hidden="true" />
            </li>
          ))}
        </ol>

        <p className="vows-foot micro micro--dim">
          Not once, not loudly — every ordinary day, quietly.
        </p>
      </div>

      <span className="vows-mark" aria-hidden="true">
        <CairnMark />
      </span>
    </section>
  );
}
