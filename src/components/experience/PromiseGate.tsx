"use client";

import { useEffect, useRef, useState } from "react";
import { KnotMark } from "@/components/art/PromiseArt";
import { gsap } from "@/lib/gsap";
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

    const knot = root.querySelector<HTMLElement>(".promise-gate-knot");
    if (knot) {
      const rect = knot.getBoundingClientRect();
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
        root.querySelectorAll(".promise-gate-thread--l"),
        { x: 26, rotate: -5, duration: 0.6, ease: "power2.inOut" },
        0,
      )
      .to(
        root.querySelectorAll(".promise-gate-thread--r"),
        { x: -26, rotate: 5, duration: 0.6, ease: "power2.inOut" },
        0,
      )
      .to(
        root.querySelectorAll(".promise-gate-knot"),
        { opacity: 1, scale: 1, rotate: 0, duration: 0.7, ease: "expo.out" },
        0.16,
      )
      .to(
        root.querySelectorAll(".promise-gate-bloom"),
        { opacity: 1, scale: 1.12, duration: 0.72, ease: "power2.out" },
        0.24,
      )
      .fromTo(
        root.querySelectorAll(".promise-gate-ring"),
        { opacity: 0.85, scale: 0.3 },
        { opacity: 0, scale: 1.5, duration: 0.8, ease: "power2.out" },
        0.28,
      )
      .to(
        root.querySelectorAll(".promise-gate-sealed"),
        { opacity: 1, y: 0, duration: 0.3, ease: "expo.out" },
        0.56,
      )
      .to(
        root.querySelectorAll(".sealed-title, .sealed-prompt, .sealed-from, .sealed-day, .promise-gate-sealed"),
        { y: -12, opacity: 0, duration: 0.28, stagger: 0.03, ease: "power1.in" },
        0.74,
      )
      .to(
        root.querySelectorAll(".sealed-aurora, .sealed-corner, .sealed-inner, .promise-gate-halo"),
        { opacity: 0, duration: 0.24, ease: "power1.in" },
        0.86,
      )
      .to(root, { opacity: 0, duration: 0.2, ease: "power1.in" }, 0.94);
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
        Two threads, one vow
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
          aria-label={`Draw the threads together to open Promise Day for ${data.receiver}`}
        >
          <span className="promise-gate-stage">
            <span className="promise-gate-bloom" aria-hidden="true" />
            <span className="promise-gate-ring" aria-hidden="true" />
            <svg
              className="promise-gate-threads"
              viewBox="0 0 320 230"
              fill="none"
              aria-hidden="true"
            >
              <path
                className="promise-gate-thread promise-gate-thread--l"
                d="M -14 74 C 66 82 108 138 148 122 C 168 114 174 96 176 116"
              />
              <path
                className="promise-gate-thread promise-gate-thread--r"
                d="M 334 84 C 254 90 214 138 172 122 C 152 114 146 96 144 116"
              />
            </svg>
            <span className="promise-gate-knot" aria-hidden="true">
              <KnotMark className="promise-gate-knot-mark" />
            </span>
          </span>
        </button>

        <p className="sealed-prompt" aria-live="polite">
          <span className="tap-rule" aria-hidden="true" />
          <span>{opening ? "Tying the threads" : "Tap to draw the threads together"}</span>
          <span className="tap-rule tap-rule--right" aria-hidden="true" />
        </p>
        <p className="promise-gate-sealed micro micro--gold" aria-hidden="true">
          The knot holds
        </p>
        <p className="sealed-from micro micro--dim">
          A quiet vow, drawn tight · from {data.giver}
        </p>
      </div>
    </main>
  );
}
