"use client";

import { useEffect, useRef } from "react";
import RingBoxArt from "@/components/art/RingBoxArt";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { initialOf } from "@/lib/journey";
import type { JourneyData } from "@/lib/journey";
import type { ParticleEngine } from "@/lib/particle-engine";
import type { MotionMode } from "./GatherChapter";

const ASK_HALO = { centerY: 0.545, scale: 1.28, alpha: 0.56 };

interface AskChapterProps {
  data: JourneyData;
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
}

export default function AskChapter({ data, engineRef, motionMode }: AskChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || motionMode === "loading") return;
    const engine = engineRef.current;

    let ctx: gsap.Context | null = null;
    let modeTrigger: ScrollTrigger | null = null;

    if (motionMode === "enhanced") {
      ctx = gsap.context(() => {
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
                engine?.setMode("halo");
                engine?.setRingStyle(ASK_HALO, "halo");
                engine?.setFormation(self.progress);
              } else {
                engine?.setMode("ambient");
              }
            },
          },
        });

        /* The camera moves in, then the box comes up to meet it. */
        tl.fromTo(
          ".ask-rig",
          {
            scale: 0.8,
            y: 52,
            rotation: -1.6,
            rotationY: -13,
            transformPerspective: 900,
          },
          {
            scale: 1.02,
            y: 8,
            rotation: 0,
            rotationY: -3,
            duration: 0.5,
            ease: "power1.inOut",
            transformPerspective: 900,
          },
          0,
        ).to(
          ".ask-rig",
          {
            scale: 1.12,
            y: -18,
            rotation: 0.8,
            rotationY: 4,
            duration: 0.5,
            ease: "power1.inOut",
            transformPerspective: 900,
          },
          0.5,
        );

        /* The lid opens after the light has already begun to escape. */
        tl.fromTo(
          ".ringbox-lid",
          { rotateX: 0 },
          { rotateX: -114, duration: 0.46, ease: "power2.inOut" },
          0.24,
        )
          .fromTo(
            ".ringbox-beam",
            { opacity: 0, scaleY: 0.16 },
            { opacity: 0.88, scaleY: 1, duration: 0.3, ease: "power2.out" },
            0.32,
          )
          .to(
            ".ringbox-beam",
            { opacity: 0.55, scaleY: 1.12, duration: 0.3, ease: "power1.inOut" },
            0.7,
          )
          .fromTo(
            ".ringbox-flare",
            { opacity: 0, scale: 0.7 },
            { opacity: 0.82, scale: 1.25, duration: 0.36, ease: "power2.out" },
            0.38,
          )
          .to(
            ".ringbox-flare",
            { opacity: 0.42, scale: 1.05, duration: 0.28, ease: "power1.inOut" },
            0.74,
          )
          .fromTo(
            ".ringbox-well-glow",
            { opacity: 0.2 },
            { opacity: 1, duration: 0.34, ease: "power2.out" },
            0.34,
          );

        /* The ring is the last thing to arrive, after the spill of light. */
        tl.fromTo(
          ".ringbox-ring",
          { opacity: 0, y: 32, scale: 0.82, rotate: -4 },
          {
            opacity: 1,
            y: -12,
            scale: 1,
            rotate: 1.5,
            duration: 0.34,
            ease: "power2.out",
          },
          0.52,
        ).to(
          ".ringbox-ring",
          { y: -22, rotate: 0, duration: 0.22, ease: "power1.inOut" },
          0.86,
        );

        /* The room opens around the box while the question assembles. */
        tl.fromTo(
          ".ask-arch",
          { opacity: 0.12, scale: 0.82, y: 18 },
          { opacity: 0.76, scale: 1.05, y: 0, duration: 0.62, ease: "power1.inOut" },
          0.12,
        )
          .fromTo(
            ".ask-curtain--left",
            { x: "0%", opacity: 0.92 },
            { x: "-46%", opacity: 0.45, duration: 0.62, ease: "power1.inOut" },
            0.16,
          )
          .fromTo(
            ".ask-curtain--right",
            { x: "0%", opacity: 0.92 },
            { x: "46%", opacity: 0.45, duration: 0.62, ease: "power1.inOut" },
            0.16,
          )
          .fromTo(
            ".ask-plinth",
            { opacity: 0.35, scale: 0.9, y: 14 },
            { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "power1.out" },
            0.3,
          )
          .fromTo(
            ".ask-preface",
            { opacity: 1, y: 0 },
            { opacity: 0, y: -10, duration: 0.12, ease: "power1.in" },
            0.12,
          )
          .fromTo(
            ".ask-cue",
            { opacity: 1, y: 0 },
            { opacity: 0, y: 8, duration: 0.12, ease: "power1.in" },
            0.16,
          );

        tl.to(
          ".ask-word",
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.26,
            stagger: 0.13,
            ease: "expo.out",
          },
          0.26,
        )
          .fromTo(
            ".ask-subline",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.16, ease: "expo.out" },
            0.84,
          )
          .fromTo(
            ".ask-foot",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.14, ease: "expo.out" },
            0.88,
          );

        const trigger = tl.scrollTrigger;
        if (trigger && (trigger.isActive || trigger.progress > 0)) {
          engine?.setMode("halo");
          engine?.setRingStyle(ASK_HALO, "halo");
          engine?.setFormation(trigger.progress);
        }
      }, section);
    } else if (motionMode === "reduced") {
      engine?.setMode("halo");
      engine?.setRingStyle(ASK_HALO, "halo");
      engine?.setFormation(1);
      modeTrigger = ScrollTrigger.create({
        trigger: section,
        start: "top 60%",
        end: "bottom 40%",
        onToggle: (self) => {
          if (self.isActive) {
            engine?.setMode("halo");
            engine?.setRingStyle(ASK_HALO, "halo");
            engine?.setFormation(1);
          } else if (self.progress <= 0) {
            engine?.setMode("ambient");
          }
        },
      });
    }

    return () => {
      modeTrigger?.kill();
      ctx?.revert();
    };
  }, [engineRef, motionMode]);

  return (
    <section
      className="ask-section"
      ref={sectionRef}
      data-stage="ask"
      aria-labelledby="ask-heading"
    >
      <div className="ask-sticky">
        <div className="ask-haze ask-haze--one" aria-hidden="true" />
        <div className="ask-haze ask-haze--two" aria-hidden="true" />
        <div className="ask-arch" aria-hidden="true">
          <span className="ask-arch-line" />
        </div>
        <div className="ask-curtain ask-curtain--left" aria-hidden="true" />
        <div className="ask-curtain ask-curtain--right" aria-hidden="true" />

        <div className="ask-meta ask-meta--left" aria-hidden="true">
          <span className="micro micro--gold">08 February</span>
          <span className="meta-rule" />
          <span className="micro micro--dim">Propose Day</span>
        </div>
        <div className="ask-meta ask-meta--right" aria-hidden="true">
          <span className="micro micro--gold">Chapter 02</span>
          <span className="meta-rule" />
          <span className="micro micro--dim">Ask</span>
        </div>

        <p className="ask-preface" aria-hidden="true">
          Before I ask—
        </p>

        <h2 className="ask-question" id="ask-heading">
          <span className="ask-line">
            <span className="ask-word">Will</span>{" "}
            <span className="ask-word">you</span>
          </span>
          <span className="ask-line">
            <span className="ask-word">be</span>{" "}
            <span className="ask-word ask-word--gold">mine?</span>
          </span>
        </h2>
        <p className="ask-subline" aria-hidden="true">
          Not just today. <em>Every ordinary after.</em>
        </p>

        <div className="ask-rig-wrap">
          <div className="ask-rig">
            <RingBoxArt mark={initialOf(data.giver)} />
          </div>
        </div>
        <div className="ask-plinth" aria-hidden="true">
          <span />
        </div>

        <p className="ask-cue micro micro--dim" aria-hidden="true">
          <span className="ask-cue-rule" />
          Scroll to open
        </p>
        <p className="ask-foot micro micro--dim" aria-hidden="true">
          There is no wrong way to answer.
        </p>

        <p className="sr-only">
          A velvet ring box rests on a dark plinth beneath a pale arch of light.
          As the page is scrolled, the room draws closer, the lid lifts, warm
          light spills out first, and a solitaire ring rises into view. The
          question appears word by word: Will you be mine? Not just today, but
          every ordinary after. There is no wrong way to answer.
        </p>
      </div>
    </section>
  );
}
