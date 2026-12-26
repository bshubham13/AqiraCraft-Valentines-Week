"use client";

import { useId } from "react";

interface RingArtProps {
  className?: string;
}

export default function RingArt({ className = "" }: RingArtProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const band = `ring-band-${uid}`;
  const table = `ring-table-${uid}`;
  const crownLeft = `ring-crown-left-${uid}`;
  const crownRight = `ring-crown-right-${uid}`;
  const pavilionLeft = `ring-pavilion-left-${uid}`;
  const pavilionRight = `ring-pavilion-right-${uid}`;
  const setting = `ring-setting-${uid}`;

  return (
    <svg
      className={`ring-art ${className}`}
      viewBox="0 0 160 190"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={band} x1="0.1" y1="0.1" x2="0.9" y2="0.95">
          <stop offset="0" stopColor="#f7e7bd" />
          <stop offset="0.22" stopColor="#e3c488" />
          <stop offset="0.52" stopColor="#b58f4f" />
          <stop offset="0.74" stopColor="#e6ca93" />
          <stop offset="1" stopColor="#8a6837" />
        </linearGradient>
        <linearGradient id={table} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#fffdf5" />
          <stop offset="0.42" stopColor="#f3e6d8" />
          <stop offset="1" stopColor="#dbc59c" />
        </linearGradient>
        <linearGradient id={crownLeft} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fdf7e9" />
          <stop offset="0.56" stopColor="#e7d5b2" />
          <stop offset="1" stopColor="#b99f73" />
        </linearGradient>
        <linearGradient id={crownRight} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3dfbd" />
          <stop offset="0.5" stopColor="#d1b78d" />
          <stop offset="1" stopColor="#9d7c4e" />
        </linearGradient>
        <linearGradient id={pavilionLeft} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#e8d5b3" />
          <stop offset="0.55" stopColor="#bda078" />
          <stop offset="1" stopColor="#7f5f3c" />
        </linearGradient>
        <linearGradient id={pavilionRight} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5e7cb" />
          <stop offset="0.6" stopColor="#d2b78d" />
          <stop offset="1" stopColor="#9a774b" />
        </linearGradient>
        <linearGradient id={setting} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4dfb4" />
          <stop offset="0.5" stopColor="#c9a86a" />
          <stop offset="1" stopColor="#8c6b3b" />
        </linearGradient>
      </defs>

      <ellipse
        cx="80"
        cy="127"
        rx="42.5"
        ry="46.5"
        fill="none"
        stroke="#6e4f2b"
        strokeOpacity="0.42"
        strokeWidth="12"
      />
      <ellipse
        cx="80"
        cy="127"
        rx="42.5"
        ry="46.5"
        fill="none"
        stroke={`url(#${band})`}
        strokeWidth="8.5"
      />
      <ellipse
        cx="80"
        cy="127"
        rx="47.5"
        ry="51.5"
        fill="none"
        stroke="#f3dfb8"
        strokeOpacity="0.48"
        strokeWidth="0.9"
      />
      <ellipse
        cx="80"
        cy="127"
        rx="37.5"
        ry="41.5"
        fill="none"
        stroke="#4b3115"
        strokeOpacity="0.42"
        strokeWidth="1"
      />
      <path
        d="M 38 114 C 52 102 65 96 80 96 C 95 96 108 102 122 114"
        fill="none"
        stroke="#fff2d4"
        strokeOpacity="0.42"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      <path
        d="M 51 63 C 58 72 68 77 80 77 C 92 77 102 72 109 63 L 103 82 C 95 89 86 92 80 92 C 74 92 65 89 57 82 Z"
        fill={`url(#${setting})`}
      />
      <path
        d="M 54 67 C 62 73 70 76 80 76 C 90 76 98 73 106 67"
        fill="none"
        stroke="#fff0cb"
        strokeOpacity="0.52"
        strokeWidth="0.8"
      />

      <path
        d="M 46 64 L 56 44 L 68 30 L 92 30 L 104 44 L 114 64 L 80 112 Z"
        fill={`url(#${crownLeft})`}
      />
      <path
        d="M 68 30 L 60 46 L 46 64 L 80 64 Z"
        fill={`url(#${pavilionLeft})`}
        opacity="0.94"
      />
      <path
        d="M 92 30 L 100 46 L 114 64 L 80 64 Z"
        fill={`url(#${crownRight})`}
        opacity="0.94"
      />
      <path
        d="M 60 46 L 100 46 L 92 30 L 68 30 Z"
        fill={`url(#${table})`}
      />
      <path
        d="M 46 64 L 80 112 L 80 64 Z"
        fill={`url(#${pavilionLeft})`}
        opacity="0.9"
      />
      <path
        d="M 114 64 L 80 112 L 80 64 Z"
        fill={`url(#${pavilionRight})`}
        opacity="0.9"
      />

      <path
        d="M 68 30 L 92 30 M 60 46 L 100 46 M 60 46 L 68 30 M 100 46 L 92 30 M 60 46 L 46 64 M 100 46 L 114 64 M 46 64 L 80 112 M 114 64 L 80 112 M 80 64 L 80 112 M 60 46 L 80 64 M 100 46 L 80 64 M 46 64 L 80 64 M 114 64 L 80 64"
        fill="none"
        stroke="#fff8e8"
        strokeOpacity="0.6"
        strokeWidth="0.85"
        strokeLinejoin="round"
      />
      <path
        d="M 46 64 L 80 112 M 114 64 L 80 112 M 60 46 L 100 46"
        fill="none"
        stroke="#6b4b28"
        strokeOpacity="0.32"
        strokeWidth="0.9"
      />
      <path
        d="M 64 34 L 88 34 L 94 44 L 58 44 Z"
        fill="#fffdf7"
        fillOpacity="0.36"
      />

      <path
        d="M 46 66 C 40 62 38 56 41 50 C 46 52 50 57 51 63 Z"
        fill={`url(#${setting})`}
      />
      <path
        d="M 114 66 C 120 62 122 56 119 50 C 114 52 110 57 109 63 Z"
        fill={`url(#${setting})`}
      />
      <circle cx="43" cy="53" r="1.2" fill="#fff4d7" fillOpacity="0.9" />
      <circle cx="117" cy="53" r="1.2" fill="#fff4d7" fillOpacity="0.9" />
    </svg>
  );
}
