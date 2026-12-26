"use client";

import { useEffect, useRef, useState } from "react";
import { Filigree, HeartBevel, HeartClasp, HeartClipDefs } from "@/components/art/KeepsakeArt";
import { gsap } from "@/lib/gsap";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";

interface ValentineGateProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  reduced: boolean;
  onOpen: () => void;
}

export default function ValentineGate({ data, engineRef, reduced, onOpen }: ValentineGateProps) {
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
      const heart = root.querySelector<HTMLElement>(".valentine-gate-heart");
      if (heart) {
        const rect = heart.getBoundingClientRect();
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
      .to(root.querySelectorAll(".valentine-gate-clasp"), {
        scale: 1.22,
        duration: 0.26,
        ease: "power1.inOut",
      })
      .to(
        root.querySelectorAll(".valentine-gate-lid"),
        {
          rotateX: -104,
          yPercent: -10,
          duration: 1,
          ease: "power3.inOut",
        },
        0.24,
      )
      .to(
        root.querySelectorAll(".valentine-gate-spill"),
        { opacity: 1, scale: 1.16, duration: 0.8, ease: "power2.out" },
        0.3,
      )
      .fromTo(
        root.querySelectorAll(".valentine-gate-heart"),
        { opacity: 0, scale: 0.5, yPercent: 18 },
        { opacity: 1, scale: 1, yPercent: 0, duration: 0.8, ease: "expo.out" },
        0.45,
      )
      .call(burst, undefined, 0.6)
      .to(
        root.querySelectorAll(".valentine-gate-clasp"),
        { opacity: 0, duration: 0.4 },
        0.5,
      )
      .to(
        root.querySelectorAll(".sealed-title, .sealed-prompt, .sealed-from, .sealed-day, .valentine-gate-open"),
        { y: -12, opacity: 0, duration: 0.3, stagger: 0.03, ease: "power1.in" },
        1.16,
      )
      .to(
        root.querySelectorAll(".sealed-aurora, .sealed-corner, .sealed-inner, .valentine-gate-warm"),
        { opacity: 0, duration: 0.24, ease: "power1.in" },
        1.34,
      )
      .to(root, { opacity: 0, duration: 0.2, ease: "power1.in" }, 1.48);
  };

  return (
    <main
      id="top"
      className="sealed-screen valentine-gate"
      ref={rootRef}
      aria-labelledby="valentine-gate-title"
    >
      <div className="sealed-aurora" aria-hidden="true" />
      <div className="sealed-glow" aria-hidden="true" />
      <div className="valentine-gate-warm" aria-hidden="true" />

      <span className="sealed-corner sealed-corner--tl micro micro--dim" aria-hidden="true">
        The last, and the first
      </span>
      <span className="sealed-corner sealed-corner--tr micro micro--dim" aria-hidden="true">
        08 / 08
      </span>
      <span className="sealed-corner sealed-corner--bl micro micro--dim" aria-hidden="true">
        14 February
      </span>
      <span className="sealed-corner sealed-corner--br micro micro--dim" aria-hidden="true">
        Keep this one
      </span>

      <div className="sealed-inner valentine-gate-inner">
        <p className="sealed-day micro micro--gold">14 February · Valentine Day</p>
        <h1 className="sealed-title" id="valentine-gate-title">
          For <em>{data.receiver}</em>
        </h1>

        <button
          type="button"
          className="valentine-gate-button"
          onClick={handleOpen}
          disabled={opening}
          aria-label={`Open the keepsake box and begin Valentine Day for ${data.receiver}`}
        >
          <span className="valentine-gate-stage">
            <HeartClipDefs />
            <span className="valentine-gate-shadow" aria-hidden="true" />
            <span className="valentine-gate-spill" aria-hidden="true" />
            <span className="valentine-gate-box">
              <span className="valentine-gate-interior" aria-hidden="true" />
              <span className="valentine-gate-heart" aria-hidden="true">
                <span className="valentine-gate-heart-glass" />
                <HeartBevel className="valentine-gate-heart-bevel" />
              </span>
              <span className="valentine-gate-lid" aria-hidden="true">
                <span className="valentine-gate-lid-face" />
                <Filigree className="valentine-gate-filigree valentine-gate-filigree--tl" />
                <Filigree className="valentine-gate-filigree valentine-gate-filigree--br" />
                <span className="valentine-gate-clasp">
                  <HeartClasp className="valentine-gate-clasp-svg" />
                </span>
              </span>
            </span>
          </span>
        </button>

        <p className="sealed-prompt" aria-live="polite">
          <span className="tap-rule" aria-hidden="true" />
          <span>{opening ? "The lid is lifting" : "Open the keepsake"}</span>
          <span className="tap-rule tap-rule--right" aria-hidden="true" />
        </p>
        <p className="valentine-gate-open micro micro--gold" aria-hidden="true">
          The whole week, in one heart
        </p>
        <p className="sealed-from micro micro--dim">
          Always, and always · from {data.giver}
        </p>
      </div>
    </main>
  );
}
