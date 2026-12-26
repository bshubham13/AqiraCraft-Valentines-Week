"use client";

const PETAL =
  "M 0 18 C -45 9 -78 -23 -76 -58 C -74 -86 -50 -103 -24 -101 C -7 -100 7 -100 24 -101 C 50 -103 74 -86 76 -58 C 78 -23 45 9 0 18 Z";

const VEIN_A = "M 0 4 C -7 -26 -12 -58 -5 -86";
const VEIN_B = "M 0 0 C 9 -28 13 -57 9 -78";

const SHEEN = "M -55 -64 C -60 -84 -43 -95 -25 -96";

export function RoseGradients({ id }: { id: string }) {
  return (
    <>
      <radialGradient id={`${id}-halo`} cx="50%" cy="48%" r="52%">
        <stop offset="0" stopColor="#8a2442" stopOpacity="0.58" />
        <stop offset="0.56" stopColor="#4a0e1c" stopOpacity="0.24" />
        <stop offset="1" stopColor="#14060b" stopOpacity="0" />
      </radialGradient>
      <linearGradient
        id={`${id}-outerA`}
        gradientUnits="userSpaceOnUse"
        x1="0"
        y1="-104"
        x2="0"
        y2="18"
      >
        <stop offset="0" stopColor="#b15a6d" />
        <stop offset="0.22" stopColor="#892b43" />
        <stop offset="0.58" stopColor="#581326" />
        <stop offset="1" stopColor="#2e0812" />
      </linearGradient>
      <linearGradient
        id={`${id}-outerB`}
        gradientUnits="userSpaceOnUse"
        x1="0"
        y1="-104"
        x2="0"
        y2="18"
      >
        <stop offset="0" stopColor="#984058" />
        <stop offset="0.25" stopColor="#6c1c32" />
        <stop offset="0.65" stopColor="#440d1c" />
        <stop offset="1" stopColor="#25060e" />
      </linearGradient>
      <linearGradient
        id={`${id}-midA`}
        gradientUnits="userSpaceOnUse"
        x1="0"
        y1="-104"
        x2="0"
        y2="18"
      >
        <stop offset="0" stopColor="#b65e71" />
        <stop offset="0.25" stopColor="#892940" />
        <stop offset="0.62" stopColor="#561326" />
        <stop offset="1" stopColor="#2b0711" />
      </linearGradient>
      <linearGradient
        id={`${id}-midB`}
        gradientUnits="userSpaceOnUse"
        x1="0"
        y1="-104"
        x2="0"
        y2="18"
      >
        <stop offset="0" stopColor="#9e3d55" />
        <stop offset="0.3" stopColor="#6f2037" />
        <stop offset="0.66" stopColor="#46101f" />
        <stop offset="1" stopColor="#26060f" />
      </linearGradient>
      <linearGradient
        id={`${id}-inner`}
        gradientUnits="userSpaceOnUse"
        x1="0"
        y1="-104"
        x2="0"
        y2="18"
      >
        <stop offset="0" stopColor="#b15a6d" />
        <stop offset="0.28" stopColor="#80233b" />
        <stop offset="0.64" stopColor="#4c1021" />
        <stop offset="1" stopColor="#26060e" />
      </linearGradient>
      <linearGradient
        id={`${id}-core`}
        gradientUnits="userSpaceOnUse"
        x1="0"
        y1="-104"
        x2="0"
        y2="18"
      >
        <stop offset="0" stopColor="#873049" />
        <stop offset="0.45" stopColor="#501223" />
        <stop offset="0.82" stopColor="#290810" />
        <stop offset="1" stopColor="#170409" />
      </linearGradient>
    </>
  );
}

interface Layer {
  count: number;
  offset: number;
  scale: number;
  fill: "outerA" | "outerB" | "midA" | "midB" | "inner" | "core";
  stroke?: number;
  sheen?: boolean;
}

const LAYERS: Layer[] = [
  { count: 6, offset: 30, scale: 0.99, fill: "outerB", stroke: 0.16 },
  { count: 6, offset: 0, scale: 1.0, fill: "outerA", stroke: 0.2, sheen: true },
  { count: 5, offset: 18, scale: 0.73, fill: "midA", stroke: 0.18 },
  { count: 5, offset: 54, scale: 0.57, fill: "midB", stroke: 0.16 },
  { count: 4, offset: 22, scale: 0.4, fill: "inner", stroke: 0.18, sheen: true },
  { count: 4, offset: 67, scale: 0.28, fill: "core", stroke: 0.12 },
  { count: 3, offset: 10, scale: 0.17, fill: "core", stroke: 0.1 },
];

export function RoseBloomShapes({ id }: { id: string }) {
  return (
    <g>
      <circle r="116" fill={`url(#${id}-halo)`} />
      {LAYERS.map((layer, layerIndex) => {
        const angles = Array.from(
          { length: layer.count },
          (_, i) => layer.offset + (360 / layer.count) * i,
        );
        return (
          <g key={`${layer.fill}-${layer.offset}-${layerIndex}`}>
            {angles.map((angle, i) => (
              <g
                key={angle}
                transform={`rotate(${angle}) scale(${layer.scale + (i % 2 === 0 ? 0 : 0.012)})`}
              >
                <path
                  d={PETAL}
                  fill={`url(#${id}-${layer.fill})`}
                  stroke="#f3e6d8"
                  strokeOpacity={layer.stroke ?? 0.14}
                  strokeWidth="1.05"
                />
                <path
                  d={VEIN_A}
                  fill="none"
                  stroke="#f3e6d8"
                  strokeOpacity="0.11"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                <path
                  d={VEIN_B}
                  fill="none"
                  stroke="#1c050c"
                  strokeOpacity="0.2"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                {layer.sheen ? (
                  <path
                    d={SHEEN}
                    fill="none"
                    stroke="#fbe4dc"
                    strokeOpacity="0.32"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                ) : null}
              </g>
            ))}
          </g>
        );
      })}
      <circle r="10.5" fill="#160409" />
      <circle
        r="10.5"
        fill="none"
        stroke="#c9a86a"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      <path
        d="M -8 -2 C -5 -8 4 -9 8 -3"
        fill="none"
        stroke="#e8a0b4"
        strokeOpacity="0.34"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </g>
  );
}

export function SoloRoseSvg() {
  return (
    <svg
      viewBox="-122 -122 244 244"
      className="rose-solo-svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <RoseGradients id="solo" />
      </defs>
      <RoseBloomShapes id="solo" />
    </svg>
  );
}

export default function BouquetSvg() {
  return (
    <svg
      viewBox="0 0 600 760"
      className="bouquet-svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <RoseGradients id="bq" />
        <linearGradient id="bq-leafFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3e5a46" />
          <stop offset="0.5" stopColor="#22392c" />
          <stop offset="1" stopColor="#0e1d16" />
        </linearGradient>
        <linearGradient id="bq-paperBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a0912" />
          <stop offset="0.55" stopColor="#46101f" />
          <stop offset="1" stopColor="#6a1a2d" />
        </linearGradient>
        <linearGradient id="bq-paperInner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a1426" />
          <stop offset="1" stopColor="#2a0912" />
        </linearGradient>
        <linearGradient id="bq-paperLeft" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6c1a2e" />
          <stop offset="0.5" stopColor="#4b1020" />
          <stop offset="1" stopColor="#280810" />
        </linearGradient>
        <linearGradient id="bq-paperRight" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5f1629" />
          <stop offset="0.55" stopColor="#3c0d1a" />
          <stop offset="1" stopColor="#1f060d" />
        </linearGradient>
        <linearGradient id="bq-ribbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1dfbd" />
          <stop offset="0.28" stopColor="#c9a86a" />
          <stop offset="0.64" stopColor="#96743d" />
          <stop offset="1" stopColor="#d8b87e" />
        </linearGradient>
        <linearGradient id="bq-ribbonTail" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9ba81" />
          <stop offset="0.5" stopColor="#b18e53" />
          <stop offset="1" stopColor="#7c5d2e" />
        </linearGradient>
        <g id="bq-leaf">
          <path
            d="M 0 0 C 27 -31 35 -89 7 -134 C -19 -99 -27 -41 0 0 Z"
            fill="url(#bq-leafFill)"
            stroke="#c9a86a"
            strokeOpacity="0.32"
            strokeWidth="1"
          />
          <path
            d="M 0 -5 C 4 -46 7 -88 7 -128"
            fill="none"
            stroke="#c9a86a"
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            d="M 3 -48 C 12 -58 20 -70 24 -86 M 5 -78 C -3 -88 -8 -98 -10 -108"
            fill="none"
            stroke="#c9a86a"
            strokeOpacity="0.22"
            strokeWidth="0.8"
          />
        </g>
        <g id="bq-sprig">
          <path
            d="M 0 0 C 10 -40 6 -92 22 -138"
            fill="none"
            stroke="#c9a86a"
            strokeOpacity="0.62"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="14" cy="-56" r="4.2" fill="#c9a86a" />
          <circle cx="8" cy="-80" r="3.4" fill="#e6ca93" />
          <circle cx="17" cy="-102" r="4.6" fill="#c9a86a" />
          <circle cx="16" cy="-124" r="3.2" fill="#f1dfbd" />
          <circle cx="25" cy="-138" r="2.6" fill="#e6ca93" />
        </g>
        <g id="bq-rose">
          <RoseBloomShapes id="bq" />
        </g>
      </defs>

      {/* Back paper fan */}
      <path
        d="M 136 378 C 198 402 402 402 464 378 L 550 566 C 488 632 382 688 300 702 C 218 688 112 632 50 566 Z"
        fill="url(#bq-paperBack)"
        stroke="#c9a86a"
        strokeOpacity="0.36"
        strokeWidth="1.2"
      />
      <path
        d="M 188 424 L 412 424 L 502 574 C 442 622 360 654 300 664 C 240 654 158 622 98 574 Z"
        fill="url(#bq-paperInner)"
        opacity="0.8"
      />
      <path
        d="M 76 588 C 142 632 218 662 300 676 C 382 662 458 632 524 588"
        fill="none"
        stroke="#c9a86a"
        strokeOpacity="0.24"
        strokeWidth="1"
      />

      {/* Foliage, fanned behind the blooms */}
      <g>
        <use href="#bq-leaf" transform="translate(300 200) rotate(0) scale(1.18)" />
        <use href="#bq-leaf" transform="translate(224 218) rotate(-38) scale(1.02)" />
        <use href="#bq-leaf" transform="translate(378 218) rotate(39) scale(1.04)" />
        <use href="#bq-leaf" transform="translate(152 330) rotate(-67) scale(1.04)" />
        <use href="#bq-leaf" transform="translate(450 332) rotate(68) scale(1.06)" />
        <use href="#bq-leaf" transform="translate(238 430) rotate(-27) scale(0.92)" />
        <use href="#bq-leaf" transform="translate(364 430) rotate(28) scale(0.92)" />
        <use href="#bq-leaf" transform="translate(300 454) rotate(3) scale(0.86)" />
        <use href="#bq-leaf" transform="translate(188 390) rotate(-47) scale(0.8)" />
        <use href="#bq-leaf" transform="translate(414 390) rotate(48) scale(0.82)" />
        <use href="#bq-sprig" transform="translate(252 236) rotate(-18) scale(0.95)" />
        <use href="#bq-sprig" transform="translate(352 234) rotate(17) scale(0.95)" />
        <use href="#bq-sprig" transform="translate(116 420) rotate(-46) scale(0.9)" />
        <use href="#bq-sprig" transform="translate(486 420) rotate(46) scale(0.9)" />
      </g>

      {/* Garden roses */}
      <g>
        <use href="#bq-rose" transform="translate(190 232) rotate(-26) scale(0.92)" />
        <use href="#bq-rose" transform="translate(412 232) rotate(22) scale(0.92)" />
        <use href="#bq-rose" transform="translate(148 356) rotate(38) scale(0.88)" />
        <use href="#bq-rose" transform="translate(452 356) rotate(-10) scale(0.88)" />
        <use href="#bq-rose" transform="translate(224 460) rotate(-32) scale(0.82)" />
        <use href="#bq-rose" transform="translate(380 462) rotate(8) scale(0.82)" />
        <use href="#bq-rose" transform="translate(300 352) rotate(12) scale(1.08)" />
      </g>

      {/* Hand-folded front wrap */}
      <g>
        <path
          d="M 300 566 C 252 596 202 642 176 730 C 132 676 88 612 56 550 C 132 592 222 594 300 566 Z"
          fill="url(#bq-paperLeft)"
          stroke="#c9a86a"
          strokeOpacity="0.42"
          strokeWidth="1.2"
        />
        <path
          d="M 300 566 C 348 596 398 642 424 730 C 468 676 512 612 544 550 C 468 592 378 594 300 566 Z"
          fill="url(#bq-paperRight)"
          stroke="#c9a86a"
          strokeOpacity="0.42"
          strokeWidth="1.2"
        />
        <path
          d="M 92 588 C 160 618 232 620 300 594"
          fill="none"
          stroke="#f3e6d8"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        <path
          d="M 508 588 C 440 618 368 620 300 594"
          fill="none"
          stroke="#f3e6d8"
          strokeOpacity="0.1"
          strokeWidth="1"
        />
        <path
          d="M 138 640 C 154 676 164 700 176 724 M 462 640 C 446 676 436 700 424 724"
          fill="none"
          stroke="#c9a86a"
          strokeOpacity="0.24"
          strokeWidth="1"
        />
      </g>

      {/* Champagne silk ribbon */}
      <g>
        <path
          d="M 294 582 C 280 624 252 664 228 698 L 260 692 L 278 716 C 290 672 302 628 306 588 Z"
          fill="url(#bq-ribbonTail)"
          stroke="#c9a86a"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path
          d="M 306 582 C 320 624 348 664 372 698 L 340 692 L 322 716 C 310 672 298 628 294 588 Z"
          fill="url(#bq-ribbonTail)"
          stroke="#c9a86a"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path
          d="M 298 574 C 258 538 204 538 194 566 C 186 592 240 606 300 588 Z"
          fill="url(#bq-ribbon)"
          stroke="#f1dfbd"
          strokeOpacity="0.44"
          strokeWidth="1"
        />
        <path
          d="M 302 574 C 342 538 396 538 406 566 C 414 592 360 606 300 588 Z"
          fill="url(#bq-ribbon)"
          stroke="#f1dfbd"
          strokeOpacity="0.44"
          strokeWidth="1"
        />
        <path
          d="M 212 564 C 232 552 264 558 290 578 M 388 564 C 368 552 336 558 310 578"
          fill="none"
          stroke="#7c5d2e"
          strokeOpacity="0.5"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <rect
          x="285"
          y="560"
          width="30"
          height="32"
          rx="11"
          fill="url(#bq-ribbon)"
          stroke="#f1dfbd"
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        <path
          d="M 294 569 C 299 565 305 565 310 569 M 293 579 C 299 584 305 584 311 579"
          fill="none"
          stroke="#7c5d2e"
          strokeOpacity="0.62"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
