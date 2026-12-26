"use client";

import type { CSSProperties } from "react";

interface KnotMarkProps {
  className?: string;
  style?: CSSProperties;
}

/*
 * A hand-drawn knot mark: two strands of light that meet in a single unbroken
 * figure-of-eight, drawn in a thin gold stroke. The echo underneath hints at
 * the braid; the small seal at the crossing is the only heavier note.
 */
export function KnotMark({ className, style }: KnotMarkProps) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 120 68"
      fill="none"
      focusable="false"
      aria-hidden="true"
    >
      <path
        d="M34 34 C34 15 60 15 60 34 C60 53 86 53 86 34 C86 15 60 15 60 34 C60 53 34 53 34 34 Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="rgba(201,168,106,0.05)"
      />
      <path
        d="M38 34 C38 19 60 19 60 34 C60 49 82 49 82 34 C82 19 60 19 60 34 C60 49 38 49 38 34 Z"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.45"
      />
      <circle cx="60" cy="34" r="2.1" fill="currentColor" />
      <circle cx="60" cy="34" r="4.6" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
    </svg>
  );
}
