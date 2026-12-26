interface TeddyArtProps {
  initial?: string;
  className?: string;
}

/*
 * A plush companion, drawn as layered SVG: radial fur gradients lit from the
 * upper left, directional fur tufts, saddle stitching, a satin ribbon and a
 * stitched felt heart at the chest. No flat cartoon faces, no emoji.
 */
export default function TeddyArt({ initial = "M", className = "" }: TeddyArtProps) {
  return (
    <svg
      className={`teddy-svg ${className}`}
      viewBox="0 0 320 380"
      role="img"
      aria-label="A hand-stitched caramel teddy bear keepsake, seated and holding a felt heart"
      focusable="false"
    >
      <defs>
        <radialGradient id="teddy-fur-head" cx="38%" cy="26%" r="82%">
          <stop offset="0" stopColor="#e9c894" />
          <stop offset="0.18" stopColor="#d3a868" />
          <stop offset="0.46" stopColor="#a9763f" />
          <stop offset="0.74" stopColor="#6d4527" />
          <stop offset="1" stopColor="#3a2317" />
        </radialGradient>
        <radialGradient id="teddy-fur-body" cx="40%" cy="22%" r="90%">
          <stop offset="0" stopColor="#d8b27b" />
          <stop offset="0.22" stopColor="#b98a4f" />
          <stop offset="0.52" stopColor="#8a5c31" />
          <stop offset="0.8" stopColor="#553318" />
          <stop offset="1" stopColor="#2f1d14" />
        </radialGradient>
        <radialGradient id="teddy-fur-ear" cx="42%" cy="34%" r="76%">
          <stop offset="0" stopColor="#c99a5f" />
          <stop offset="0.5" stopColor="#8f6133" />
          <stop offset="1" stopColor="#442a1a" />
        </radialGradient>
        <radialGradient id="teddy-ear-inner" cx="50%" cy="42%" r="70%">
          <stop offset="0" stopColor="#7c3040" />
          <stop offset="0.6" stopColor="#5a1e2c" />
          <stop offset="1" stopColor="#391220" />
        </radialGradient>
        <radialGradient id="teddy-muzzle" cx="42%" cy="30%" r="80%">
          <stop offset="0" stopColor="#f0d8b0" />
          <stop offset="0.55" stopColor="#d6b183" />
          <stop offset="1" stopColor="#a1784c" />
        </radialGradient>
        <radialGradient id="teddy-nose" cx="38%" cy="30%" r="80%">
          <stop offset="0" stopColor="#5a332a" />
          <stop offset="0.6" stopColor="#2a1512" />
          <stop offset="1" stopColor="#150a08" />
        </radialGradient>
        <radialGradient id="teddy-eye" cx="38%" cy="32%" r="80%">
          <stop offset="0" stopColor="#4a2a22" />
          <stop offset="0.5" stopColor="#1c0d0b" />
          <stop offset="1" stopColor="#0a0404" />
        </radialGradient>
        <linearGradient id="teddy-ribbon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a83b52" />
          <stop offset="0.42" stopColor="#7c1e34" />
          <stop offset="1" stopColor="#4a0e1c" />
        </linearGradient>
        <linearGradient id="teddy-ribbon-hi" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6ca93" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#c9a86a" stopOpacity="0.2" />
          <stop offset="1" stopColor="#8a6c3b" stopOpacity="0.5" />
        </linearGradient>
        <radialGradient id="teddy-heart" cx="42%" cy="30%" r="82%">
          <stop offset="0" stopColor="#c76a72" />
          <stop offset="0.5" stopColor="#9b3a44" />
          <stop offset="1" stopColor="#5c1a2a" />
        </radialGradient>
        <radialGradient id="teddy-heart-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffe6b8" stopOpacity="1" />
          <stop offset="0.4" stopColor="#f0bf78" stopOpacity="0.7" />
          <stop offset="1" stopColor="#c9a86a" stopOpacity="0" />
        </radialGradient>
        <filter id="teddy-soft-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="teddy-noise" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
            result="n"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.5 0"
            in="n"
          />
        </filter>
        <clipPath id="teddy-body-clip">
          <ellipse cx="160" cy="250" rx="100" ry="104" />
          <ellipse cx="160" cy="118" rx="80" ry="72" />
        </clipPath>
      </defs>

      {/* Soft cast shadow on the surface */}
      <ellipse cx="160" cy="360" rx="128" ry="20" fill="#160a07" opacity="0.55" filter="url(#teddy-soft-glow)" />

      {/* Legs and feet */}
      <g className="teddy-legs">
        <g>
          <ellipse cx="118" cy="312" rx="50" ry="46" fill="url(#teddy-fur-body)" />
          <ellipse cx="118" cy="324" rx="30" ry="22" fill="url(#teddy-muzzle)" opacity="0.85" />
          <ellipse cx="108" cy="318" rx="6" ry="9" fill="#3a2317" opacity="0.6" />
          <ellipse cx="128" cy="318" rx="6" ry="9" fill="#3a2317" opacity="0.6" />
        </g>
        <g>
          <ellipse cx="202" cy="312" rx="50" ry="46" fill="url(#teddy-fur-body)" />
          <ellipse cx="202" cy="324" rx="30" ry="22" fill="url(#teddy-muzzle)" opacity="0.85" />
          <ellipse cx="192" cy="318" rx="6" ry="9" fill="#3a2317" opacity="0.6" />
          <ellipse cx="212" cy="318" rx="6" ry="9" fill="#3a2317" opacity="0.6" />
        </g>
      </g>

      {/* Arms — grouped so they can close for the hug */}
      <g className="teddy-arm teddy-arm--left">
        <ellipse cx="58" cy="250" rx="33" ry="72" transform="rotate(9 58 250)" fill="url(#teddy-fur-body)" />
        <ellipse cx="48" cy="300" rx="26" ry="22" fill="url(#teddy-muzzle)" opacity="0.7" />
      </g>
      <g className="teddy-arm teddy-arm--right">
        <ellipse cx="262" cy="250" rx="33" ry="72" transform="rotate(-9 262 250)" fill="url(#teddy-fur-body)" />
        <ellipse cx="272" cy="300" rx="26" ry="22" fill="url(#teddy-muzzle)" opacity="0.7" />
      </g>

      {/* Torso */}
      <g className="teddy-body">
        <ellipse cx="160" cy="250" rx="100" ry="104" fill="url(#teddy-fur-body)" />
        <path
          d="M118 250 C140 236 180 236 202 250"
          fill="none"
          stroke="#2f1d14"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeDasharray="5 6"
          strokeLinecap="round"
        />
        <path
          d="M160 300 L160 336"
          fill="none"
          stroke="#2f1d14"
          strokeOpacity="0.28"
          strokeWidth="1.6"
          strokeDasharray="4 7"
          strokeLinecap="round"
        />
      </g>

      {/* Head, ears, face */}
      <g className="teddy-head">
        <circle cx="92" cy="64" r="36" fill="url(#teddy-fur-ear)" />
        <circle cx="92" cy="66" r="20" fill="url(#teddy-ear-inner)" />
        <circle cx="228" cy="64" r="36" fill="url(#teddy-fur-ear)" />
        <circle cx="228" cy="66" r="20" fill="url(#teddy-ear-inner)" />

        <ellipse cx="160" cy="118" rx="82" ry="73" fill="url(#teddy-fur-head)" />

        {/* Muzzle and nose */}
        <ellipse cx="160" cy="150" rx="46" ry="34" fill="url(#teddy-muzzle)" />
        <path
          d="M148 134 C152 128 168 128 172 134 C172 141 168 146 160 146 C152 146 148 141 148 134 Z"
          fill="url(#teddy-nose)"
        />
        <ellipse cx="153" cy="132" rx="4" ry="2.2" fill="#f3e6d8" opacity="0.55" />
        <path
          d="M160 146 L160 154 M160 154 C154 160 149 158 146 154 M160 154 C166 160 171 158 174 154"
          fill="none"
          stroke="#3a2317"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Eyes with warm glints */}
        <ellipse cx="132" cy="112" rx="9" ry="10.5" fill="url(#teddy-eye)" />
        <ellipse cx="188" cy="112" rx="9" ry="10.5" fill="url(#teddy-eye)" />
        <circle cx="129" cy="108" r="3" fill="#f7ead2" opacity="0.95" />
        <circle cx="185" cy="108" r="3" fill="#f7ead2" opacity="0.95" />
        <circle cx="135" cy="116" r="1.4" fill="#f0c98d" opacity="0.7" />
        <circle cx="191" cy="116" r="1.4" fill="#f0c98d" opacity="0.7" />

        {/* Soft brow shading */}
        <path
          d="M120 96 C128 90 140 90 148 95 M172 95 C180 90 192 90 200 96"
          fill="none"
          stroke="#5a381f"
          strokeOpacity="0.4"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Head saddle stitch */}
        <path
          d="M96 96 C112 76 138 68 160 68 C182 68 208 76 224 96"
          fill="none"
          stroke="#3a2317"
          strokeOpacity="0.42"
          strokeWidth="1.6"
          strokeDasharray="5 6"
          strokeLinecap="round"
        />
        <path
          d="M126 152 C132 168 140 178 160 180 C180 178 188 168 194 152"
          fill="none"
          stroke="#3a2317"
          strokeOpacity="0.22"
          strokeWidth="1.4"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />

        {/* Fur tufts around the crown and cheeks */}
        <g
          className="teddy-fuzz"
          fill="none"
          stroke="#e6c693"
          strokeOpacity="0.5"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <path d="M120 54 q-4 -10 4 -16" />
          <path d="M140 48 q-3 -11 6 -15" />
          <path d="M160 45 q0 -11 8 -13" />
          <path d="M180 48 q4 -11 13 -8" />
          <path d="M200 56 q6 -9 15 -4" />
          <path d="M84 96 q-11 -1 -13 -9" />
          <path d="M236 96 q11 -1 13 -9" />
          <path d="M88 132 q-10 3 -13 12" />
          <path d="M232 132 q10 3 13 12" />
        </g>
      </g>

      {/* Satin ribbon at the neck with a small bow */}
      <g className="teddy-ribbon">
        <path
          d="M84 188 C112 200 208 200 236 188 L238 200 C208 214 112 214 82 200 Z"
          fill="url(#teddy-ribbon)"
        />
        <path
          d="M84 188 C112 200 208 200 236 188"
          fill="none"
          stroke="url(#teddy-ribbon-hi)"
          strokeWidth="1.4"
          opacity="0.8"
        />
        <g className="teddy-bow">
          <path d="M232 196 C246 178 270 180 272 196 C270 210 246 214 232 196 Z" fill="url(#teddy-ribbon)" />
          <path d="M232 196 C220 180 200 182 198 196 C200 210 220 214 232 196 Z" fill="url(#teddy-ribbon)" />
          <circle cx="232" cy="196" r="7" fill="url(#teddy-ribbon-hi)" opacity="0.85" />
          <path d="M228 202 C222 220 214 232 206 240 M236 202 C242 220 250 230 258 236" fill="none" stroke="url(#teddy-ribbon)" strokeWidth="7" strokeLinecap="round" />
        </g>
      </g>

      {/* Stitched felt heart at the chest — opens to reveal the initial */}
      <g className="teddy-heart-group">
        <ellipse cx="160" cy="250" rx="52" ry="46" fill="url(#teddy-heart-glow)" opacity="0.55" filter="url(#teddy-soft-glow)" className="teddy-heart-aura" />
        <path
          className="teddy-heart-felt"
          d="M160 286 C120 258 106 232 120 214 C132 198 152 202 160 218 C168 202 188 198 200 214 C214 232 200 258 160 286 Z"
          fill="url(#teddy-heart)"
        />
        <path
          className="teddy-heart-stitch"
          d="M160 279 C126 255 114 233 126 218 C135 206 151 209 160 223 C169 209 185 206 194 218 C206 233 194 255 160 279 Z"
          fill="none"
          stroke="#f1dfbd"
          strokeOpacity="0.85"
          strokeWidth="1.8"
          strokeDasharray="4 5"
          strokeLinecap="round"
        />
        <ellipse className="teddy-heart-core" cx="160" cy="242" rx="26" ry="24" fill="url(#teddy-heart-glow)" opacity="0" />
        <text
          className="teddy-heart-initial"
          x="160"
          y="248"
          textAnchor="middle"
          fontFamily="var(--font-display), Georgia, serif"
          fontStyle="italic"
          fontSize="34"
          fill="#fbeed2"
          opacity="0"
        >
          {initial}
        </text>
      </g>

      {/* Warm rim light separating the fur from the burgundy ground */}
      <g className="teddy-rim" fill="none" stroke="#f2d6a2" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round">
        <path d="M80 96 C78 74 96 58 118 54" />
        <path d="M202 54 C224 58 242 74 240 96" />
        <path d="M62 214 C54 246 58 280 74 302" />
        <path d="M258 214 C266 246 262 280 246 302" />
        <path d="M110 340 C132 350 188 350 210 340" />
      </g>

      {/* Fine fabric grain over the whole keepsake */}
      <g clipPath="url(#teddy-body-clip)" opacity="0.06" pointerEvents="none">
        <rect x="0" y="0" width="320" height="380" filter="url(#teddy-noise)" />
      </g>
    </svg>
  );
}
