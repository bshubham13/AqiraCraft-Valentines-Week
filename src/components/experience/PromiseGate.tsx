"use client";

import { useEffect, useRef, useState } from "react";
import { BrassDie, WaxBlob } from "@/components/art/PromiseArt";
import { gsap } from "@/lib/gsap";
import { initialsFor } from "@/lib/journey";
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
  const { first, second } = initialsFor(data);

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
      const wax = root.querySelector<HTMLElement>(".promise-gate-pool");
      if (wax) {
        const rect = wax.getBoundingClientRect();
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
      .fromTo(
        root.querySelectorAll(".promise-gate-die"),
        { yPercent: -220, opacity: 0, scale: 1.3, filter: "blur(3px)" },
        { yPercent: -96, opacity: 1, scale: 1.12, filter: "blur(0px)", duration: 0.4 },
        0,
      )
      .to(
        root.querySelectorAll(".promise-gate-die"),
        { yPercent: 0, scale: 1, duration: 0.22, ease: "power3.in" },
        0.4,
      )
      .to(
        root.querySelectorAll(".promise-gate-pool"),
        { scaleY: 0.88, scaleX: 1.07, duration: 0.22, ease: "power3.in" },
        0.4,
      )
      .fromTo(
        root.querySelectorAll(".promise-gate-squeeze"),
        { opacity: 0, scale: 0.5 },
        { opacity: 0.9, scale: 1.5, duration: 0.3, ease: "power2.out" },
        0.42,
      )
      .to(
        root.querySelectorAll(".promise-gate-squeeze"),
        { opacity: 0, duration: 0.2, ease: "power1.out" },
        0.62,
      )
      .fromTo(
        root.querySelectorAll(".promise-gate-dust"),
        { opacity: 0, scale: 0.35 },
        { opacity: 0.8, scale: 1.7, duration: 0.3, ease: "power2.out" },
        0.44,
      )
      .to(
        root.querySelectorAll(".promise-gate-dust"),
        { opacity: 0, duration: 0.2, ease: "power1.out" },
        0.66,
      )
      .call(burst, undefined, 0.46)
      .to(
        root.querySelectorAll(".promise-gate-die"),
        { yPercent: -220, scale: 1.3, opacity: 0, filter: "blur(3px)", duration: 0.4, ease: "power2.out" },
        0.7,
      )
      .to(
        root.querySelectorAll(".promise-gate-pool"),
        { scaleY: 1, scaleX: 1, duration: 0.3, ease: "expo.out" },
        0.72,
      )
      .fromTo(
        root.querySelectorAll(".promise-gate-print"),
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.34, ease: "expo.out" },
        0.8,
      )
      .to(
        root.querySelectorAll(".promise-gate-sealed"),
        { opacity: 1, y: 0, duration: 0.3, ease: "expo.out" },
        0.9,
      )
      .to(
        root.querySelectorAll(".sealed-title, .sealed-prompt, .sealed-from, .sealed-day, .promise-gate-sealed"),
        { y: -12, opacity: 0, duration: 0.28, stagger: 0.03, ease: "power1.in" },
        1.22,
      )
      .to(
        root.querySelectorAll(".sealed-aurora, .sealed-corner, .sealed-inner, .promise-gate-halo"),
        { opacity: 0, duration: 0.24, ease: "power1.in" },
        1.36,
      )
      .to(root, { opacity: 0, duration: 0.2, ease: "power1.in" }, 1.48);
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
        Wax, warm and waiting
      </span>
      <span className="sealed-corner sealed-corner--tr micro micro--dim" aria-hidden="true">
        05 / 08
      </span>
      <span className="sealed-corner sealed-corner--bl micro micro--dim" aria-hidden="true">
        11 February
      </span>
      <span className="sealed-corner sealed-corner--br micro micro--dim" aria-hidden="true">
        Pressed by hand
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
          aria-label={`Press the wax seal to open Promise Day for ${data.receiver}`}
        >
          <span className="promise-gate-stage">
            <span className="promise-gate-bloom" aria-hidden="true" />
            <span className="promise-gate-pool" aria-hidden="true">
              <WaxBlob className="promise-gate-wax" />
            </span>
            <span className="promise-gate-print" aria-hidden="true">
              <span>{first}</span>
              <span className="promise-gate-amp">&amp;</span>
              <span>{second}</span>
            </span>
            <span className="promise-gate-squeeze" aria-hidden="true" />
            <span className="promise-gate-dust" aria-hidden="true" />
            <span className="promise-gate-die" aria-hidden="true">
              <BrassDie className="promise-gate-die-svg" />
            </span>
          </span>
        </button>

        <p className="sealed-prompt" aria-live="polite">
          <span className="tap-rule" aria-hidden="true" />
          <span>{opening ? "Pressing the wax" : "Tap to press the seal"}</span>
          <span className="tap-rule tap-rule--right" aria-hidden="true" />
        </p>
        <p className="promise-gate-sealed micro micro--gold" aria-hidden="true">
          The wax holds
        </p>
        <p className="sealed-from micro micro--dim">
          A vow set in wax · from {data.giver}
        </p>
      </div>
    </main>
  );
}
