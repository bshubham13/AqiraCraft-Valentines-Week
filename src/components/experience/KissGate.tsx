"use client";

import { useEffect, useRef, useState } from "react";
import { Flame, KissMark } from "@/components/art/KissArt";
import { gsap } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";

interface KissGateProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  reduced: boolean;
  onOpen: () => void;
}

export default function KissGate({ data, engineRef, reduced, onOpen }: KissGateProps) {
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
      const kiss = root.querySelector<HTMLElement>(".kiss-gate-kiss");
      if (kiss) {
        const rect = kiss.getBoundingClientRect();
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
      .to(root.querySelectorAll(".kiss-gate-fog"), {
        opacity: 0,
        scale: 1.18,
        duration: 0.9,
        ease: "power2.inOut",
      })
      .fromTo(
        root.querySelectorAll(".kiss-gate-kiss"),
        { opacity: 0, scale: 0.62, rotate: -6 },
        { opacity: 1, scale: 1, rotate: 0, duration: 0.7, ease: "expo.out" },
        0.24,
      )
      .call(burst, undefined, 0.42)
      .fromTo(
        root.querySelectorAll(".kiss-gate-flame"),
        { opacity: 0, scale: 0.5, y: 10 },
        { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: "expo.out" },
        0.4,
      )
      .to(
        root.querySelectorAll(".kiss-gate-spill"),
        { opacity: 1, scale: 1.1, duration: 0.7, ease: "power2.out" },
        0.3,
      )
      .to(
        root.querySelectorAll(".sealed-title, .sealed-prompt, .sealed-from, .sealed-day, .kiss-gate-open"),
        { y: -12, opacity: 0, duration: 0.3, stagger: 0.03, ease: "power1.in" },
        1.1,
      )
      .to(
        root.querySelectorAll(".sealed-aurora, .sealed-corner, .sealed-inner, .kiss-gate-warm"),
        { opacity: 0, duration: 0.24, ease: "power1.in" },
        1.28,
      )
      .to(root, { opacity: 0, duration: 0.2, ease: "power1.in" }, 1.42);
  };

  return (
    <main
      id="top"
      className="sealed-screen kiss-gate"
      ref={rootRef}
      aria-labelledby="kiss-gate-title"
    >
      <div className="sealed-aurora" aria-hidden="true" />
      <div className="sealed-glow" aria-hidden="true" />
      <div className="kiss-gate-warm" aria-hidden="true" />

      <span className="sealed-corner sealed-corner--tl micro micro--dim" aria-hidden="true">
        Near, before words
      </span>
      <span className="sealed-corner sealed-corner--tr micro micro--dim" aria-hidden="true">
        07 / 08
      </span>
      <span className="sealed-corner sealed-corner--bl micro micro--dim" aria-hidden="true">
        13 February
      </span>
      <span className="sealed-corner sealed-corner--br micro micro--dim" aria-hidden="true">
        A little closer
      </span>

      <div className="sealed-inner kiss-gate-inner">
        <p className="sealed-day micro micro--gold">13 February · Kiss Day</p>
        <h1 className="sealed-title" id="kiss-gate-title">
          For <em>{data.receiver}</em>
        </h1>

        <button
          type="button"
          className="kiss-gate-button"
          onClick={handleOpen}
          disabled={opening}
          aria-label={`Clear the glass and open Kiss Day for ${data.receiver}`}
        >
          <span className="kiss-gate-stage">
            <span className="kiss-gate-spill" aria-hidden="true" />
            <span className="kiss-gate-glass" aria-hidden="true" />
            <span className="kiss-gate-kiss" aria-hidden="true">
              <KissMark className="kiss-gate-kiss-svg" />
            </span>
            <span className="kiss-gate-flame" aria-hidden="true">
              <Flame className="kiss-gate-flame-svg" />
            </span>
            <span className="kiss-gate-fog" aria-hidden="true" />
            <span className="kiss-gate-rim" aria-hidden="true" />
          </span>
        </button>

        <p className="sealed-prompt" aria-live="polite">
          <span className="tap-rule" aria-hidden="true" />
          <span>{opening ? "The glass is clearing" : "Lean in, and breathe"}</span>
          <span className="tap-rule tap-rule--right" aria-hidden="true" />
        </p>
        <p className="kiss-gate-open micro micro--gold" aria-hidden="true">
          The nearness comes through
        </p>
        <p className="sealed-from micro micro--dim">
          Near, before words · from {data.giver}
        </p>
      </div>
    </main>
  );
}
