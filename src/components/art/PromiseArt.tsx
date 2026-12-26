"use client";

import type { CSSProperties } from "react";

interface CairnMarkProps {
  className?: string;
  style?: CSSProperties;
}

/*
 * A hand-drawn cairn mark: five stacked stones and a kept flame, in a single
 * thin gold stroke. No fills heavier than a breath of gold wash, so the mark
 * reads as an engraving rather than an icon.
 */
export function CairnMark({ className, style }: CairnMarkProps) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 80 100"
      fill="none"
      focusable="false"
      aria-hidden="true"
    >
      <path
        d="M11 86 C6 86 4 82 6 78 C9 73 20 71 30 71 C42 71 52 73 56 78 C58 82 56 86 51 86 Z"
        fill="rgba(201,168,106,0.06)"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M17 70 C13 70 11 67 13 63 C16 59 25 57 34 57 C44 57 53 59 56 63 C58 67 55 70 51 70 Z"
        fill="rgba(201,168,106,0.05)"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M23 56 C20 56 18 53 20 50 C23 47 30 45 38 45 C47 45 54 47 56 50 C58 53 55 56 52 56 Z"
        fill="rgba(201,168,106,0.045)"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M29 44 C27 44 25 42 27 39 C29 37 34 35 40 35 C47 35 52 37 54 39 C56 42 54 44 51 44 Z"
        fill="rgba(201,168,106,0.04)"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M34 34 C32 34 31 32 33 30 C35 28 39 27 44 27 C49 27 53 28 55 30 C57 32 55 34 53 34 Z"
        fill="rgba(201,168,106,0.035)"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M41 24 C39 19 43 15 41 9 C46 14 47 19 44 24"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="42" cy="9" r="1.4" fill="currentColor" />
    </svg>
  );
}
