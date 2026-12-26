"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { initialOf } from "@/lib/journey";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";

interface PromiseGateProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  reduced: boolean;
  onOpen: () => void;
}

export default function PromiseGate({
  data,
  engineRef,
  reduced,
  onOpen,
}: PromiseGateProps) {
  const rootRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [opening, setOpening] = useState(false);
  const glyph = initialOf(data.giver, "A");

  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
    };
  }, []);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    engineRef.current?.setMode("ambient");

    if (reduced) {
      onOpen();
      return;
    }

    const root = rootRef.current;
    if (!root) {
      onOpen();
      return;
    }

    const stone = root.querySelector<HTMLElement>(".promise-gate-stone");
    if (stone) {
      const rect = stone.getBoundingClientRect();
      engineRef.current?.burstAt(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        "ambient",
      );
    }

    timelineRef.current = gsap
      .timeline({
        defaults: { ease: "power2.out" },
        onComplete: onOpen,
      })
      .to(
        root.querySelectorAll(".promise-gate-knot"),
        { scale: 1.4, opacity: 0, duration: 0.4, ease: "power2.in" },
        0,
      )
      .to(
        root.querySelectorAll(".promise-gate-cord"),
        { yPercent: -6, opacity: 0, duration: 0.5, ease: "power2.in" },
        0.04,
      )
      .to(
        root.querySelectorAll(".promise-gate-stone"),
        { y: -74, rotate: 9, scale: 1.04, duration: 0.72, ease: "power2.out" },
        0.06,
      )
      .to(
        root.querySelectorAll(".promise-gate-glow"),
        { opacity: 1, scale: 1.08, duration: 0.7, ease: "power2.out" },
        0.2,
      )
      .to(
        root.querySelectorAll(".promise-gate-card"),
        { rotateX: -8, y: -6, duration: 0.6, ease: "power2.out" },
        0.34,
      )
      .to(
        root.querySelectorAll(".sealed-title, .sealed-prompt, .sealed-from, .sealed-day"),
        { y: -12, opacity: 0, duration: 0.3, stagger: 0.025, ease: "power1.in" },
        0.52,
      )
      .to(
        root.querySelectorAll(".sealed-aurora, .sealed-corner, .sealed-inner, .promise-gate-halo"),
        { opacity: 0, duration: 0.24, ease: "power1.in" },
        0.74,
      )
      .to(root, { opacity: 0, duration: 0.2, ease: "power1.in" }, 0.88);
  };

  return (
    <main
      id="top"
      className="sealed-screen promise-gate"
      ref={rootRef}
      aria-labelledby="promise-gate-title"
    >
      <div className="sealed-aurora" aria-hidden="true" />
      <div className="sealed-glow" aria-hidden="true" />
      <div className="promise-gate-halo" aria-hidden="true" />

      <span className="sealed-corner sealed-corner--tl micro micro--dim" aria-hidden="true">
        Set down in quiet
      </span>
      <span className="sealed-corner sealed-corner--tr micro micro--dim" aria-hidden="true">
        05 / 08
      </span>
      <span className="sealed-corner sealed-corner--bl micro micro--dim" aria-hidden="true">
        11 February
      </span>
      <span className="sealed-corner sealed-corner--br micro micro--dim" aria-hidden="true">
        A promise, kept
      </span>

      <div className="sealed-inner promise-gate-inner">
        <p className="sealed-day micro micro--gold">11 February · Promise Day</p>
        <h1 className="sealed-title" id="promise-gate-title">
          For <em>{data.receiver}</em>
        </h1>

        <button
          type="button"
          className="promise-gate-button"
          onClick={handleOpen}
          disabled={opening}
          aria-label={`Lift the stone to open Promise Day for ${data.receiver}`}
        >
          <span className="promise-gate-stage">
            <span className="promise-gate-glow" aria-hidden="true" />
            <span className="promise-gate-card" aria-hidden="true">
              <span className="promise-gate-card-fold" />
              <span className="promise-gate-card-lines" />
              <span className="promise-gate-card-mark">{glyph}</span>
            </span>
            <span className="promise-gate-cord" aria-hidden="true" />
            <span className="promise-gate-stone" aria-hidden="true">
              <span className="promise-gate-stone-sheen" />
              <span className="promise-gate-stone-fleck promise-gate-stone-fleck--a" />
              <span className="promise-gate-stone-fleck promise-gate-stone-fleck--b" />
            </span>
            <span className="promise-gate-knot" aria-hidden="true" />
          </span>
        </button>

        <p className="sealed-prompt" aria-live="polite">
          <span className="tap-rule" aria-hidden="true" />
          <span>{opening ? "Lifting the stone" : "Tap to lift the stone"}</span>
          <span className="tap-rule tap-rule--right" aria-hidden="true" />
        </p>
        <p className="sealed-from micro micro--dim">
          A quiet vow, set down · from {data.giver}
        </p>
      </div>
    </main>
  );
}
