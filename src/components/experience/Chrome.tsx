"use client";

import { DAYS, dayInfo } from "@/lib/journey";

interface ChromeProps {
  activeDay: number;
  onSelectDay: (day: number) => void;
  onCompose: () => void;
  overlayOpen: boolean;
}

export default function Chrome({
  activeDay,
  onSelectDay,
  onCompose,
  overlayOpen,
}: ChromeProps) {
  const active = dayInfo(activeDay);
  const pad = String(active.day).padStart(2, "0");

  return (
    <>
      <header className="chrome">
        <div className="progress-track" aria-hidden="true">
          <span className="progress-bar" />
        </div>
        <div className="chrome-bar">
          <a
            className="chrome-brand"
            href="#top"
            aria-label="AquiraCraft, back to the beginning"
            onClick={(event) => {
              event.preventDefault();
              window.dispatchEvent(new CustomEvent("aquira:top"));
            }}
          >
            AQUIRACRAFT
          </a>
          <p className="chrome-corner" aria-live="polite">
            VALENTINE WEEK — {pad}/08
          </p>
          <button
            type="button"
            className="chrome-compose"
            onClick={onCompose}
            aria-label="Compose your own Valentine Week gift"
          >
            <span>Compose</span>
          </button>
        </div>
      </header>

      <nav className="day-rail" aria-label="Valentine Week, eight days">
        {DAYS.map((day) => {
          const isActive = day.day === active.day;
          const sealed = !day.built;
          return (
            <button
              key={day.day}
              type="button"
              className="day-btn"
              aria-current={isActive ? "true" : undefined}
              aria-label={`${day.name} Day, ${day.date}${sealed ? ", sealed" : ""}`}
              aria-haspopup={sealed ? "dialog" : undefined}
              aria-expanded={sealed && overlayOpen && isActive ? true : undefined}
              onClick={() => onSelectDay(day.day)}
            >
              {day.number}
            </button>
          );
        })}
      </nav>
    </>
  );
}
