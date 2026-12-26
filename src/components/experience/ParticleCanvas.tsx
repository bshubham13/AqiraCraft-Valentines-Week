"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import {
  ParticleEngine,
  attachParticleTicker,
} from "@/lib/particle-engine";

interface ParticleCanvasProps {
  engineRef: { current: ParticleEngine | null };
  reduced: boolean;
}

export default function ParticleCanvas({ engineRef, reduced }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let engine: ParticleEngine;
    try {
      engine = new ParticleEngine(canvas, reduced);
    } catch {
      return;
    }
    engineRef.current = engine;
    engine.setHidden(document.hidden);

    const detachTicker = attachParticleTicker(engine, gsap.ticker);

    const onResize = () => engine.resize();
    const onVisibility = () => engine.setHidden(document.hidden);
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          engine.setOffscreen(!entry?.isIntersecting);
        },
        { threshold: 0.01 },
      );
      observer.observe(canvas);
    }

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      detachTicker();
      engine.destroy();
      if (engineRef.current === engine) engineRef.current = null;
    };
    // The engine is created once; reduced motion is forwarded in the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    engineRef.current?.setReduced(reduced);
  }, [engineRef, reduced]);

  return (
    <canvas
      ref={canvasRef}
      className="particle-canvas"
      aria-hidden="true"
      role="presentation"
    />
  );
}
