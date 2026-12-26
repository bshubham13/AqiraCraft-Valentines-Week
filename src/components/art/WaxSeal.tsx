"use client";

import { useId } from "react";

interface WaxSealProps {
  glyph?: string;
  className?: string;
}

export default function WaxSeal({ glyph = "A", className = "" }: WaxSealProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gradientId = `wax-${uid}`;
  const lobes = Array.from({ length: 18 }, (_, index) => {
    const angle = (index / 18) * Math.PI * 2 + 0.2;
    return {
      cx: 60 + Math.cos(angle) * 43.5,
      cy: 60 + Math.sin(angle) * 43.5,
      r: 9.4 + (index % 3) * 0.55,
    };
  });

  return (
    <svg
      viewBox="0 0 120 120"
      className={`wax-seal ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={gradientId} cx="34%" cy="28%" r="82%">
          <stop offset="0" stopColor="#a13a50" />
          <stop offset="0.36" stopColor="#761c35" />
          <stop offset="0.76" stopColor="#520f21" />
          <stop offset="1" stopColor="#330812" />
        </radialGradient>
      </defs>
      <g fill="#4c0e1c">
        {lobes.map((lobe, index) => (
          <circle key={index} cx={lobe.cx} cy={lobe.cy} r={lobe.r} />
        ))}
      </g>
      <circle cx="60" cy="60" r="49" fill={`url(#${gradientId})`} />
      <circle
        cx="60"
        cy="60"
        r="48.4"
        fill="none"
        stroke="#2a0710"
        strokeOpacity="0.55"
        strokeWidth="1.4"
      />
      <circle
        cx="60"
        cy="60"
        r="40"
        fill="none"
        stroke="#c9a86a"
        strokeOpacity="0.82"
        strokeWidth="1.25"
      />
      <circle
        cx="60"
        cy="60"
        r="36.2"
        fill="none"
        stroke="#e6ca93"
        strokeOpacity="0.34"
        strokeWidth="0.8"
      />
      <path
        d="M 28 47 C 33 29 51 20 68 24"
        fill="none"
        stroke="#f3dfc0"
        strokeOpacity="0.3"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <text
        x="60"
        y={glyph.length > 1 ? 69 : 74}
        textAnchor="middle"
        fill="#efd8a8"
        style={{
          fontFamily: '"Fraunces", "Iowan Old Style", Georgia, serif',
          fontStyle: "italic",
          fontWeight: 500,
          fontSize: glyph.length > 1 ? 34 : 46,
          letterSpacing: glyph.length > 1 ? "-0.03em" : "0",
        }}
      >
        {glyph}
      </text>
      <path
        d="M 48 82 C 52 86 57 88 61 88"
        fill="none"
        stroke="#c9a86a"
        strokeOpacity="0.55"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M 64 79 L 67 83 L 64 87 L 61 83 Z"
        fill="#c9a86a"
        fillOpacity="0.76"
      />
    </svg>
  );
}
