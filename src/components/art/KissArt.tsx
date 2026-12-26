"use client";

import { useId } from "react";

interface MarkProps {
  className?: string;
}

/* The recurring mark of the day: a lipstick kiss, pressed once and left.
   Two stacked lip forms with the pressed line between them. Tasteful, drawn. */
export function KissMark({ className }: MarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="currentColor">
        <path d="M60 48C47 48 36 43 28 36c-6-5-16-3-20 4 9-15 22-22 35-19 5-7 9-11 17-11s12 4 17 11c13-3 26 4 35 19-4-7-14-9-20-4-8 7-19 12-32 12Z" />
        <path
          d="M60 55c-16 0-30 6-38 16 11 14 24 19 38 19s27-5 38-19c-8-10-22-16-38-16Z"
          opacity="0.9"
        />
      </g>
      <path
        d="M60 52c-13 0-25 3-34 9"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.35"
      />
      <ellipse cx="46" cy="70" rx="9" ry="4" fill="#fff" opacity="0.14" />
    </svg>
  );
}

/* A single flame — pointed at the crown, rounded at the wick, with a hot inner
   core. Used on the candles and, small, as an accent elsewhere. */
export function Flame({ className }: MarkProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className={className}
      viewBox="0 0 100 160"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`fl-${id}`} x1="50" y1="6" x2="50" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff4d8" stopOpacity="0.95" />
          <stop offset="0.4" stopColor="#f7cd86" stopOpacity="0.92" />
          <stop offset="0.78" stopColor="#e58b52" stopOpacity="0.85" />
          <stop offset="1" stopColor="#c1502f" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id={`fc-${id}`} x1="50" y1="54" x2="50" y2="130" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fffdf2" />
          <stop offset="0.7" stopColor="#ffe6ab" />
          <stop offset="1" stopColor="#f5c477" />
        </linearGradient>
      </defs>
      <path
        d="M50 8c13 30 30 46 30 72 0 26-13 46-30 46S20 106 20 80c0-20 8-34 17-48 3 12 8 20 13 27 2-16 2-33 0-51Z"
        fill={`url(#fl-${id})`}
      />
      <path
        d="M50 62c6 15 13 22 13 34 0 13-6 23-13 23s-13-10-13-23c0-11 7-19 13-34Z"
        fill={`url(#fc-${id})`}
        opacity="0.92"
      />
      <circle cx="50" cy="118" r="3" fill="#fffaf0" opacity="0.5" />
    </svg>
  );
}

/* A pillar candle seen a little from the side: cream wax with a warm lit face, a
   molten top, drips down one shoulder, a short wick, and the day's kiss pressed
   faintly into the wax low on the body. */
export function Candle({ className, kiss }: MarkProps & { kiss?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className={className}
      viewBox="0 0 120 220"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`wax-${id}`} x1="24" y1="0" x2="96" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8f6f54" />
          <stop offset="0.28" stopColor="#e9cf9f" />
          <stop offset="0.6" stopColor="#f6e6c6" />
          <stop offset="0.86" stopColor="#d9b784" />
          <stop offset="1" stopColor="#9a7452" />
        </linearGradient>
        <linearGradient id={`top-${id}`} x1="24" y1="40" x2="96" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#c9a877" />
          <stop offset="0.5" stopColor="#f7ead0" />
          <stop offset="1" stopColor="#bd9968" />
        </linearGradient>
        <radialGradient id={`pool-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffdfa0" stopOpacity="0.9" />
          <stop offset="0.6" stopColor="#f0c47e" stopOpacity="0.6" />
          <stop offset="1" stopColor="#c99b5f" stopOpacity="0.3" />
        </radialGradient>
      </defs>

      {/* wick */}
      <path d="M60 46c0-9 2-14 5-18" stroke="#3a2718" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M60 46c0-9 2-14 5-18" stroke="#e9b86a" strokeWidth="0.9" strokeLinecap="round" opacity="0.7" />

      {/* body */}
      <path
        d="M26 56c0-9 15-16 34-16s34 7 34 16v140c0 11-15 18-34 18s-34-7-34-18V56Z"
        fill={`url(#wax-${id})`}
      />
      {/* lit face */}
      <path
        d="M60 40c-19 0-34 7-34 16v140c0 6 4 11 11 14V58c0-8 10-14 23-15V40Z"
        fill="#fff6df"
        opacity="0.22"
      />
      {/* shoulder drips */}
      <path
        d="M40 46c-3 14-2 30 1 44 2 9 8 9 9 1 1-15-3-30-2-45"
        fill="#f4e3c1"
        opacity="0.8"
      />
      <path
        d="M82 46c3 12 3 24 0 36-2 7-7 7-8 0-1-13 2-24 3-36"
        fill="#edd7ac"
        opacity="0.66"
      />

      {/* molten top */}
      <ellipse cx="60" cy="42" rx="34" ry="11" fill={`url(#top-${id})`} />
      <ellipse cx="60" cy="42" rx="24" ry="7" fill={`url(#pool-${id})`} />
      <ellipse cx="52" cy="40" rx="9" ry="2.6" fill="#fff6dd" opacity="0.75" />
      <ellipse cx="60" cy="42" rx="34" ry="11" stroke="#c8a06a" strokeWidth="0.8" opacity="0.7" />

      {/* the day's kiss, pressed into the wax */}
      {kiss ? (
        <g transform="translate(60 150) scale(0.42)" fill="#8a4a3c" opacity="0.55">
          <path d="M0 0C-13 0-24-5-32-12c-6-5-16-3-20 4 9-15 22-22 35-19 5-7 9-11 17-11s12 4 17 11c13-3 26 4 35 19-4-7-14-9-20-4C24-5 13 0 0 0Z" />
          <path d="M0 7c-16 0-30 6-38 16 11 14 24 19 38 19s27-5 38-19C30 13 16 7 0 7Z" opacity="0.85" />
        </g>
      ) : null}
    </svg>
  );
}

/* A standing lipstick, for the small accent in the gate. */
export function Lipstick({ className }: MarkProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className={className}
      viewBox="0 0 80 190"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`tube-${id}`} x1="20" y1="0" x2="60" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5c1322" />
          <stop offset="0.4" stopColor="#a53042" />
          <stop offset="0.62" stopColor="#d05a63" />
          <stop offset="1" stopColor="#6f1a29" />
        </linearGradient>
        <linearGradient id={`bul-${id}`} x1="30" y1="20" x2="52" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#e07179" />
          <stop offset="0.6" stopColor="#b23a4b" />
          <stop offset="1" stopColor="#7a1c2c" />
        </linearGradient>
      </defs>
      <path d="M31 26c0-8 3-16 9-22 6 6 9 14 9 22v66H31V26Z" fill={`url(#bul-${id})`} />
      <rect x="27" y="92" width="26" height="78" rx="3" fill={`url(#tube-${id})`} />
      <rect x="27" y="92" width="26" height="9" fill="#3c0f18" opacity="0.6" />
      <rect x="34" y="100" width="4" height="64" rx="2" fill="#f7d9c0" opacity="0.18" />
    </svg>
  );
}
