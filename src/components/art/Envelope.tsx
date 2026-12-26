"use client";

import WaxSeal from "./WaxSeal";

interface EnvelopeProps {
  recipient: string;
  sealGlyph?: string;
  className?: string;
}

export default function Envelope({
  recipient,
  sealGlyph = "A",
  className = "",
}: EnvelopeProps) {
  return (
    <div className={`envelope ${className}`} aria-hidden="true">
      <div className="env-back" />
      <div className="env-letter">
        <span className="env-letter-rule" />
        <span className="env-letter-mark">A</span>
        <span className="env-letter-rule" />
      </div>
      <div className="env-pocket">
        <svg
          className="env-seams"
          viewBox="0 0 420 296"
          preserveAspectRatio="none"
          focusable="false"
        >
          <path
            d="M 0 52 L 210 154 L 420 52"
            fill="none"
            stroke="#c9a86a"
            strokeOpacity="0.3"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 0 294 L 210 148 L 420 294"
            fill="none"
            stroke="#c9a86a"
            strokeOpacity="0.18"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 13 154 L 13 281 L 407 281 L 407 154"
            fill="none"
            stroke="#e6ca93"
            strokeOpacity="0.2"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="env-address">
          <span className="env-for">For</span>
          <em>{recipient}</em>
        </div>
      </div>
      <div className="env-flap">
        <svg viewBox="0 0 420 172" preserveAspectRatio="none" focusable="false">
          <path
            d="M 1.5 1 L 210 168.5 L 418.5 1"
            fill="none"
            stroke="#e6ca93"
            strokeOpacity="0.5"
            strokeWidth="1.1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 16 10 L 210 160 L 404 10"
            fill="none"
            stroke="#14060b"
            strokeOpacity="0.36"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
      <div className="env-seal">
        <WaxSeal glyph={sealGlyph} className="seal-art" />
      </div>
    </div>
  );
}
