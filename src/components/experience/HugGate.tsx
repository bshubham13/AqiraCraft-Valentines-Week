"use client";

import { useEffect, useRef, useState } from "react";
import { EmberMark, HugMark } from "@/components/art/HugArt";
import { gsap } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";

interface HugGateProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  reduced: boolean;
  onOpen: () => void;
}

export default function HugGate({ data, engineRef, reduced, onOpen }: HugGateProps) {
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

    const burst = () => {
      const ember = root.querySelector<HTMLElement>(".hug-gate-ember");
      if (ember) {
        const rect = ember.getBoundingClientRect();
        engineRef.current?.burstAt(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
          "ambient",
        );
      }
    };

    timelineRef.current = gsap
      .timeline({
        defaults: { ease: "power2.out" },
        onComplete: onOpen,
      })
      .to(root.querySelectorAll(".hug-gate-ember"), {
        scale: 1.28,
        duration: 0.24,
        ease: "power1.inOut",
      })
      .to(
        root.querySelectorAll(".hug-gate-panel--left"),
        { xPercent: -86, rotate: -2, opacity: 0.16, duration: 0.95, ease: "power3.inOut" },
        0.22,
      )
      .to(
        root.querySelectorAll(".hug-gate-panel--right"),
        { xPercent: 86, rotate: 2, opacity: 0.16, duration: 0.95, ease: "power3.inOut" },
        0.22,
      )
      .to(
        root.querySelectorAll(".hug-gate-spill"),
        { opacity: 1, scale: 1.12, duration: 0.7, ease: "power2.out" },
        0.3,
      )
      .to(
        root.querySelectorAll(".hug-gate-ember"),
        { scale: 2.6, opacity: 0, duration: 0.7, ease: "power2.out" },
        0.42,
      )
      .call(burst, undefined, 0.46)
      .fromTo(
        root.querySelectorAll(".hug-gate-hands"),
        { opacity: 0, scale: 0.7, y: 8 },
        { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "expo.out" },
        0.62,
      )
      .to(
        root.querySelectorAll(".sealed-title, .sealed-prompt, .sealed-from, .sealed-day, .hug-gate-open"),
        { y: -12, opacity: 0, duration: 0.3, stagger: 0.03, ease: "power1.in" },
        1.12,
      )
      .to(
        root.querySelectorAll(".sealed-aurora, .sealed-corner, .sealed-inner, .hug-gate-warm, .hug-gate-hands"),
        { opacity: 0, duration: 0.24, ease: "power1.in" },
        1.3,
      )
      .to(root, { opacity: 0, duration: 0.2, ease: "power1.in" }, 1.44);
  };

  return (
    <main
      id="top"
      className="sealed-screen hug-gate"
      ref={rootRef}
      aria-labelledby="hug-gate-title"
    >
      <div className="sealed-aurora" aria-hidden="true" />
      <div className="sealed-glow" aria-hidden="true" />
      <div className="hug-gate-warm" aria-hidden="true" />

      <span className="sealed-corner sealed-corner--tl micro micro--dim" aria-hidden="true">
        Warmth, before words
      </span>
      <span className="sealed-corner sealed-corner--tr micro micro--dim" aria-hidden="true">
        06 / 08
      </span>
      <span className="sealed-corner sealed-corner--bl micro micro--dim" aria-hidden="true">
        12 February
      </span>
      <span className="sealed-corner sealed-corner--br micro micro--dim" aria-hidden="true">
        Come closer
      </span>

      <div className="sealed-inner hug-gate-inner">
        <p className="sealed-day micro micro--gold">12 February · Hug Day</p>
        <h1 className="sealed-title" id="hug-gate-title">
          For <em>{data.receiver}</em>
        </h1>

        <button
          type="button"
          className="hug-gate-button"
          onClick={handleOpen}
          disabled={opening}
          aria-label={`Draw the light aside to open Hug Day for ${data.receiver}`}
        >
          <span className="hug-gate-stage">
            <span className="hug-gate-spill" aria-hidden="true" />
            <span className="hug-gate-panel hug-gate-panel--left" aria-hidden="true" />
            <span className="hug-gate-panel hug-gate-panel--right" aria-hidden="true" />
            <span className="hug-gate-seam" aria-hidden="true" />
            <span className="hug-gate-hands" aria-hidden="true">
              <HugMark className="hug-gate-hands-svg" />
            </span>
            <span className="hug-gate-ember" aria-hidden="true">
              <EmberMark className="hug-gate-ember-svg" />
            </span>
          </span>
        </button>

        <p className="sealed-prompt" aria-live="polite">
          <span className="tap-rule" aria-hidden="true" />
          <span>{opening ? "The light is coming through" : "Draw the light aside"}</span>
          <span className="tap-rule tap-rule--right" aria-hidden="true" />
        </p>
        <p className="hug-gate-open micro micro--gold" aria-hidden="true">
          The warmth comes through
        </p>
        <p className="sealed-from micro micro--dim">
          Warmth, before words · from {data.giver}
        </p>
      </div>
    </main>
  );
}
