"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import Chrome from "./Chrome";
import ChocolateGate from "./ChocolateGate";
import ChocolateJourney from "./ChocolateJourney";
import Composer from "./Composer";
import HugGate from "./HugGate";
import HugJourney from "./HugJourney";
import KissGate from "./KissGate";
import KissJourney from "./KissJourney";
import ValentineGate from "./ValentineGate";
import ValentineJourney from "./ValentineJourney";
import ParticleCanvas from "./ParticleCanvas";
import ProposeGate from "./ProposeGate";
import ProposeJourney from "./ProposeJourney";
import PromiseGate from "./PromiseGate";
import PromiseJourney from "./PromiseJourney";
import RoseJourney from "./RoseJourney";
import SealedGate from "./SealedGate";
import TeddyGate from "./TeddyGate";
import TeddyJourney from "./TeddyJourney";
import { FutureDay, SealedDayOverlay } from "./SealedFuture";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { SAMPLE_JOURNEY, dayInfo } from "@/lib/journey";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";

type Phase = "gate" | "journey" | "future";
type MotionMode = "loading" | "enhanced" | "reduced";

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <p className="footer-brand">AQUIRACRAFT</p>
        <p className="footer-line">
          Private gifts, <em>made by hand.</em>
        </p>
      </div>
      <div className="footer-meta">
        <a href="mailto:aquiracraft@gmail.com">aquiracraft@gmail.com</a>
        <span aria-hidden="true">·</span>
        <span>Valentine Week, 07—14 February</span>
        <span aria-hidden="true">·</span>
        <span>© 2026 AquiraCraft</span>
      </div>
    </footer>
  );
}

export default function ValentineExperience() {
  const [data, setData] = useState<JourneyData>(SAMPLE_JOURNEY);
  const [phase, setPhase] = useState<Phase>("gate");
  const [currentDay, setCurrentDay] = useState(1);
  const [overlayDay, setOverlayDay] = useState<number | null>(null);
  const [pendingScroll, setPendingScroll] = useState<string | null>(null);
  const [motionMode, setMotionMode] = useState<MotionMode>("loading");

  const engineRef = useRef<ParticleEngine | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const activeDay = overlayDay ?? currentDay;
  const overlayInfo = overlayDay ? dayInfo(overlayDay) : null;
  const gateInfo = dayInfo(currentDay);

  /* Reduced-motion preference is resolved before any motion is wired. */
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setMotionMode(query.matches ? "reduced" : "enhanced");
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  /* Lenis + GSAP share one ticker. Lenis handles wheel only; touch stays native. */
  useEffect(() => {
    if (motionMode !== "enhanced") return;
    const lenis = new Lenis({
      smoothWheel: true,
      syncTouch: false,
      lerp: 0.085,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      if (lenisRef.current === lenis) lenisRef.current = null;
    };
  }, [motionMode]);

  /* Phase and overlay decide whether the page can scroll. */
  useEffect(() => {
    const lenis = lenisRef.current;
    const html = document.documentElement;
    const overlayOpen = overlayDay !== null;
    html.classList.toggle("is-locked", overlayOpen);

    if (phase === "journey" && !overlayOpen) {
      lenis?.start();
      const raf = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
      return () => cancelAnimationFrame(raf);
    }

    lenis?.stop();
    if (phase !== "journey") {
      lenis?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
      engineRef.current?.setMode("ambient");
    }
    return undefined;
  }, [phase, overlayDay, motionMode]);

  /* Gold reading progress across the whole journey. */
  useEffect(() => {
    if (motionMode === "loading") return;
    if (motionMode === "reduced" || phase !== "journey") {
      gsap.set(".progress-bar", { scaleX: 0 });
      return;
    }
    const tween = gsap.to(".progress-bar", {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: ".experience",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
        invalidateOnRefresh: true,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.set(".progress-bar", { scaleX: 0 });
    };
  }, [phase, motionMode]);

  /* Scroll requests that have to wait for the journey to mount. */
  useEffect(() => {
    if (!pendingScroll || phase !== "journey") return;
    const target = pendingScroll;
    const raf = requestAnimationFrame(() => {
      setPendingScroll(null);
      const lenis = lenisRef.current;
      lenis?.resize();
      if (target === "top") {
        if (lenis) lenis.scrollTo(0, { duration: 1.1 });
        else window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }
      const el = document.getElementById(target);
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { duration: 1.25 });
      else el.scrollIntoView({ behavior: "auto", block: "start" });
    });
    return () => cancelAnimationFrame(raf);
  }, [pendingScroll, phase]);

  useEffect(() => {
    const onTop = () => {
      setOverlayDay(null);
      if (phase !== "journey") return;
      if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.15 });
      else window.scrollTo({ top: 0, behavior: "auto" });
    };
    window.addEventListener("aquira:top", onTop);
    return () => window.removeEventListener("aquira:top", onTop);
  }, [phase]);

  useEffect(() => {
    let cancelled = false;
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }
    return () => {
      cancelled = true;
    };
  }, []);

  const closeOverlay = useCallback(() => setOverlayDay(null), []);

  const handleSelectDay = useCallback(
    (day: number) => {
      const info = dayInfo(day);
      if (!info.built) {
        setOverlayDay(day);
        return;
      }
      setOverlayDay(null);

      if (phase === "journey") {
        if (day === currentDay) {
          if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.1 });
          else window.scrollTo({ top: 0, behavior: "auto" });
          return;
        }
        setCurrentDay(day);
        setPendingScroll(null);
        setPhase("gate");
        engineRef.current?.setMode("ambient");
        return;
      }

      setCurrentDay(day);
      setPendingScroll(null);
      if (phase === "future") setPhase("gate");
      window.scrollTo(0, 0);
    },
    [currentDay, phase],
  );

  const handleGateOpen = useCallback(() => {
    setOverlayDay(null);
    setPendingScroll(null);
    if (!dayInfo(currentDay).built) {
      setPhase("future");
    } else {
      setPhase("journey");
    }
  }, [currentDay]);

  const handleCompose = useCallback(() => {
    setOverlayDay(null);
    setPendingScroll("compose");
    if (phase !== "journey") setPhase("journey");
  }, [phase]);

  const handleReplay = useCallback(() => {
    setOverlayDay(null);
    setPendingScroll(null);
    setPhase("gate");
  }, []);

  const handleReplayWeek = useCallback(() => {
    setOverlayDay(null);
    setPendingScroll(null);
    setCurrentDay(1);
    setPhase("gate");
  }, []);

  const handlePreview = useCallback((next: JourneyData) => {
    setData(next);
    setOverlayDay(null);
    setPendingScroll(null);
    setCurrentDay(next.scope === "single" ? next.day : 1);
    setPhase("gate");
  }, []);

  const handleResetSample = useCallback(() => {
    setData(SAMPLE_JOURNEY);
  }, []);

  const handleSeeRoseSample = useCallback(() => {
    setData(SAMPLE_JOURNEY);
    setCurrentDay(1);
    setOverlayDay(null);
    setPendingScroll(null);
    setPhase("gate");
  }, []);

  const futureDay = dayInfo(currentDay);

  return (
    <div
      className="experience"
      data-motion={motionMode}
      data-phase={phase}
      data-overlay={overlayDay ? "true" : "false"}
    >
      <a
        className="skip-link"
        href={phase === "journey" ? "#main-content" : "#top"}
      >
        Skip to content
      </a>

      <div className="atmosphere" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <ParticleCanvas engineRef={engineRef} reduced={motionMode === "reduced"} />
      <Chrome
        activeDay={activeDay}
        overlayOpen={overlayDay !== null}
        onSelectDay={handleSelectDay}
        onCompose={handleCompose}
      />

      {phase === "gate" ? (
        currentDay === 2 ? (
          <ProposeGate
            key={`propose-gate-${data.giver}-${data.receiver}-${data.scope}-${data.day}`}
            data={data}
            engineRef={engineRef}
            reduced={motionMode === "reduced"}
            onOpen={handleGateOpen}
          />
        ) : currentDay === 3 ? (
          <ChocolateGate
            key={`chocolate-gate-${data.giver}-${data.receiver}-${data.scope}-${data.day}`}
            data={data}
            engineRef={engineRef}
            reduced={motionMode === "reduced"}
            onOpen={handleGateOpen}
          />
        ) : currentDay === 4 ? (
          <TeddyGate
            key={`teddy-gate-${data.giver}-${data.receiver}-${data.scope}-${data.day}`}
            data={data}
            engineRef={engineRef}
            reduced={motionMode === "reduced"}
            onOpen={handleGateOpen}
          />
        ) : currentDay === 5 ? (
          <PromiseGate
            key={`promise-gate-${data.giver}-${data.receiver}-${data.scope}-${data.day}`}
            data={data}
            engineRef={engineRef}
            reduced={motionMode === "reduced"}
            onOpen={handleGateOpen}
          />
        ) : currentDay === 6 ? (
          <HugGate
            key={`hug-gate-${data.giver}-${data.receiver}-${data.scope}-${data.day}`}
            data={data}
            engineRef={engineRef}
            reduced={motionMode === "reduced"}
            onOpen={handleGateOpen}
          />
        ) : currentDay === 7 ? (
          <KissGate
            key={`kiss-gate-${data.giver}-${data.receiver}-${data.scope}-${data.day}`}
            data={data}
            engineRef={engineRef}
            reduced={motionMode === "reduced"}
            onOpen={handleGateOpen}
          />
        ) : currentDay === 8 ? (
          <ValentineGate
            key={`valentine-gate-${data.giver}-${data.receiver}-${data.scope}-${data.day}`}
            data={data}
            engineRef={engineRef}
            reduced={motionMode === "reduced"}
            onOpen={handleGateOpen}
          />
        ) : (
          <SealedGate
            key={`gate-${data.giver}-${data.receiver}-${data.scope}-${data.day}-${currentDay}`}
            data={data}
            day={gateInfo}
            engineRef={engineRef}
            reduced={motionMode === "reduced"}
            onOpen={handleGateOpen}
          />
        )
      ) : null}

      {phase === "future" ? (
        <FutureDay
          day={futureDay}
          giver={data.giver}
          receiver={data.receiver}
          onSeeRoseSample={handleSeeRoseSample}
          onEdit={handleCompose}
        />
      ) : null}

      {phase === "journey" ? (
        <main id="main-content" className="journey-shell">
          {currentDay === 1 ? (
            <RoseJourney
              data={data}
              engineRef={engineRef}
              motionMode={motionMode}
              onReplay={handleReplay}
              onCompose={handleCompose}
            />
          ) : null}
          {currentDay === 2 ? (
            <ProposeJourney
              data={data}
              engineRef={engineRef}
              motionMode={motionMode}
              onReplay={handleReplay}
              onCompose={handleCompose}
            />
          ) : null}
          {currentDay === 3 ? (
            <ChocolateJourney
              data={data}
              engineRef={engineRef}
              motionMode={motionMode}
              onReplay={handleReplay}
              onCompose={handleCompose}
            />
          ) : null}
          {currentDay === 4 ? (
            <TeddyJourney
              data={data}
              engineRef={engineRef}
              motionMode={motionMode}
              onReplay={handleReplay}
              onCompose={handleCompose}
            />
          ) : null}
          {currentDay === 5 ? (
            <PromiseJourney
              data={data}
              engineRef={engineRef}
              motionMode={motionMode}
              onReplay={handleReplay}
              onCompose={handleCompose}
            />
          ) : null}
          {currentDay === 6 ? (
            <HugJourney
              data={data}
              engineRef={engineRef}
              motionMode={motionMode}
              onReplay={handleReplay}
              onCompose={handleCompose}
            />
          ) : null}
          {currentDay === 7 ? (
            <KissJourney
              data={data}
              engineRef={engineRef}
              motionMode={motionMode}
              onReplay={handleReplay}
              onCompose={handleCompose}
            />
          ) : null}
          {currentDay === 8 ? (
            <ValentineJourney
              data={data}
              engineRef={engineRef}
              motionMode={motionMode}
              onReplayWeek={handleReplayWeek}
              onCompose={handleCompose}
            />
          ) : null}
          <Composer data={data} onSubmit={handlePreview} onResetSample={handleResetSample} />
          <SiteFooter />
        </main>
      ) : null}

      {overlayInfo ? (
        <SealedDayOverlay
          key={overlayInfo.day}
          day={overlayInfo}
          receiver={data.receiver}
          onClose={closeOverlay}
        />
      ) : null}

      <div className="grain" aria-hidden="true" />
    </div>
  );
}
