"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { initialOf } from "@/lib/journey";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";

interface TeddyGateProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  reduced: boolean;
  onOpen: () => void;
}

export default function TeddyGate({
  data,
  engineRef,
  reduced,
  onOpen,
}: TeddyGateProps) {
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

    const parcel = root.querySelector<HTMLElement>(".teddy-parcel");
    if (parcel) {
      const rect = parcel.getBoundingClientRect();
      engineRef.current?.burstAt(
        rect.left + rect.width / 2,
        rect.top + rect.height * 0.44,
        "ambient",
      );
    }

    timelineRef.current = gsap
      .timeline({
        defaults: { ease: "power2.out" },
        onComplete: onOpen,
      })
      .to(
        root.querySelectorAll(".teddy-parcel-bow"),
        { scale: 1.18, rotate: 12, opacity: 0, duration: 0.4, ease: "power2.in" },
        0,
      )
      .to(
        root.querySelectorAll(".teddy-parcel-ribbon--v"),
        { yPercent: -140, opacity: 0, duration: 0.5, ease: "power2.in" },
        0.06,
      )
      .to(
        root.querySelectorAll(".teddy-parcel-ribbon--h"),
        { xPercent: 150, opacity: 0, duration: 0.54, ease: "power2.in" },
        0.1,
      )
      .to(
        root.querySelectorAll(".teddy-parcel-light"),
        { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" },
        0.22,
      )
      .to(
        root.querySelectorAll(".teddy-parcel"),
        { scale: 1.06, y: -6, duration: 0.6, ease: "power2.out" },
        0.24,
      )
      .to(
        root.querySelectorAll(".sealed-title, .sealed-prompt, .sealed-from, .sealed-day"),
        { y: -12, opacity: 0, duration: 0.3, stagger: 0.025, ease: "power1.in" },
        0.5,
      )
      .to(
        root.querySelectorAll(".sealed-aurora, .sealed-corner, .sealed-inner, .teddy-gate-halo"),
        { opacity: 0, duration: 0.24, ease: "power1.in" },
        0.72,
      )
      .to(root, { opacity: 0, duration: 0.2, ease: "power1.in" }, 0.86);
  };

  return (
    <main
      id="top"
      className="sealed-screen teddy-gate"
      ref={rootRef}
      aria-labelledby="teddy-gate-title"
    >
      <div className="sealed-aurora" aria-hidden="true" />
      <div className="sealed-glow" aria-hidden="true" />
      <div className="teddy-gate-halo" aria-hidden="true" />

      <span className="sealed-corner sealed-corner--tl micro micro--dim" aria-hidden="true">
        Private delivery
      </span>
      <span className="sealed-corner sealed-corner--tr micro micro--dim" aria-hidden="true">
        04 / 08
      </span>
      <span className="sealed-corner sealed-corner--bl micro micro--dim" aria-hidden="true">
        10 February
      </span>
      <span className="sealed-corner sealed-corner--br micro micro--dim" aria-hidden="true">
        Tied by hand
      </span>

      <div className="sealed-inner teddy-gate-inner">
        <p className="sealed-day micro micro--gold">10 February · Teddy Day</p>
        <h1 className="sealed-title" id="teddy-gate-title">
          For <em>{data.receiver}</em>
        </h1>

        <button
          type="button"
          className="teddy-parcel-button"
          onClick={handleOpen}
          disabled={opening}
          aria-label={`Untie the ribbon to open Teddy Day for ${data.receiver}`}
        >
          <span className="teddy-parcel-stage">
            <span className="teddy-parcel-light" aria-hidden="true" />
            <span className="teddy-parcel">
              <span className="teddy-parcel-body" aria-hidden="true" />
              <span className="teddy-parcel-sheen" aria-hidden="true" />
              <span className="teddy-parcel-ribbon teddy-parcel-ribbon--v" aria-hidden="true" />
              <span className="teddy-parcel-ribbon teddy-parcel-ribbon--h" aria-hidden="true" />
              <span className="teddy-parcel-tag" aria-hidden="true">{glyph}</span>
              <span className="teddy-parcel-bow" aria-hidden="true">
                <svg viewBox="0 0 120 90" focusable="false">
                  <path d="M60 48 C40 20 12 16 8 34 C4 54 34 64 60 52 Z" fill="url(#teddyBowRibbon)" />
                  <path d="M60 48 C80 20 108 16 112 34 C116 54 86 64 60 52 Z" fill="url(#teddyBowRibbon)" />
                  <path d="M56 52 C44 68 30 80 18 86 L30 88 C44 78 54 66 60 56 Z" fill="url(#teddyBowTail)" />
                  <path d="M64 52 C76 68 90 80 102 86 L90 88 C76 78 66 66 60 56 Z" fill="url(#teddyBowTail)" />
                  <ellipse cx="60" cy="50" rx="11" ry="9" fill="url(#teddyBowKnot)" />
                  <defs>
                    <linearGradient id="teddyBowRibbon" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#b1445c" />
                      <stop offset="1" stopColor="#5a1424" />
                    </linearGradient>
                    <linearGradient id="teddyBowTail" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#8f2f46" />
                      <stop offset="1" stopColor="#45101d" />
                    </linearGradient>
                    <radialGradient id="teddyBowKnot" cx="40%" cy="30%" r="80%">
                      <stop offset="0" stopColor="#f0d4a2" />
                      <stop offset="0.5" stopColor="#c9a86a" />
                      <stop offset="1" stopColor="#7c5f31" />
                    </radialGradient>
                  </defs>
                </svg>
              </span>
            </span>
          </span>
        </button>

        <p className="sealed-prompt" aria-live="polite">
          <span className="tap-rule" aria-hidden="true" />
          <span>{opening ? "Loosening the ribbon" : "Tap to untie the ribbon"}</span>
          <span className="tap-rule tap-rule--right" aria-hidden="true" />
        </p>
        <p className="sealed-from micro micro--dim">
          A companion, wrapped warm · from {data.giver}
        </p>
      </div>
    </main>
  );
}
