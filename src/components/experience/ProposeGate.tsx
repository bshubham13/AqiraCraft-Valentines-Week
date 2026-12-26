"use client";

import { useEffect, useRef, useState } from "react";
import RingBoxArt from "@/components/art/RingBoxArt";
import WaxSeal from "@/components/art/WaxSeal";
import { gsap } from "@/lib/gsap";
import { initialOf } from "@/lib/journey";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";

interface ProposeGateProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  reduced: boolean;
  onOpen: () => void;
}

export default function ProposeGate({
  data,
  engineRef,
  reduced,
  onOpen,
}: ProposeGateProps) {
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

    const seal = root.querySelector<HTMLElement>(".gate-seal");
    if (seal) {
      const rect = seal.getBoundingClientRect();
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
        root.querySelectorAll(".gate-seal"),
        { scale: 1.28, rotate: 18, opacity: 0, duration: 0.28, ease: "power2.in" },
        0,
      )
      .to(
        root.querySelectorAll(".gate-ribbon--v"),
        { x: "-155%", rotate: -7, opacity: 0, duration: 0.46, ease: "power2.in" },
        0.04,
      )
      .to(
        root.querySelectorAll(".gate-ribbon--h"),
        { y: "190%", rotate: 5, opacity: 0, duration: 0.5, ease: "power2.in" },
        0.08,
      )
      .to(
        root.querySelectorAll(".ringbox-lid"),
        { rotateX: -112, duration: 1, ease: "power3.inOut" },
        0.14,
      )
      .to(
        root.querySelectorAll(".ringbox-beam"),
        { opacity: 0.86, scaleY: 1, duration: 0.66, ease: "power2.out" },
        0.24,
      )
      .to(
        root.querySelectorAll(".ringbox-flare"),
        { opacity: 0.9, scale: 1.35, duration: 0.5, ease: "power2.out" },
        0.3,
      )
      .to(
        root.querySelectorAll(".ringbox-ring"),
        { opacity: 1, y: -14, scale: 1, duration: 0.62, ease: "power2.out" },
        0.44,
      )
      .to(
        root.querySelectorAll(".sealed-title, .sealed-prompt, .sealed-from, .sealed-day"),
        { y: -12, opacity: 0, duration: 0.3, stagger: 0.025, ease: "power1.in" },
        0.56,
      )
      .to(
        root.querySelectorAll(".sealed-aurora, .sealed-corner, .sealed-inner"),
        { opacity: 0, duration: 0.24, ease: "power1.in" },
        0.78,
      )
      .to(root, { opacity: 0, duration: 0.2, ease: "power1.in" }, 0.9);
  };

  return (
    <main
      id="top"
      className="sealed-screen propose-gate"
      ref={rootRef}
      aria-labelledby="propose-gate-title"
    >
      <div className="sealed-aurora" aria-hidden="true" />
      <div className="sealed-glow" aria-hidden="true" />
      <div className="propose-gate-halo" aria-hidden="true" />

      <span className="sealed-corner sealed-corner--tl micro micro--dim" aria-hidden="true">
        Private delivery
      </span>
      <span className="sealed-corner sealed-corner--tr micro micro--dim" aria-hidden="true">
        02 / 08
      </span>
      <span className="sealed-corner sealed-corner--bl micro micro--dim" aria-hidden="true">
        08 February
      </span>
      <span className="sealed-corner sealed-corner--br micro micro--dim" aria-hidden="true">
        Sealed in wax
      </span>

      <div className="sealed-inner propose-gate-inner">
        <p className="sealed-day micro micro--gold">08 February · Propose Day</p>
        <h1 className="sealed-title" id="propose-gate-title">
          For <em>{data.receiver}</em>
        </h1>

        <button
          type="button"
          className="propose-box-button"
          onClick={handleOpen}
          disabled={opening}
          aria-label={`Open the sealed Propose Day box for ${data.receiver}`}
        >
          <span className="propose-box-stage">
            <RingBoxArt mark={glyph} />
            <span className="gate-ribbon gate-ribbon--v" aria-hidden="true" />
            <span className="gate-ribbon gate-ribbon--h" aria-hidden="true" />
            <span className="gate-seal" aria-hidden="true">
              <WaxSeal glyph={glyph} />
            </span>
          </span>
        </button>

        <p className="sealed-prompt" aria-live="polite">
          <span className="tap-rule" aria-hidden="true" />
          <span>{opening ? "Breaking the seal" : "Tap to break the seal"}</span>
          <span className="tap-rule tap-rule--right" aria-hidden="true" />
        </p>
        <p className="sealed-from micro micro--dim">
          A question, tied in gold · from {data.giver}
        </p>
      </div>
    </main>
  );
}
