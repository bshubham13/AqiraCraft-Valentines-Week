"use client";

import { useEffect, useRef } from "react";
import { HeartBonbonSvg } from "@/components/art/ChocolateArt";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { MotionMode } from "./GatherChapter";
import type { ParticleEngine } from "@/lib/particle-engine";

const CRACK_COCOA = { centerY: 0.52, scale: 1, alpha: 0.56 };

interface CrackChapterProps {
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
}

const CRACK_PATHS = [
  "M150 8 L144 48 L157 78 L146 108 L160 140 L149 174 L161 204 L147 238 L155 270 L150 294",
  "M157 78 L122 64 L100 42 L74 46",
  "M144 48 L178 42 L198 24",
  "M146 108 L112 92 L88 104 L62 86 L40 98",
  "M160 140 L196 128 L218 142 L246 126 L262 134",
  "M149 174 L116 190 L92 180 L64 198 L46 194",
  "M161 204 L196 216 L222 204 L250 218",
  "M146 108 L132 132 L110 146",
  "M160 140 L178 160 L170 186",
  "M149 174 L128 208 L100 214",
  "M161 204 L188 244 L180 270",
];

export default function CrackChapter({ engineRef, motionMode }: CrackChapterProps) {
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
                engine?.setCocoaStyle(CRACK_COCOA);
                engine?.setMode("cocoa");
                engine?.setFormation(self.progress);
              } else {
                engine?.setMode("ambient");
              }
            },
          },
        });

        /* p 0 → 0.5: the camera closes in on the sealed chocolate sphere. */
        tl.fromTo(
          ".crack-sphere-wrap",
          {
            scale: 0.8,
            y: 44,
            rotation: -2.4,
            rotationY: -10,
            transformPerspective: 900,
          },
          {
            scale: 1,
            y: 0,
            rotation: 0,
            rotationY: -2,
            duration: 0.46,
            ease: "power1.inOut",
            transformPerspective: 900,
          },
          0,
        ).to(
          ".crack-sphere-wrap",
          {
            scale: 1.07,
            y: -8,
            rotation: 0.6,
            rotationY: 2,
            duration: 0.54,
            ease: "power1.inOut",
          },
          0.46,
        );

        /* Hairline fissures draw themselves across the shell. */
        tl.fromTo(
          ".crack-line",
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 0.16,
            stagger: 0.022,
            ease: "power1.out",
          },
          0.1,
        )
          .fromTo(
            ".crack-lines-glow",
            { opacity: 0 },
            { opacity: 0.9, duration: 0.2, ease: "power2.out" },
            0.16,
          )
          .to(
            ".crack-lines",
            { opacity: 0, duration: 0.1, ease: "power1.in" },
            0.56,
          );

        /* Warm light escapes before the shell gives way. */
        tl.fromTo(
          ".crack-glow",
          { opacity: 0.04, scale: 0.5 },
          { opacity: 0.72, scale: 1, duration: 0.28, ease: "power2.out" },
          0.32,
        )
          .to(
            ".crack-glow",
            { opacity: 0.94, scale: 1.12, duration: 0.28, ease: "power1.inOut" },
            0.72,
          )
          .fromTo(
            ".crack-beam",
            { opacity: 0, scaleY: 0.18 },
            { opacity: 0.86, scaleY: 1, duration: 0.24, ease: "power2.out" },
            0.54,
          )
          .to(
            ".crack-beam",
            { opacity: 0.5, scaleY: 1.16, duration: 0.26, ease: "power1.inOut" },
            0.78,
          );

        /* The two tempered halves part along the seam. */
        tl.fromTo(
          ".crack-shell--left",
          { xPercent: 0, yPercent: 0, rotation: 0 },
          {
            xPercent: -38,
            yPercent: -3,
            rotation: -13,
            duration: 0.3,
            ease: "power2.inOut",
          },
          0.54,
        )
          .fromTo(
            ".crack-shell--right",
            { xPercent: 0, yPercent: 0, rotation: 0 },
            {
              xPercent: 38,
              yPercent: 3,
              rotation: 13,
              duration: 0.3,
              ease: "power2.inOut",
            },
            0.54,
          )
          .fromTo(
            ".crack-core",
            { opacity: 0, scale: 0.45 },
            { opacity: 1, scale: 0.94, duration: 0.24, ease: "power2.out" },
            0.52,
          )
          .to(
            ".crack-core",
            { scale: 1.06, duration: 0.22, ease: "power1.inOut" },
            0.82,
          );

        /* The heart bonbon rises out of the light, last. */
        tl.fromTo(
          ".crack-truffle",
          { opacity: 0, y: 36, scale: 0.48, rotation: -6 },
          {
            opacity: 1,
            y: -6,
            scale: 1,
            rotation: 0,
            duration: 0.24,
            ease: "power2.out",
          },
          0.62,
        ).to(
          ".crack-truffle",
          { y: -14, scale: 1.03, duration: 0.16, ease: "power1.inOut" },
          0.84,
        );

        tl.fromTo(
          ".crack-ring",
          { opacity: 0, scale: 0.45 },
          { opacity: 0.42, scale: 1.1, duration: 0.2, ease: "power2.out" },
          0.62,
        ).to(
          ".crack-ring",
          { opacity: 0, scale: 1.75, duration: 0.22, ease: "power1.out" },
          0.82,
        );

        /* The word drifts behind the sphere; the closer arrives with the light. */
        tl.fromTo(
          ".crack-word",
          { x: "-3vw", y: "6svh", scale: 0.95, opacity: 0.2 },
          {
            x: "-1vw",
            y: "0svh",
            scale: 1.02,
            opacity: 0.7,
            duration: 0.5,
            ease: "power1.inOut",
          },
          0,
        )
          .to(
            ".crack-word",
            {
              x: "2vw",
              y: "-4svh",
              scale: 1.08,
              opacity: 0.86,
              duration: 0.5,
              ease: "power1.inOut",
            },
            0.5,
          )
          .fromTo(
            ".crack-preface",
            { opacity: 1, y: 0 },
            { opacity: 0, y: -10, duration: 0.1, ease: "power1.in" },
            0.08,
          )
          .fromTo(
            ".crack-cue",
            { opacity: 1, y: 0 },
            { opacity: 0, y: 8, duration: 0.12, ease: "power1.in" },
            0.12,
          )
          .fromTo(
            ".crack-closer",
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.18, ease: "expo.out" },
            0.76,
          )
          .fromTo(
            ".crack-foot",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.1, ease: "expo.out" },
            0.86,
          );

        const trigger = tl.scrollTrigger;
        if (trigger && (trigger.isActive || trigger.progress > 0)) {
          engine?.setCocoaStyle(CRACK_COCOA);
          engine?.setMode("cocoa");
          engine?.setFormation(trigger.progress);
        }
      }, section);
    } else if (motionMode === "reduced") {
      engine?.setCocoaStyle(CRACK_COCOA);
      engine?.setMode("cocoa");
      engine?.setFormation(1);
      modeTrigger = ScrollTrigger.create({
        trigger: section,
        start: "top 60%",
        end: "bottom 40%",
        onToggle: (self) => {
          if (self.isActive) {
            engine?.setCocoaStyle(CRACK_COCOA);
            engine?.setMode("cocoa");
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
      className="crack-section"
      ref={sectionRef}
      data-stage="crack"
      aria-labelledby="crack-heading"
    >
      <div className="crack-sticky">
        <div className="crack-window" aria-hidden="true">
          <span className="crack-window-arch" />
          <span className="crack-window-light" />
          <span className="crack-window-sill" />
        </div>
        <div className="crack-haze crack-haze--one" aria-hidden="true" />
        <div className="crack-haze crack-haze--two" aria-hidden="true" />

        <div className="crack-meta crack-meta--left" aria-hidden="true">
          <span className="micro micro--gold">09 February</span>
          <span className="meta-rule" />
          <span className="micro micro--dim">Chocolate Day</span>
        </div>
        <div className="crack-meta crack-meta--right" aria-hidden="true">
          <span className="micro micro--gold">Chapter 03</span>
          <span className="meta-rule" />
          <span className="micro micro--dim">Break</span>
        </div>

        <p className="crack-preface" aria-hidden="true">
          Made by hand—
        </p>
        <h2 className="crack-word" id="crack-heading">
          Slowly
        </h2>

        <div className="crack-stage">
          <div className="crack-plinth" aria-hidden="true">
            <span />
          </div>

          <div className="crack-sphere-anchor">
            <span className="crack-ring" aria-hidden="true" />

            <div className="crack-sphere-wrap">
              <div className="crack-glow" aria-hidden="true" />
              <div className="crack-beam" aria-hidden="true" />
              <div className="crack-core" aria-hidden="true" />
              <div className="crack-truffle">
                <HeartBonbonSvg />
              </div>

              <div className="crack-shell crack-shell--left">
                <span className="crack-shell-face" />
                <span className="crack-shell-edge" />
              </div>
              <div className="crack-shell crack-shell--right">
                <span className="crack-shell-face" />
                <span className="crack-shell-edge" />
              </div>

              <svg
                className="crack-lines"
                viewBox="0 0 300 300"
                focusable="false"
                aria-hidden="true"
              >
                <g className="crack-lines-glow">
                  {CRACK_PATHS.map((d, index) => (
                    <path
                      key={index}
                      className="crack-line"
                      d={d}
                      pathLength={1}
                    />
                  ))}
                </g>
                <g className="crack-lines-ink">
                  {CRACK_PATHS.map((d, index) => (
                    <path
                      key={index}
                      className="crack-line"
                      d={d}
                      pathLength={1}
                    />
                  ))}
                </g>
              </svg>
            </div>
          </div>
        </div>

        <p className="crack-cue micro micro--dim" aria-hidden="true">
          <span className="crack-cue-rule" />
          Scroll to break
        </p>
        <p className="crack-closer" aria-hidden="true">
          Some things are sweeter
          <br />
          <em>when they&rsquo;re made slowly.</em>
        </p>
        <p className="crack-foot micro micro--dim" aria-hidden="true">
          Pressed, tempered, and kept warm for you.
        </p>

        <p className="sr-only">
          A dark chocolate sphere rests on a brass plinth in a candlelit
          chocolatier&rsquo;s window. As the page is scrolled, hairline cracks
          glow from within, warm light spills out, the two chocolate halves part
          along the seam, and a heart-shaped bonbon with gold drizzle rises from
          the centre while cocoa dust spirals around it. The words read: Slowly.
          Some things are sweeter when they are made slowly.
        </p>
      </div>
    </section>
  );
}
