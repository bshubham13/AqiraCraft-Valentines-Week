"use client";

import { useId } from "react";

interface MarkProps {
  className?: string;
}

/* Object-bounding-box heart used to clip the glass body in CSS. Kept identical
   in shape to the bezel below so the gold edge tracks the glass exactly. */
export const HEART_CLIP_PATH =
  "M0.5 0.956 C0.21 0.717 0.04 0.543 0.04 0.337 C0.04 0.179 0.145 0.076 0.27 0.076 C0.37 0.076 0.45 0.147 0.5 0.25 C0.55 0.147 0.63 0.076 0.73 0.076 C0.855 0.076 0.96 0.179 0.96 0.337 C0.96 0.543 0.79 0.717 0.5 0.956 Z";

export function HeartClipDefs() {
  return (
    <svg className="vv-clip-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="vv-heart" clipPathUnits="objectBoundingBox">
          <path d={HEART_CLIP_PATH} />
        </clipPath>
      </defs>
    </svg>
  );
}

/* The gold bezel of the glass heart: a bright rim, a fainter inner echo, cut
   facets and a top-left specular arc, so the glass reads as a real object. */
export function HeartBevel({ className }: MarkProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className={className}
      viewBox="0 0 200 184"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`bev-${id}`} x1="20" y1="10" x2="180" y2="176" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f9eccb" />
          <stop offset="0.32" stopColor="#e6ca93" />
          <stop offset="0.66" stopColor="#b98f52" />
          <stop offset="1" stopColor="#f1dfbd" />
        </linearGradient>
      </defs>
      <path
        d="M100 176C42 132 8 100 8 62 8 33 29 14 54 14c20 0 36 13 46 32 10-19 26-32 46-32 25 0 46 19 46 48 0 38-34 70-92 114Z"
        stroke={`url(#bev-${id})`}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M100 164C50 124 20 96 20 63c0-23 16-39 34-39 17 0 31 12 40 30h12c9-18 23-30 40-30 18 0 34 16 34 39 0 33-30 61-80 101Z"
        stroke="#f4e2ba"
        strokeWidth="0.8"
        opacity="0.28"
      />
      <g stroke="#fdf3d8" strokeWidth="0.9" opacity="0.22" strokeLinecap="round">
        <path d="M100 150 74 90" />
        <path d="M100 150 126 90" />
        <path d="M100 150 100 74" />
        <path d="M52 58 84 96" />
        <path d="M148 58 116 96" />
      </g>
      <path
        d="M44 44c6-10 16-16 27-17"
        stroke="#fff7e4"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.55"
      />
      <circle cx="150" cy="120" r="2.4" fill="#fff6df" opacity="0.6" />
    </svg>
  );
}

/* An ornate gold heart clasp, used on the closed box and as a small accent. */
export function HeartClasp({ className }: MarkProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className={className}
      viewBox="0 0 100 92"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`clasp-${id}`} x1="14" y1="8" x2="86" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fbecd0" />
          <stop offset="0.4" stopColor="#e3c48a" />
          <stop offset="0.72" stopColor="#b58448" />
          <stop offset="1" stopColor="#f3e2bd" />
        </linearGradient>
      </defs>
      <path
        d="M50 86C22 64 6 48 6 30 6 15 17 6 30 6c9 0 16 5 20 13 4-8 11-13 20-13 13 0 24 9 24 24 0 18-16 34-44 56Z"
        fill="url(#clasp)"
      />
      <path
        d="M50 78C27 59 13 45 13 31c0-11 8-18 17-18 8 0 14 5 18 13l2 5 2-5c4-8 10-13 18-13 9 0 17 7 17 18 0 14-14 28-37 47Z"
        fill="none"
        stroke="#6e1730"
        strokeWidth="1"
        opacity="0.5"
      />
      <path d="M50 30v34" stroke="#7a2a24" strokeWidth="0.8" opacity="0.35" />
      <path d="M34 40c3-6 9-9 15-9" stroke="#fff8ea" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}

/* A thin ornamental flourish for the box corners. Mirror with CSS. */
export function Filigree({ className }: MarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M6 6c34 0 62 4 62 34 0 16-12 26-26 26-10 0-17-6-17-15 0-8 6-13 13-13 5 0 9 3 9 8"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M74 8c-3 10-10 15-20 15"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.5"
      />
      <circle cx="10" cy="72" r="2" fill="currentColor" opacity="0.6" />
      <circle cx="44" cy="14" r="1.6" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

/* A tiny gold heart, used as the recurring mark across the day. */
export function HeartMark({ className }: MarkProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className={className}
      viewBox="0 0 100 92"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`hm-${id}`} x1="12" y1="8" x2="88" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f9eccb" />
          <stop offset="0.5" stopColor="#e6ca93" />
          <stop offset="1" stopColor="#b98f52" />
        </linearGradient>
      </defs>
      <path
        d="M50 84C24 64 8 49 8 31 8 17 18 8 31 8c8 0 15 5 19 13 4-8 11-13 19-13 13 0 23 9 23 23 0 18-16 33-42 53Z"
        stroke={`url(#hm-${id})`}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="34" cy="34" r="2" fill="#fff6df" opacity="0.6" />
    </svg>
  );
}
