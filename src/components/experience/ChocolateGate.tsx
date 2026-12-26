"use client";

import { useEffect, useRef, useState } from "react";
import ClocheArt from "@/components/art/ClocheArt";
import { gsap } from "@/lib/gsap";
import { initialOf } from "@/lib/journey";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";

interface ChocolateGateProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  reduced: boolean;
  onOpen: () => void;
}

export default function ChocolateGate({
  data,
  engineRef,
  reduced,
  onOpen,
}: ChocolateGateProps) {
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

    const dome = root.querySelector<HTMLElement>(".cloche-dome");
    if (dome) {
      const rect = dome.getBoundingClientRect();
      engineRef.current?.burstAt(
        rect.left + rect.width / 2,
        rect.top + rect.height * 0.62,
        "ambient",
      );
    }

    timelineRef.current = gsap
      .timeline({
        defaults: { ease: "power2.out" },
        onComplete: onOpen,
      })
      .to(
        root.querySelectorAll(".cloche-dome"),
        { y: "-58%", rotate: 8, opacity: 0, duration: 0.72, ease: "power3.inOut" },
        0,
      )
      .to(
        root.querySelectorAll(".cloche-beam"),
        { opacity: 0.88, scaleY: 1, duration: 0.6, ease: "power2.out" },
        0.14,
      )
      .to(
        root.querySelectorAll(".cloche-aura"),
        { opacity: 1, scale: 1.12, duration: 0.56, ease: "power2.out" },
        0.14,
      )
      .to(
        root.querySelectorAll(".cloche-steam span"),
        { opacity: 0.9, y: "-46%", duration: 0.5, stagger: 0.07 },
        0.12,
      )
      .to(
        root.querySelectorAll(".cloche-bonbon"),
        { scale: 1.16, y: -8, duration: 0.62, ease: "power2.out" },
        0.16,
      )
      .to(
        root.querySelectorAll(".cloche-tag"),
        { scale: 1.12, opacity: 0.9, duration: 0.4 },
        0.2,
      )
      .to(
        root.querySelectorAll(".sealed-title, .sealed-prompt, .sealed-from, .sealed-day"),
        { y: -12, opacity: 0, duration: 0.3, stagger: 0.025, ease: "power1.in" },
        0.52,
      )
      .to(
        root.querySelectorAll(".sealed-aurora, .sealed-corner, .sealed-inner"),
        { opacity: 0, duration: 0.24, ease: "power1.in" },
        0.74,
      )
      .to(root, { opacity: 0, duration: 0.2, ease: "power1.in" }, 0.88);
  };

  return (
    <main
      id="top"
      className="sealed-screen chocolate-gate"
      ref={rootRef}
      aria-labelledby="chocolate-gate-title"
    >
      <div className="sealed-aurora" aria-hidden="true" />
      <div className="sealed-glow" aria-hidden="true" />
      <div className="chocolate-gate-halo" aria-hidden="true" />

      <span className="sealed-corner sealed-corner--tl micro micro--dim" aria-hidden="true">
        Private delivery
      </span>
      <span className="sealed-corner sealed-corner--tr micro micro--dim" aria-hidden="true">
        03 / 08
      </span>
      <span className="sealed-corner sealed-corner--bl micro micro--dim" aria-hidden="true">
        09 February
      </span>
      <span className="sealed-corner sealed-corner--br micro micro--dim" aria-hidden="true">
        Made by hand
      </span>

      <div className="sealed-inner chocolate-gate-inner">
        <p className="sealed-day micro micro--gold">09 February · Chocolate Day</p>
        <h1 className="sealed-title" id="chocolate-gate-title">
          For <em>{data.receiver}</em>
        </h1>

        <button
          type="button"
          className="chocolate-cloche-button"
          onClick={handleOpen}
          disabled={opening}
          aria-label={`Lift the glass cloche to open Chocolate Day for ${data.receiver}`}
        >
          <span className="chocolate-cloche-stage">
            <ClocheArt mark={glyph} />
          </span>
        </button>

        <p className="sealed-prompt" aria-live="polite">
          <span className="tap-rule" aria-hidden="true" />
          <span>{opening ? "Lifting the cloche" : "Tap to lift the cloche"}</span>
          <span className="tap-rule tap-rule--right" aria-hidden="true" />
        </p>
        <p className="sealed-from micro micro--dim">
          A slow-made truffle, kept under glass · from {data.giver}
        </p>
      </div>
    </main>
  );
}
