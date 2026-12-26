import { useId } from "react";

export type TruffleVariant =
  | "gold"
  | "praline"
  | "caramel"
  | "cocoa"
  | "raspberry"
  | "gianduja";

interface TruffleSvgProps {
  variant?: TruffleVariant;
  className?: string;
  mark?: string;
}

const PALETTES: Record<
  TruffleVariant,
  { light: string; mid: string; dark: string; sheen: string }
> = {
  gold: { light: "#8a5238", mid: "#4b2418", dark: "#1f0c07", sheen: "#f1dfbd" },
  praline: { light: "#a1694a", mid: "#6a3a25", dark: "#2c130b", sheen: "#f3d9b4" },
  caramel: { light: "#b47a48", mid: "#77421f", dark: "#34170b", sheen: "#ffe2b0" },
  cocoa: { light: "#6d4433", mid: "#3d2118", dark: "#180906", sheen: "#c9a88c" },
  raspberry: { light: "#8f4b45", mid: "#52201f", dark: "#200a0b", sheen: "#f0bcc4" },
  gianduja: { light: "#b3855e", mid: "#7c4f30", dark: "#3a1e10", sheen: "#f7e2c0" },
};

export function TruffleSvg({ variant = "gold", className = "", mark }: TruffleSvgProps) {
  const raw = useId();
  const uid = raw.replace(/[^a-zA-Z0-9]/g, "");
  const p = PALETTES[variant];
  const g = (name: string) => `${name}-${uid}`;

  return (
    <svg
      className={`truffle-svg ${className}`}
      viewBox="0 0 120 120"
      focusable="false"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={g("body")} cx="36%" cy="28%" r="78%">
          <stop offset="0%" stopColor={p.light} />
          <stop offset="42%" stopColor={p.mid} />
          <stop offset="100%" stopColor={p.dark} />
        </radialGradient>
        <linearGradient id={g("cup")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3a1a11" />
          <stop offset="50%" stopColor="#1e0c08" />
          <stop offset="100%" stopColor="#0d0403" />
        </linearGradient>
        <radialGradient id={g("shine")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={p.sheen} stopOpacity="0.72" />
          <stop offset="100%" stopColor={p.sheen} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={g("cupEdge")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c9a86a" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#c9a86a" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      <ellipse cx="60" cy="108" rx="34" ry="6" fill="#070202" opacity="0.55" />

      <g className="truffle-cup">
        <path
          d="M20 72 L100 72 L91 104 C90 107 87 109 84 109 L36 109 C33 109 30 107 29 104 Z"
          fill={`url(#${g("cup")})`}
        />
        <path
          d="M23 82 L97 82"
          stroke={`url(#${g("cupEdge")})`}
          strokeWidth="1"
        />
        <path
          d="M34 74 L30 106 M46 74 L44 108 M60 74 L60 109 M74 74 L76 108 M86 74 L90 106"
          stroke="#c9a86a"
          strokeOpacity="0.11"
          strokeWidth="0.8"
        />
        <path
          d="M20 72 L100 72"
          stroke="#e6ca93"
          strokeOpacity="0.34"
          strokeWidth="1"
        />
      </g>

      <g className="truffle-body">
        <path
          d="M60 14 C88 14 104 34 104 58 C104 78 86 90 60 90 C34 90 16 78 16 58 C16 34 32 14 60 14 Z"
          fill={`url(#${g("body")})`}
        />
        <path
          d="M60 14 C88 14 104 34 104 58 C104 78 86 90 60 90 C34 90 16 78 16 58 C16 34 32 14 60 14 Z"
          fill="none"
          stroke={p.sheen}
          strokeOpacity="0.2"
          strokeWidth="1"
        />
        <ellipse cx="43" cy="34" rx="19" ry="12" fill={`url(#${g("shine")})`} />
        <path
          d="M28 56 C33 72 45 82 62 84"
          fill="none"
          stroke={p.sheen}
          strokeOpacity="0.16"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {variant === "praline" ? (
        <g className="truffle-topping">
          <path d="M30 36 C46 28 74 28 90 38" fill="none" stroke="#e8c79c" strokeOpacity="0.4" strokeWidth="1.6" />
          <path d="M34 44 C50 37 72 37 86 45" fill="none" stroke="#e8c79c" strokeOpacity="0.22" strokeWidth="1.2" />
          <circle cx="42" cy="31" r="2.4" fill="#d9ad76" opacity="0.75" />
          <circle cx="58" cy="26" r="2" fill="#c9975c" opacity="0.7" />
          <circle cx="73" cy="32" r="2.6" fill="#e0b780" opacity="0.68" />
          <circle cx="66" cy="41" r="1.8" fill="#c9975c" opacity="0.6" />
          <circle cx="49" cy="42" r="1.6" fill="#e0b780" opacity="0.55" />
        </g>
      ) : null}

      {variant === "caramel" ? (
        <g className="truffle-topping">
          <path d="M28 42 C42 34 62 46 78 36 C86 31 92 34 96 38" fill="none" stroke="#f4d49b" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
          <path d="M34 52 C48 46 62 54 80 47" fill="none" stroke="#f4d49b" strokeOpacity="0.25" strokeWidth="1.3" strokeLinecap="round" />
          <rect x="44" y="26" width="2.4" height="2.4" fill="#f7ead4" opacity="0.8" transform="rotate(20 45 27)" />
          <rect x="70" y="30" width="2" height="2" fill="#f7ead4" opacity="0.7" transform="rotate(-14 71 31)" />
          <rect x="56" y="38" width="1.8" height="1.8" fill="#f7ead4" opacity="0.6" transform="rotate(32 57 39)" />
        </g>
      ) : null}

      {variant === "cocoa" ? (
        <g className="truffle-topping">
          <g fill="#d8b896" opacity="0.55">
            <circle cx="34" cy="32" r="0.9" /><circle cx="41" cy="25" r="0.7" />
            <circle cx="49" cy="30" r="1" /><circle cx="57" cy="22" r="0.7" />
            <circle cx="66" cy="29" r="0.9" /><circle cx="74" cy="24" r="0.7" />
            <circle cx="82" cy="33" r="1" /><circle cx="88" cy="43" r="0.7" />
            <circle cx="38" cy="42" r="0.8" /><circle cx="48" cy="45" r="0.7" />
            <circle cx="60" cy="39" r="0.9" /><circle cx="71" cy="43" r="0.8" />
            <circle cx="30" cy="50" r="0.7" /><circle cx="54" cy="50" r="0.6" />
          </g>
        </g>
      ) : null}

      {variant === "raspberry" ? (
        <g className="truffle-topping">
          <path d="M28 46 C42 36 56 54 70 42 C80 33 90 38 96 44" fill="none" stroke="#e8a0b4" strokeOpacity="0.62" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M36 34 C48 28 60 36 74 29" fill="none" stroke="#e8a0b4" strokeOpacity="0.32" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="45" cy="31" r="1.7" fill="#e8a0b4" opacity="0.55" />
          <circle cx="67" cy="37" r="1.5" fill="#e8a0b4" opacity="0.45" />
          <path d="M78 54 C82 51 86 52 88 55" fill="none" stroke="#e8a0b4" strokeOpacity="0.3" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      ) : null}

      {variant === "gianduja" ? (
        <g className="truffle-topping">
          <path d="M26 44 C42 30 60 56 78 38 C86 30 92 34 96 40" fill="none" stroke="#f3e6d8" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M32 54 C46 44 62 62 80 48" fill="none" stroke="#f3e6d8" strokeOpacity="0.3" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="52" cy="31" r="2" fill="#d7ab79" opacity="0.6" />
          <circle cx="68" cy="44" r="1.6" fill="#d7ab79" opacity="0.5" />
        </g>
      ) : null}

      {variant === "gold" ? (
        <g className="truffle-topping">
          <path d="M33 36 C45 26 60 40 74 30" fill="none" stroke="#e6ca93" strokeOpacity="0.62" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M32 48 C46 40 60 52 76 43" fill="none" stroke="#e6ca93" strokeOpacity="0.3" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M72 22 L78 27 L73 31 L67 26 Z" fill="#e6ca93" opacity="0.72" />
          <path d="M86 40 L90 44 L86 47 L82 43 Z" fill="#f1dfbd" opacity="0.55" />
          <path d="M38 54 L42 57 L38 60 L34 57 Z" fill="#e6ca93" opacity="0.4" />
          {mark ? (
            <text
              x="60"
              y="66"
              textAnchor="middle"
              fontFamily='"Fraunces", Georgia, serif'
              fontSize="27"
              fontStyle="italic"
              fontWeight="500"
              fill="#f1dfbd"
              fillOpacity="0.9"
            >
              {mark}
            </text>
          ) : null}
        </g>
      ) : null}
    </svg>
  );
}

export function HeartBonbonSvg({ className = "" }: { className?: string }) {
  const raw = useId();
  const uid = raw.replace(/[^a-zA-Z0-9]/g, "");
  const g = (name: string) => `${name}-${uid}`;

  return (
    <svg
      className={`heart-bonbon-svg ${className}`}
      viewBox="0 0 180 170"
      focusable="false"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={g("heart")} cx="36%" cy="26%" r="82%">
          <stop offset="0%" stopColor="#9a5a3a" />
          <stop offset="32%" stopColor="#612e1d" />
          <stop offset="68%" stopColor="#39170e" />
          <stop offset="100%" stopColor="#1b0805" />
        </radialGradient>
        <linearGradient id={g("rim")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f1dfbd" stopOpacity="0.55" />
          <stop offset="52%" stopColor="#c9a86a" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#8a6c3b" stopOpacity="0.08" />
        </linearGradient>
        <radialGradient id={g("glow")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe9bf" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffe9bf" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="90" cy="154" rx="54" ry="8" fill="#060201" opacity="0.55" />
      <ellipse cx="90" cy="86" rx="86" ry="80" fill={`url(#${g("glow")})`} opacity="0.34" />

      <path
        d="M90 142 C88 142 22 99 22 56 C22 31 41 16 62 16 C76 16 86 24 90 34 C94 24 104 16 118 16 C139 16 158 31 158 56 C158 99 92 142 90 142 Z"
        fill={`url(#${g("heart")})`}
        stroke={`url(#${g("rim")})`}
        strokeWidth="1.4"
      />

      <path
        d="M90 130 C82 122 40 94 34 63 C31 44 45 32 60 32 C72 32 84 40 90 50"
        fill="none"
        stroke="#f1dfbd"
        strokeOpacity="0.26"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <ellipse cx="63" cy="45" rx="22" ry="13" fill="#ffe6c2" opacity="0.13" transform="rotate(-26 63 45)" />

      <g className="heart-drizzle" fill="none" strokeLinecap="round">
        <path
          d="M90 112 C86 104 52 86 48 64 C46 52 56 44 66 44 C77 44 86 52 90 61 C94 52 103 44 114 44 C124 44 134 52 132 64 C128 86 94 104 90 112 Z"
          stroke="#e6ca93"
          strokeOpacity="0.72"
          strokeWidth="2.2"
        />
        <path
          d="M90 94 C86 88 66 78 64 65 C63 58 69 53 75 53 C81 53 87 58 90 64 C93 58 99 53 105 53 C111 53 117 58 116 65 C114 78 94 88 90 94 Z"
          stroke="#f1dfbd"
          strokeOpacity="0.42"
          strokeWidth="1.4"
        />
      </g>

      <g fill="#f1dfbd">
        <path d="M48 37 L54 41 L49 46 L43 42 Z" opacity="0.65" />
        <path d="M122 49 L127 53 L123 57 L118 53 Z" opacity="0.5" />
        <path d="M70 122 L74 125 L70 128 L66 125 Z" opacity="0.42" />
      </g>
    </svg>
  );
}
