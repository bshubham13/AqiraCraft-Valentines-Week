"use client";

import { useEffect, useRef } from "react";
import Envelope from "@/components/art/Envelope";
import type { DayInfo } from "@/lib/journey";

interface SealedDayOverlayProps {
  day: DayInfo;
  receiver: string;
  onClose: () => void;
}

export function SealedDayOverlay({ day, receiver, onClose }: SealedDayOverlayProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const root = rootRef.current;
      if (!root) return;
      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previous?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="sealed-overlay"
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sealed-overlay-title"
      aria-describedby="sealed-overlay-note"
    >
      <div className="sealed-overlay-bg" aria-hidden="true" />

      <div className="sealed-overlay-bar">
        <p className="micro micro--gold">A sealed chapter</p>
        <button
          type="button"
          className="overlay-close"
          ref={closeRef}
          onClick={onClose}
          aria-label="Close sealed day preview"
        >
          <span>Close</span>
          <span className="overlay-close-mark" aria-hidden="true" />
        </button>
      </div>

      <div className="sealed-overlay-stage">
        <p className="overlay-date micro micro--dim">
          {day.date} · Day {day.number}
        </p>
        <h2 className="overlay-title" id="sealed-overlay-title">
          <em>{day.name}</em>
        </h2>
        <div className="overlay-envelope" aria-hidden="true">
          <Envelope recipient={receiver} sealGlyph={day.number} />
        </div>
        <div className="overlay-copy">
          <p className="overlay-lead">
            Still <em>sealed.</em>
          </p>
          <p className="overlay-note" id="sealed-overlay-note">
            Every day has its own pages, kept closed until its own moment. In
            this preview, Rose, Propose, Chocolate, Teddy, Promise, Hug, Kiss and Valentine
            Days are open.
          </p>
        </div>
        <button type="button" className="btn btn--ghost" onClick={onClose}>
          Back to the week
        </button>
      </div>

      <p className="sealed-overlay-foot micro micro--dim" aria-hidden="true">
        Valentine Week · {day.number} / 08
      </p>
    </div>
  );
}

interface FutureDayProps {
  day: DayInfo;
  receiver: string;
  giver: string;
  onSeeRoseSample: () => void;
  onEdit: () => void;
}

export function FutureDay({
  day,
  receiver,
  giver,
  onSeeRoseSample,
  onEdit,
}: FutureDayProps) {
  return (
    <main id="top" className="future-screen" aria-labelledby="future-title">
      <div className="future-veil" aria-hidden="true" />

      <span className="sealed-corner sealed-corner--tl micro micro--dim" aria-hidden="true">
        Sealed cover
      </span>
      <span className="sealed-corner sealed-corner--tr micro micro--dim" aria-hidden="true">
        {day.number} / 08
      </span>
      <span className="sealed-corner sealed-corner--bl micro micro--dim" aria-hidden="true">
        {day.date}
      </span>
      <span className="sealed-corner sealed-corner--br micro micro--dim" aria-hidden="true">
        One of one
      </span>

      <div className="future-inner">
        <p className="future-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          {day.date} · Day {day.number}
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>
        <h1 className="future-title" id="future-title">
          Still <em>sealed.</em>
        </h1>

        <div className="future-word" aria-hidden="true">
          {day.name}
        </div>
        <div className="future-envelope" aria-hidden="true">
          <Envelope recipient={receiver} sealGlyph={day.number} />
        </div>

        <p className="future-copy">
          A single day, kept under wax. This is how <em>{day.name} Day</em>{" "}
          arrives — closed, quiet, complete in itself. In this preview, Rose,
          Propose, Chocolate, Teddy, Promise, Hug, Kiss and Valentine Days are open.
        </p>
        <p className="future-from micro micro--dim">
          For {receiver} · from {giver}
        </p>

        <div className="future-actions">
          <button type="button" className="btn btn--gold" onClick={onSeeRoseSample}>
            See the sample journey
          </button>
          <button type="button" className="link-quiet" onClick={onEdit}>
            Edit the gift
          </button>
        </div>
      </div>
    </main>
  );
}
