"use client";

import type { CSSProperties } from "react";

export interface PetalSeed {
  left: number;
  depth: 0 | 1 | 2;
  duration: number;
  delay: number;
  driftX: number;
  rotationStart: number;
  rotationEnd: number;
  pull: number;
  anchor: number;
  spin: number;
}

function hash(value: number): number {
  const x = Math.sin(value * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function buildSeeds(count: number): PetalSeed[] {
  return Array.from({ length: count }, (_, index) => {
    const depth = (index % 5 === 0 ? 2 : index % 2 === 0 ? 1 : 0) as 0 | 1 | 2;
    const baseDuration = depth === 2 ? 16 : depth === 1 ? 21 : 26;
    const spread = depth === 2 ? 7 : depth === 1 ? 8 : 9;
    return {
      left: 2 + hash(index * 1.71 + 0.4) * 96,
      depth,
      duration: baseDuration - spread * hash(index * 2.13 + 1.1),
      delay: -hash(index * 3.31 + 2.2) * baseDuration,
      driftX: (hash(index * 4.17 + 3.7) - 0.44) * 30,
      rotationStart: -60 + hash(index * 5.31 + 4.4) * 120,
      rotationEnd: 120 + hash(index * 6.11 + 5.2) * 300,
      pull: 0.32 + hash(index * 7.23 + 6.1) * 0.52,
      anchor: hash(index * 8.41 + 7.3),
      spin: (hash(index * 9.17 + 8.5) > 0.5 ? 1 : -1) * (25 + hash(index * 10.3 + 9.1) * 70),
    };
  });
}

export const PETAL_SEEDS: PetalSeed[] = buildSeeds(30);

function PetalShape({ index }: { index: number }) {
  const id = `petal-${index}`;
  return (
    <svg
      viewBox="0 0 64 82"
      className="petal-shape"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-fill`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#f1c1c7" />
          <stop offset="0.3" stopColor="#cf7f92" />
          <stop offset="0.64" stopColor="#98354e" />
          <stop offset="1" stopColor="#5b1326" />
        </linearGradient>
        <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0.2" stopColor="#3a0a16" stopOpacity="0" />
          <stop offset="1" stopColor="#3a0a16" stopOpacity="0.62" />
        </linearGradient>
      </defs>
      <path
        d="M 33 3 C 48 9 61 27 58 45 C 55 61 44 71 32 79 C 20 73 11 62 8 49 C 3 31 16 11 33 3 Z"
        fill={`url(#${id}-fill)`}
      />
      <path
        d="M 33 3 C 48 9 61 27 58 45 C 55 61 44 71 32 79 C 20 73 11 62 8 49 C 3 31 16 11 33 3 Z"
        fill={`url(#${id}-shade)`}
      />
      <path
        d="M 31 10 C 24 25 21 42 25 62"
        fill="none"
        stroke="#fbe5dd"
        strokeOpacity="0.34"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M 36 8 C 49 20 52 39 42 63"
        fill="none"
        stroke="#2f0710"
        strokeOpacity="0.24"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {PETAL_SEEDS.map((seed, index) => (
        <span
          key={index}
          className={`petal-lane petal-lane--d${seed.depth}`}
          style={
            {
              left: `${seed.left}%`,
              "--fall-duration": `${seed.duration.toFixed(2)}s`,
              "--fall-delay": `${seed.delay.toFixed(2)}s`,
              "--drift-x": `${seed.driftX.toFixed(1)}vw`,
              "--rot-start": `${seed.rotationStart.toFixed(0)}deg`,
              "--rot-end": `${seed.rotationEnd.toFixed(0)}deg`,
            } as CSSProperties
          }
        >
          <span
            className="petal-gather"
            data-pull={seed.pull}
            data-anchor={seed.anchor}
            data-spin={seed.spin}
          >
            <PetalShape index={index} />
          </span>
        </span>
      ))}
    </div>
  );
}
