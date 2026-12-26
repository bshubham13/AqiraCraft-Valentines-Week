"use client";

import { useEffect, useRef, useState } from "react";
import Envelope from "@/components/art/Envelope";
import { gsap } from "@/lib/gsap";
import { ROSE_DAY, initialOf } from "@/lib/journey";
import type { DayInfo, JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";

interface SealedGateProps {
  data: JourneyData;
  day?: DayInfo;
  engineRef: { current: ParticleEngine | null };
  reduced: boolean;
  onOpen: () => void;
}

export default function SealedGate({
  data,
  day,
  engineRef,
  reduced,
  onOpen,
}: SealedGateProps) {
  const rootRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [opening, setOpening] = useState(false);
  const info = day ?? ROSE_DAY;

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

    const seal = root.querySelector<HTMLElement>(".env-seal");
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
        root.querySelectorAll(".env-seal .seal-art"),
        { scale: 1.22, rotate: 14, opacity: 0, duration: 0.32, ease: "power2.in" },
        0,
      )
      .to(
        root.querySelectorAll(".env-flap"),
        { rotateX: 176, duration: 0.78, ease: "power3.inOut" },
        0.06,
      )
      .to(
        root.querySelectorAll(".env-letter"),
        { y: "-42%", opacity: 1, duration: 0.58, ease: "power2.out" },
        0.3,
      )
      .to(
        root.querySelectorAll(".envelope-button"),
        { y: 10, scale: 1.035, duration: 0.5, ease: "power2.inOut" },
        0.34,
      )
      .to(
        root.querySelectorAll(".sealed-title, .sealed-prompt, .sealed-from, .sealed-day"),
        { y: -12, opacity: 0, duration: 0.34, stagger: 0.025, ease: "power1.in" },
        0.44,
      )
      .to(
        root.querySelectorAll(".sealed-aurora, .sealed-corner, .sealed-inner"),
        { opacity: 0, duration: 0.28, ease: "power1.in" },
        0.6,
      )
      .to(root, { opacity: 0, duration: 0.24, ease: "power1.in" }, 0.74);
  };

  return (
    <main id="top" className="sealed-screen" ref={rootRef} aria-labelledby="sealed-title">
      <div className="sealed-aurora" aria-hidden="true" />
      <div className="sealed-glow" aria-hidden="true" />

      <span className="sealed-corner sealed-corner--tl micro micro--dim" aria-hidden="true">
        Private delivery
      </span>
      <span className="sealed-corner sealed-corner--tr micro micro--dim" aria-hidden="true">
        {info.number} / 08
      </span>
      <span className="sealed-corner sealed-corner--bl micro micro--dim" aria-hidden="true">
        Sealed in wax
      </span>
      <span className="sealed-corner sealed-corner--br micro micro--dim" aria-hidden="true">
        One of one
      </span>

      <div className="sealed-inner">
        <p className="sealed-day micro micro--gold">
          {info.date} · {info.name} Day
        </p>
        <h1 className="sealed-title" id="sealed-title">
          For <em>{data.receiver}</em>
        </h1>

        <button
          type="button"
          className="envelope-button"
          onClick={handleOpen}
          disabled={opening}
          aria-label={`Open the sealed ${info.name} Day letter for ${data.receiver}`}
        >
          <Envelope recipient={data.receiver} sealGlyph={initialOf(data.giver, "A")} />
        </button>

        <p className="sealed-prompt" aria-live="polite">
          <span className="tap-rule" aria-hidden="true" />
          <span>{opening ? "Opening the seal" : "Tap to open"}</span>
          <span className="tap-rule tap-rule--right" aria-hidden="true" />
        </p>
        <p className="sealed-from micro micro--dim">
          A {info.name} Day letter, sealed by hand · from {data.giver}
        </p>
      </div>
    </main>
  );
}
