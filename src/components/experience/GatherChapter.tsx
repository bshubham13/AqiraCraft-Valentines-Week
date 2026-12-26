"use client";

import { useEffect, useRef } from "react";
import BouquetSvg, { SoloRoseSvg } from "@/components/art/RoseArt";
import Petals from "@/components/art/Petals";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { ParticleEngine } from "@/lib/particle-engine";

export type MotionMode = "loading" | "enhanced" | "reduced";

interface GatherChapterProps {
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
}

const GATHER_HEART = { centerY: 0.47, scale: 0.66, alpha: 0.44 };

export default function GatherChapter({ engineRef, motionMode }: GatherChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || motionMode === "loading") return;
    const engine = engineRef.current;

    let ctx: gsap.Context | null = null;
    let modeTrigger: ScrollTrigger | null = null;

    if (motionMode === "enhanced") {
      ctx = gsap.context(() => {
        const petals = gsap.utils.toArray<HTMLElement>(".petal-gather", section);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              engine?.setFormation(self.progress);
            },
            onToggle: (self) => {
              if (self.isActive) {
                engine?.setHeartStyle(GATHER_HEART);
                engine?.setMode("gather");
                engine?.setFormation(self.progress);
              } else {
                engine?.setMode("ambient");
              }
            },
          },
        });

        /* p 0 → 0.5: the approach. p 0.5 → 1: the closeness. */
        tl.fromTo(
          ".bouquet-rig",
          { scale: 0.86, y: 26, rotate: -2 },
          { scale: 1.12, y: 0, rotate: 0, duration: 0.5 },
          0,
        )
          .to(
            ".bouquet-rig",
            { scale: 1.48, y: -18, rotate: 1.5, duration: 0.5 },
            0.5,
          )
          .fromTo(
            ".gather-word",
            { x: "-4vw", y: "7svh", scale: 0.94 },
            { x: "0vw", y: "0svh", scale: 1.03, duration: 0.5 },
            0,
          )
          .to(
            ".gather-word",
            { x: "3vw", y: "-9svh", scale: 1.1, duration: 0.5 },
            0.5,
          )
          .fromTo(
            ".rose-solo",
            { scale: 0.93, y: 6, rotate: -3 },
            { scale: 1.28, y: -10, rotate: 2, duration: 0.5 },
            0,
          )
          .to(
            ".rose-solo",
            { scale: 1.92, y: -46, rotate: 7, duration: 0.5 },
            0.5,
          )
          .fromTo(
            ".gather-cue",
            { opacity: 1, y: 0 },
            { opacity: 0, y: 8, duration: 0.15 },
            0.04,
          )
          .fromTo(
            ".gather-closer",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.18 },
            0.8,
          );

        petals.forEach((petalEl) => {
          const lane = petalEl.parentElement as HTMLElement | null;
          const leftPercent = parseFloat(lane?.style.left ?? "50");
          const pull = parseFloat(petalEl.dataset.pull ?? "0.5");
          const anchor = parseFloat(petalEl.dataset.anchor ?? "0.5");
          const spin = parseFloat(petalEl.dataset.spin ?? "40");
          tl.fromTo(
            petalEl,
            { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
            {
              x: () => (0.5 - leftPercent / 100) * window.innerWidth * pull,
              y: () => (0.46 - anchor) * window.innerHeight * 0.16 * pull,
              scale: 0.34,
              rotate: spin,
              opacity: 0.16,
              duration: 0.86,
              ease: "power1.inOut",
            },
            0.02 + anchor * 0.1,
          );
        });

        const trigger = tl.scrollTrigger;
        if (trigger && (trigger.isActive || trigger.progress > 0)) {
          engine?.setHeartStyle(GATHER_HEART);
          engine?.setMode("gather");
          engine?.setFormation(trigger.progress);
        }
      }, section);
    } else if (motionMode === "reduced") {
      engine?.setHeartStyle(GATHER_HEART);
      engine?.setMode("gather");
      engine?.setFormation(1);
      modeTrigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom 35%",
        onToggle: (self) => {
          if (self.isActive) {
            engine?.setHeartStyle(GATHER_HEART);
            engine?.setMode("gather");
            engine?.setFormation(1);
          } else if (self.progress <= 0) {
            engine?.setMode("ambient");
          }
        },
      });
    }

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          section.classList.toggle("is-live", Boolean(entries[0]?.isIntersecting));
        },
        { threshold: 0.04 },
      );
      observer.observe(section);
    } else {
      section.classList.add("is-live");
    }

    return () => {
      observer?.disconnect();
      modeTrigger?.kill();
      ctx?.revert();
    };
  }, [engineRef, motionMode]);

  return (
    <section
      className="gather-section"
      ref={sectionRef}
      data-stage="gather"
      aria-labelledby="gather-heading"
    >
      <div className="gather-sticky">
        <div className="gather-base" aria-hidden="true" />

        <h1 className="gather-word" id="gather-heading">
          Roses
        </h1>

        <div className="gather-meta gather-meta--left" aria-hidden="true">
          <span className="micro micro--gold">07 February</span>
          <span className="meta-rule" />
          <span className="micro micro--dim">Rose Day</span>
        </div>
        <div className="gather-meta gather-meta--right" aria-hidden="true">
          <span className="micro micro--gold">Chapter 01</span>
          <span className="meta-rule" />
          <span className="micro micro--dim">Gather</span>
        </div>

        <div className="gather-stage">
          <div className="bouquet-glow" aria-hidden="true" />
          <Petals />
          <div className="bouquet-rig-wrap">
            <div className="bouquet-rig">
              <BouquetSvg />
              <div className="rose-solo">
                <SoloRoseSvg />
              </div>
            </div>
          </div>
        </div>

        <p className="gather-cue micro micro--dim" aria-hidden="true">
          <span className="scroll-stem">
            <span />
          </span>
          Scroll to gather
        </p>
        <p className="gather-closer" aria-hidden="true">
          <em>Come closer.</em>
          <span>What is scattered finds its shape.</span>
        </p>

        <p className="sr-only">
          A hand-tied bouquet of burgundy garden roses wrapped in wine-dark paper
          and champagne silk. As you scroll, the bouquet draws closer, one rose
          steps toward you, the petals gather inward and drifting gold dust
          traces the outline of a heart.
        </p>
      </div>
    </section>
  );
}
