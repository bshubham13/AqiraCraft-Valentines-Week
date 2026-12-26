"use client";

import { useId } from "react";
import type { CSSProperties } from "react";

interface ArtProps {
  className?: string;
  style?: CSSProperties;
}

/*
 * A lobed pool of warm burgundy wax seen from above. The edge is organic, the
 * body deepens to noir at the rim, and a soft upper-left sheen sits on the
 * surface. Drawn deterministically so server and client agree.
 */
function waxPoints(base: number, count: number): { x: number; y: number }[] {
  const points: { x: number; y: number }[] = [];
  for (let i = 0; i < count; i += 1) {
    const a = (i / count) * Math.PI * 2;
    const r =
      base +
      Math.sin(i * 1.9 + 0.5) * 6.2 +
      Math.sin(i * 3.3 + 1.7) * 3.1 +
      Math.cos(i * 5.1 + 0.2) * 1.9;
    points.push({ x: 100 + Math.cos(a) * r, y: 100 + Math.sin(a) * r });
  }
  return points;
}

function smoothBlob(points: { x: number; y: number }[]): string {
  const n = points.length;
  const mid = (a: number, b: number) => (a + b) / 2;
  const m0 = points[n - 1];
  const m1 = points[0];
  let d = `M ${mid(m0.x, m1.x).toFixed(2)} ${mid(m0.y, m1.y).toFixed(2)}`;
  for (let i = 0; i < n; i += 1) {
    const cur = points[i];
    const next = points[(i + 1) % n];
    d += ` Q ${cur.x.toFixed(2)} ${cur.y.toFixed(2)} ${mid(cur.x, next.x).toFixed(2)} ${mid(cur.y, next.y).toFixed(2)}`;
  }
  return `${d} Z`;
}

const OUTLINE = smoothBlob(waxPoints(86, 30));
const BODY = smoothBlob(waxPoints(80, 30));

export function WaxBlob({ className, style }: ArtProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gradientId = `waxbody-${uid}`;
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 200 200"
      fill="none"
      focusable="false"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradientId} cx="36%" cy="28%" r="88%">
          <stop offset="0" stopColor="#a84457" />
          <stop offset="0.3" stopColor="#841f37" />
          <stop offset="0.66" stopColor="#5a1024" />
          <stop offset="1" stopColor="#340814" />
        </radialGradient>
      </defs>
      <path d={OUTLINE} fill="#2a0610" fillOpacity="0.9" />
      <path d={BODY} fill={`url(#${gradientId})`} />
      <path
        d={BODY}
        stroke="#1d040c"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        fill="none"
      />
      <ellipse
        cx="72"
        cy="66"
        rx="34"
        ry="26"
        fill="#ffd9c0"
        fillOpacity="0.14"
      />
      <ellipse
        cx="60"
        cy="52"
        rx="13"
        ry="8"
        fill="#fff0e2"
        fillOpacity="0.26"
        transform="rotate(-28 60 52)"
      />
      <circle
        cx="100"
        cy="100"
        r="55"
        fill="none"
        stroke="#2a0710"
        strokeOpacity="0.5"
        strokeWidth="2.4"
      />
      <circle
        cx="100"
        cy="100"
        r="55"
        fill="none"
        stroke="#d8a17a"
        strokeOpacity="0.18"
        strokeWidth="0.8"
      />
      <path
        d="M 42 118 C 58 152 104 162 134 148"
        fill="none"
        stroke="#2a0710"
        strokeOpacity="0.34"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/*
 * The brass die seen from above just before it lands. Knurled edge, concentric
 * engraving and a small central boss — the face that presses the wax.
 */
export function BrassDie({ className, style }: ArtProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const brassId = `brass-${uid}`;
  const ticks = Array.from({ length: 40 }, (_, i) => {
    const a = (i / 40) * Math.PI * 2;
    const r1 = 84;
    const r2 = i % 2 === 0 ? 92 : 89;
    return {
      x1: 100 + Math.cos(a) * r1,
      y1: 100 + Math.sin(a) * r1,
      x2: 100 + Math.cos(a) * r2,
      y2: 100 + Math.sin(a) * r2,
    };
  });

  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 200 200"
      fill="none"
      focusable="false"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={brassId} cx="36%" cy="28%" r="86%">
          <stop offset="0" stopColor="#f7e6bc" />
          <stop offset="0.34" stopColor="#d7b46f" />
          <stop offset="0.64" stopColor="#a9823f" />
          <stop offset="0.88" stopColor="#7a5726" />
          <stop offset="1" stopColor="#5c3f1a" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="97" fill="#3a270f" fillOpacity="0.55" />
      <circle cx="100" cy="100" r="93" fill={`url(#${brassId})`} />
      <g stroke="#4c3413" strokeOpacity="0.55" strokeWidth="1.1">
        {ticks.map((t, i) => (
          <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} />
        ))}
      </g>
      <circle cx="100" cy="100" r="93" stroke="#3a270f" strokeOpacity="0.7" strokeWidth="1.4" fill="none" />
      <circle cx="100" cy="100" r="78" stroke="#4c3413" strokeOpacity="0.5" strokeWidth="1.4" fill="none" />
      <circle cx="100" cy="100" r="72" stroke="#fff0c8" strokeOpacity="0.4" strokeWidth="0.9" fill="none" />
      <circle cx="100" cy="100" r="52" stroke="#4c3413" strokeOpacity="0.42" strokeWidth="1.6" fill="none" />
      <path
        d="M 100 60 L 124 100 L 100 140 L 76 100 Z"
        stroke="#5a3f18"
        strokeOpacity="0.6"
        strokeWidth="1.6"
        fill="none"
      />
      <circle cx="100" cy="100" r="10" fill="#5a3f18" fillOpacity="0.35" />
      <path
        d="M 44 72 C 58 44 84 30 112 32"
        stroke="#fff6de"
        strokeOpacity="0.5"
        strokeWidth="3.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/*
 * A small, finished wax seal with the couple's initials pressed into it. Used
 * as the recurring mark in the letter and the kept frame.
 */
interface SealMarkProps extends ArtProps {
  monogram?: string;
}

export function SealMark({ className, style, monogram = "A&M" }: SealMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gradientId = `smallwax-${uid}`;
  const points = waxPoints(46, 26);
  const outline = smoothBlob(points);
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 120 120"
      fill="none"
      focusable="false"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradientId} cx="36%" cy="28%" r="88%">
          <stop offset="0" stopColor="#a84457" />
          <stop offset="0.32" stopColor="#81203a" />
          <stop offset="0.7" stopColor="#561023" />
          <stop offset="1" stopColor="#330714" />
        </radialGradient>
      </defs>
      <path d={outline} fill="#2a0610" fillOpacity="0.9" />
      <circle cx="60" cy="60" r="46" fill={`url(#${gradientId})`} />
      <circle cx="60" cy="60" r="46" stroke="#1d040c" strokeOpacity="0.5" strokeWidth="1" fill="none" />
      <ellipse cx="46" cy="42" rx="16" ry="10" fill="#fff0e2" fillOpacity="0.22" transform="rotate(-28 46 42)" />
      <circle cx="60" cy="60" r="33" stroke="#2a0710" strokeOpacity="0.45" strokeWidth="1.6" fill="none" />
      <text
        x="60"
        y="68"
        textAnchor="middle"
        fill="#f3ddba"
        style={{
          fontFamily: '"Fraunces", "Iowan Old Style", Georgia, serif',
          fontStyle: "italic",
          fontWeight: 500,
          fontSize: monogram.length > 3 ? 20 : 24,
          letterSpacing: "-0.02em",
        }}
      >
        {monogram}
      </text>
    </svg>
  );
}
