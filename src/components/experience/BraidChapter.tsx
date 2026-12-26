"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { KnotMark } from "@/components/art/PromiseArt";
import { gsap } from "@/lib/gsap";
import type { MotionMode } from "./GatherChapter";
import type { ParticleEngine } from "@/lib/particle-engine";

const VIEW_W = 320;
const VIEW_H = 560;
const CX = VIEW_W / 2;
const TOP = 46;
const BOTTOM = 502;
const TURNS = 3;
const SAMPLES = 132;

/* One strand of the braid: a sine that weaves down the stage while its swing
   narrows to nothing, so the two strands resolve into a single point. */
function strandPath(phase: number): string {
  const steps: string[] = [];
  for (let i = 0; i <= SAMPLES; i += 1) {
    const t = i / SAMPLES;
    const y = TOP + t * (BOTTOM - TOP);
    const amp = 74 * Math.pow(1 - t, 0.72) + 1.4;
    const x = CX + Math.sin(phase + t * TURNS * Math.PI * 2) * amp;
    steps.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return steps.join(" ");
}

const THREAD_A = strandPath(0);
const THREAD_B = strandPath(Math.PI);

const SEALS = [
  { y: TOP + (1 / 6) * (BOTTOM - TOP), numeral: "I", label: "a quiet yes" },
  { y: TOP + (3 / 6) * (BOTTOM - TOP), numeral: "II", label: "the ordinary hours" },
  { y: TOP + (5 / 6) * (BOTTOM - TOP), numeral: "III", label: "as long as it takes" },
];

interface BraidChapterProps {
  engineRef: { current: ParticleEngine | null };
  motionMode: MotionMode;
}

export default function BraidChapter({ engineRef, motionMode }: BraidChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const knotRef = useRef<HTMLButtonElement>(null);
  const [tied, setTied] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || motionMode === "loading") return;
    const engine = engineRef.current;

    if (motionMode !== "enhanced") {
      engine?.setMode("ambient");
      return;
    }

    let ctx: gsap.Context | null = null;
    ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          invalidateOnRefresh: true,
          onToggle: (self) => {
            if (self.isActive) engine?.setMode("ambient");
          },
        },
      });

      tl.fromTo(
        ".braid-light",
        { opacity: 0.06, scale: 0.72 },
        { opacity: 0.94, scale: 1, duration: 0.5, ease: "power1.inOut" },
        0,
      )
        .fromTo(
          ".braid-rim",
          { opacity: 0 },
          { opacity: 0.5, duration: 0.5, ease: "power1.inOut" },
          0,
        )
        .fromTo(
          ".braid-word",
          { opacity: 0.04, y: "5svh", scale: 0.96 },
          { opacity: 0.24, y: "0svh", scale: 1.03, duration: 0.55, ease: "none" },
          0,
        )
        .to(".braid-cue", { opacity: 0, y: 8, duration: 0.08, ease: "power1.in" }, 0.02)
        .to(".braid-preface", { opacity: 0, y: -10, duration: 0.1, ease: "power1.in" }, 0.06)
        .fromTo(
          ".braid-thread--a",
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.7, ease: "none" },
          0,
        )
        .fromTo(
          ".braid-thread--b",
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.7, ease: "none" },
          0.03,
        );

      /* Each crossing lights as the weave reaches it. */
      SEALS.forEach((seal, index) => {
        const at = 0.11 + (seal.y - TOP) / (BOTTOM - TOP) * 0.68;
        tl.fromTo(
          `.braid-seal--${index + 1}`,
          { opacity: 0, scale: 0.4 },
          { opacity: 1, scale: 1, duration: 0.1, ease: "expo.out" },
          at,
        );
      });

      tl.fromTo(
        ".braid-merge",
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 0.1, ease: "none" },
        0.66,
      )
        .fromTo(
          ".braid-knot",
          { opacity: 0, scale: 0.4, rotate: -18 },
          { opacity: 1, scale: 1, rotate: 0, duration: 0.14, ease: "expo.out" },
          0.74,
        )
        .fromTo(
          ".braid-paths",
          { scaleX: 1 },
          { scaleX: 0.84, duration: 0.24, ease: "power2.inOut" },
          0.76,
        )
        .fromTo(
          ".braid-closer",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.16, ease: "expo.out" },
          0.82,
        )
        .fromTo(
          ".braid-tie",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.14, ease: "expo.out" },
          0.84,
        )
        .fromTo(
          ".braid-foot",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.1, ease: "expo.out" },
          0.88,
        );
    }, section);

    return () => ctx?.revert();
  }, [engineRef, motionMode]);

  const handleTie = (event: MouseEvent<HTMLButtonElement>) => {
    if (tied) return;
    setTied(true);
    const button = knotRef.current;
    if (button) {
      const rect = button.getBoundingClientRect();
      engineRef.current?.burstAt(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        "ambient",
      );
    }
    gsap.fromTo(
      button,
      { scale: 0.92 },
      { scale: 1, duration: 0.7, ease: "expo.out" },
    );
    gsap.fromTo(
      sectionRef.current?.querySelectorAll(".braid-paths") ?? [],
      { scaleX: 0.84 },
      { scaleX: 0.78, duration: 0.7, ease: "expo.out" },
    );
    gsap.fromTo(
      sectionRef.current?.querySelectorAll(".braid-knot-mark") ?? [],
      { scale: 1 },
      { scale: 1.12, duration: 0.8, ease: "expo.out" },
    );
  };

  return (
    <section
      className="braid-section"
      ref={sectionRef}
      data-stage="braid"
      aria-labelledby="braid-heading"
    >
      <div className="braid-sticky">
        <div className="braid-light" aria-hidden="true" />
        <div className="braid-rim" aria-hidden="true" />
        <div className="braid-vignette" aria-hidden="true" />

        <div className="braid-depth" aria-hidden="true">
          <span className="braid-word">Weave</span>
        </div>

        <div className="braid-meta braid-meta--left" aria-hidden="true">
          <span className="micro micro--gold">11 February</span>
          <span className="meta-rule" />
          <span className="micro micro--dim">Promise Day</span>
        </div>
        <div className="braid-meta braid-meta--right" aria-hidden="true">
          <span className="micro micro--gold">Chapter 05</span>
          <span className="meta-rule" />
          <span className="micro micro--dim">Keep</span>
        </div>

        <p className="braid-preface" aria-hidden="true">
          Two threads, one vow—
        </p>
        <h2 className="sr-only" id="braid-heading">
          Two threads of light, braided into one unbroken knot
        </h2>

        <div className="braid-stage">
          <div className="braid-glow" aria-hidden="true" />
          <svg
            className="braid-svg"
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            fill="none"
            aria-hidden="true"
          >
            <g className="braid-paths">
              <path
                className="braid-thread braid-thread--under braid-thread--a"
                d={THREAD_A}
                pathLength={1}
              />
              <path
                className="braid-thread braid-thread--under braid-thread--b"
                d={THREAD_B}
                pathLength={1}
              />
              <path
                className="braid-thread braid-thread--core braid-thread--a"
                d={THREAD_A}
                pathLength={1}
              />
              <path
                className="braid-thread braid-thread--core braid-thread--b"
                d={THREAD_B}
                pathLength={1}
              />
            </g>
            <path
              className="braid-merge"
              d={`M ${CX} ${BOTTOM} L ${CX} ${BOTTOM + 22}`}
              pathLength={1}
            />
          </svg>

          <div className="braid-seals" aria-hidden="true">
            {SEALS.map((seal, index) => (
              <span
                className={`braid-seal braid-seal--${index + 1}`}
                key={seal.numeral}
                style={{ top: `${(seal.y / VIEW_H) * 100}%` }}
              >
                <span className="braid-seal-bead" />
                <span className="braid-seal-num">{seal.numeral}</span>
              </span>
            ))}
          </div>

          <div className="braid-knotwrap">
            <button
              type="button"
              ref={knotRef}
              className={`braid-knot${tied ? " is-tied" : ""}`}
              onClick={handleTie}
              aria-pressed={tied}
              aria-label="Draw the braid tight into a knot"
            >
              <span className="braid-knot-halo" aria-hidden="true" />
              <KnotMark className="braid-knot-mark" />
              <span className="braid-knot-ring" aria-hidden="true" />
            </button>
            <p className={`braid-tie micro ${tied ? "is-done" : ""}`} aria-live="polite">
              <span className="braid-tie-rule" aria-hidden="true" />
              {tied ? "Held" : "Tie it tight"}
              <span className="braid-tie-rule braid-tie-rule--right" aria-hidden="true" />
            </p>
          </div>
        </div>

        <p className="braid-cue micro micro--dim" aria-hidden="true">
          <span className="braid-cue-rule" />
          Scroll to weave
        </p>
        <p className="braid-closer" aria-hidden="true">
          Two ends of a life,
          <br />
          <em>drawn into one.</em>
        </p>
        <p className="braid-foot micro micro--dim" aria-hidden="true">
          No loose end, no last knot—only the keeping.
        </p>

        <p className="sr-only">
          On a dark ground under a warm upper-left light, two golden threads enter
          from opposite edges and weave down the screen as the page is scrolled.
          At three crossings small golden beads light with the numerals one, two
          and three. At the bottom the two strands narrow and join into a single
          unbroken figure-of-eight knot that glows. A button lets you draw the
          braid tight; once tapped it reads Held. The words read: Two threads, one
          vow. Weave. Two ends of a life, drawn into one. No loose end, no last
          knot—only the keeping.
        </p>
      </div>
    </section>
  );
}
