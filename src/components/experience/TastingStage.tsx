"use client";

import { useEffect, useRef, useState } from "react";
import { TruffleSvg } from "@/components/art/ChocolateArt";
import type { TruffleVariant } from "@/components/art/ChocolateArt";
import { gsap } from "@/lib/gsap";
import type { MotionMode } from "./GatherChapter";

interface TruffleChoice {
  id: string;
  idx: string;
  name: string;
  variant: TruffleVariant;
  reason: string;
}

const TRUFFLES: TruffleChoice[] = [
  {
    id: "praline",
    idx: "i",
    name: "Praline",
    variant: "praline",
    reason: "For every ordinary morning that feels like a small celebration.",
  },
  {
    id: "caramel",
    idx: "ii",
    name: "Salted caramel",
    variant: "caramel",
    reason: "For the way you make waiting feel like part of the gift.",
  },
  {
    id: "cocoa",
    idx: "iii",
    name: "Cocoa nib",
    variant: "cocoa",
    reason: "For the quiet way you notice what no one else does.",
  },
  {
    id: "raspberry",
    idx: "iv",
    name: "Raspberry",
    variant: "raspberry",
    reason: "For the days that are softer just because you are in them.",
  },
  {
    id: "gianduja",
    idx: "v",
    name: "Gianduja",
    variant: "gianduja",
    reason: "For the plans we haven't made yet, and the ones we'll forget to keep.",
  },
  {
    id: "gold",
    idx: "vi",
    name: "Gold leaf",
    variant: "gold",
    reason: "For being the reason slow-made things are worth the wait.",
  },
];

interface TastingStageProps {
  motionMode: MotionMode;
}

export default function TastingStage({ motionMode }: TastingStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const chosen = TRUFFLES.find((truffle) => truffle.id === selected) ?? null;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || motionMode !== "enhanced") return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: {
          trigger: section,
          start: "top 66%",
          end: "top 14%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        ".tasting-box",
        {
          opacity: 0,
          y: 34,
          scale: 0.96,
          rotateX: 8,
          transformPerspective: 1000,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          duration: 0.7,
          ease: "expo.out",
          transformPerspective: 1000,
        },
        0,
      )
        .fromTo(
          ".tasting-title",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.32, ease: "expo.out" },
          0,
        )
        .fromTo(
          ".tasting-lede",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.26, ease: "expo.out" },
          0.06,
        )
        .fromTo(
          ".truffle-choice",
          { opacity: 0, y: 18, scale: 0.86 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.34,
            stagger: 0.055,
            ease: "expo.out",
          },
          0.14,
        )
        .fromTo(
          ".tasting-note",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.26, ease: "expo.out" },
          0.5,
        )
        .fromTo(
          ".tasting-actions",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.2, ease: "expo.out" },
          0.62,
        );
    }, section);

    return () => ctx.revert();
  }, [motionMode]);

  return (
    <section
      className="tasting-section"
      ref={sectionRef}
      data-stage="tasting"
      data-tasting={selected ?? "open"}
      aria-labelledby="tasting-heading"
    >
      <div className="tasting-glow" aria-hidden="true" />
      <span className="tasting-side tasting-side--left micro micro--dim" aria-hidden="true">
        Six small reasons
      </span>
      <span className="tasting-side tasting-side--right micro micro--dim" aria-hidden="true">
        Take your pick
      </span>

      <div className="tasting-inner">
        <p className="tasting-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          From the box
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>
        <h2 className="tasting-title" id="tasting-heading">
          A box of reasons, <em>made by hand.</em>
        </h2>
        <p className="tasting-lede">
          Each one is here for a reason of its own. Choose a truffle, or leave
          the box untouched — it stays complete either way.
        </p>

        <div className="tasting-box">
          <span className="tasting-box-rim" aria-hidden="true" />
          <span className="tasting-box-mark" aria-hidden="true">
            09
          </span>
          <div className="tasting-tray" role="group" aria-label="Six handmade truffles">
            {TRUFFLES.map((truffle) => {
              const isChosen = selected === truffle.id;
              return (
                <button
                  key={truffle.id}
                  type="button"
                  className={`truffle-choice${isChosen ? " is-chosen" : ""}`}
                  aria-pressed={isChosen}
                  onClick={() => setSelected(truffle.id)}
                >
                  <span className="truffle-choice-art" aria-hidden="true">
                    <TruffleSvg variant={truffle.variant} />
                  </span>
                  <span className="truffle-choice-meta">
                    <span className="truffle-choice-num">{truffle.idx}</span>
                    <span className="truffle-choice-name">{truffle.name}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="tasting-note" aria-live="polite">
          {chosen ? (
            <>
              <span className="tasting-note-mark" aria-hidden="true" />
              <p className="tasting-note-title micro micro--gold">
                {chosen.name} · {chosen.idx}
              </p>
              <p className="tasting-note-line">{chosen.reason}</p>
            </>
          ) : (
            <p className="tasting-note-quiet">
              Six small reasons, each one true. Pick a truffle whenever you
              like — or simply read on.
            </p>
          )}
        </div>

        <div className="tasting-actions">
          <a className="link-quiet" href="#chocolate-message">
            Read the letter first
          </a>
        </div>
      </div>
    </section>
  );
}
