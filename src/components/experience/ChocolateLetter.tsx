"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import { firstName, initialOf } from "@/lib/journey";
import type { MotionMode } from "./GatherChapter";

interface ChocolateLetterProps {
  data: JourneyData;
  motionMode: MotionMode;
}

export default function ChocolateLetter({ data, motionMode }: ChocolateLetterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const paragraphs = data.message.split(/\n{2,}/).filter(Boolean);
  const stamp = initialOf(data.giver, "A");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || motionMode !== "enhanced") return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: {
          trigger: section,
          start: "top 48%",
          end: "top 8%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        ".recipe-card",
        { opacity: 0, y: 30, rotate: -0.7, scale: 0.98 },
        { opacity: 1, y: 0, rotate: 0, scale: 1, duration: 0.72, ease: "expo.out" },
        0,
      )
        .fromTo(
          ".recipe-kicker",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.3, ease: "expo.out" },
          0.02,
        )
        .fromTo(
          ".recipe-title",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.38, ease: "expo.out" },
          0,
        )
        .fromTo(
          ".recipe-rule",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.36, ease: "power2.out" },
          0.08,
        )
        .fromTo(
          ".recipe-ingredients",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.2, ease: "expo.out" },
          0.12,
        )
        .fromTo(
          ".recipe-para",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.32, stagger: 0.11, ease: "expo.out" },
          0.2,
        )
        .fromTo(
          ".recipe-sign",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.26, ease: "expo.out" },
          0.72,
        )
        .fromTo(
          ".recipe-stamp",
          { opacity: 0, scale: 0.8, rotate: -14 },
          { opacity: 1, scale: 1, rotate: -7, duration: 0.24, ease: "expo.out" },
          0.78,
        );
    }, section);

    return () => ctx.revert();
  }, [motionMode]);

  return (
    <section
      className="chocolate-letter-section"
      id="chocolate-message"
      ref={sectionRef}
      data-stage="letter"
      aria-labelledby="chocolate-letter-heading"
    >
      <div className="letter-candle chocolate-candle" aria-hidden="true" />
      <div className="letter-haze chocolate-haze" aria-hidden="true" />
      <span className="chocolate-letter-side chocolate-letter-side--left micro micro--dim" aria-hidden="true">
        A recipe, kept
      </span>
      <span className="chocolate-letter-side chocolate-letter-side--right micro micro--dim" aria-hidden="true">
        Read it slowly
      </span>

      <div className="chocolate-letter-inner">
        <p className="recipe-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          From the chocolatier&rsquo;s notebook
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>
        <h2 className="recipe-title" id="chocolate-letter-heading">
          The secret is <em>patience.</em>
        </h2>

        <article className="recipe-card">
          <span className="recipe-rule" aria-hidden="true" />
          <header className="recipe-head">
            <span className="micro micro--gold">Recipe no. 09 · for {firstName(data.receiver)}</span>
            <span className="recipe-date micro micro--dim">09 · 02</span>
          </header>

          <p className="recipe-ingredients micro micro--dim">
            <span>Time</span>
            <i aria-hidden="true" />
            <span>Warmth</span>
            <i aria-hidden="true" />
            <span>A little mischief</span>
          </p>

          <div className="recipe-body">
            {paragraphs.map((paragraph, index) => (
              <p className="recipe-para" key={index}>
                {paragraph}
              </p>
            ))}
          </div>

          <footer className="recipe-sign">
            <span className="recipe-sign-label">Made slowly,</span>
            <em>{data.giver}</em>
          </footer>

          <span className="recipe-stamp" aria-hidden="true">
            <span className="recipe-stamp-ring">
              <em>{stamp}</em>
            </span>
            <span className="recipe-stamp-text">Hand tempered</span>
          </span>
        </article>

        <p className="recipe-foot micro micro--dim" aria-hidden="true">
          Written for {firstName(data.receiver)} · 09.02
        </p>
      </div>
    </section>
  );
}
