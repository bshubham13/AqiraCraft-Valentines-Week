"use client";

import { useId } from "react";

interface MarkProps {
  className?: string;
}

/* A candle-ember, drawn as a single flame with a warm inner core. */
export function EmberMark({ className }: MarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 140"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M50 10c15 30 32 48 32 74a32 32 0 0 1-64 0c0-22 12-37 22-52 4 12 9 18 14 24 2-14 1-30-4-46Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M50 66c6 13 13 20 13 31a13 13 0 0 1-26 0c0-10 6-18 13-31Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity="0.72"
      />
      <circle cx="50" cy="104" r="3.4" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

/* Two arms of light curving inward over a small warm core — the recurring mark. */
export function HugMark({ className }: MarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M50 84C30 84 18 68 20 48c1-10 6-18 13-24"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M50 84c20 0 32-16 30-36-1-10-6-18-13-24"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="50" cy="84" r="3.2" fill="currentColor" />
      <circle cx="50" cy="52" r="14" stroke="currentColor" strokeWidth="0.9" opacity="0.5" />
    </svg>
  );
}

interface ArmProps {
  side: "left" | "right";
  className?: string;
}

/* One broad ribbon of warm light: a soft body, a bright core, a drawn hairline. */
export function ShelterArm({ side, className }: ArmProps) {
  const id = useId().replace(/:/g, "");
  const d =
    "M30 6C22 130 30 262 92 364c36 62 80 96 116 114";
  return (
    <svg
      className={`shelter-arm-svg shelter-arm-svg--${side}${className ? ` ${className}` : ""}`}
      viewBox="0 0 220 600"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`arm-${id}`} x1="20" y1="0" x2="212" y2="480" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7c1e34" stopOpacity="0.06" />
          <stop offset="0.42" stopColor="#c9a86a" stopOpacity="0.5" />
          <stop offset="0.78" stopColor="#f1dfbd" stopOpacity="0.92" />
          <stop offset="1" stopColor="#f1dfbd" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <g transform={side === "right" ? "translate(220 0) scale(-1 1)" : undefined}>
        <path
          className="shelter-arm-soft"
          d={d}
          stroke={`url(#arm-${id})`}
          strokeWidth="46"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          className="shelter-arm-body"
          d={d}
          stroke={`url(#arm-${id})`}
          strokeWidth="17"
          strokeLinecap="round"
        />
        <path
          className="shelter-arm-edge"
          d={d}
          stroke="#f6e7c6"
          strokeWidth="1.4"
          strokeLinecap="round"
          pathLength={1}
          opacity="0.8"
        />
      </g>
    </svg>
  );
}
