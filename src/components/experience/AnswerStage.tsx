"use client";

import { useState } from "react";
import type { JourneyData } from "@/lib/journey";
import { firstName } from "@/lib/journey";

type Answer = "yes" | "time" | null;

interface AnswerStageProps {
  data: JourneyData;
}

const RESPONSES: Record<Exclude<Answer, null>, { line: string; note: string }> = {
  yes: {
    line: "Then it's you.",
    note: "Every ordinary after — gladly. Keep this answer; it is yours to hold, or to change.",
  },
  time: {
    line: "Then let it wait.",
    note: "I'm not going anywhere. Take all the time you need, and keep the question close.",
  },
};

export default function AnswerStage({ data }: AnswerStageProps) {
  const [answer, setAnswer] = useState<Answer>(null);
  const response = answer ? RESPONSES[answer] : null;

  return (
    <section
      className="answer-section"
      data-answer={answer ?? "open"}
      data-stage="answer"
      aria-labelledby="answer-heading"
    >
      <div className="answer-glow" aria-hidden="true" />
      <div className="answer-veil" aria-hidden="true" />
      <span className="answer-side answer-side--left micro micro--dim" aria-hidden="true">
        No timer
      </span>
      <span className="answer-side answer-side--right micro micro--dim" aria-hidden="true">
        No wrong answer
      </span>

      <div className="answer-inner">
        <p className="answer-kicker micro micro--gold">
          <span className="eyebrow-rule" aria-hidden="true" />
          08 February · The answer
          <span className="eyebrow-rule" aria-hidden="true" />
        </p>

        <h2 className="answer-title" id="answer-heading">
          Will you be <em>mine?</em>
        </h2>
        <p className="answer-lede">
          There is no timer here, and no wrong answer. Take the page at your own
          pace — the rest of the day can wait.
        </p>

        <div className="answer-choices" role="group" aria-label="Choose an answer">
          <button
            type="button"
            className={`vow-choice${answer === "yes" ? " is-chosen" : ""}`}
            aria-pressed={answer === "yes"}
            onClick={() => setAnswer("yes")}
          >
            <span className="vow-index" aria-hidden="true">
              i
            </span>
            <span className="vow-copy">
              <span className="vow-title">Yes, always.</span>
              <span className="vow-sub">Every ordinary after.</span>
            </span>
            <span className="vow-mark" aria-hidden="true" />
          </button>

          <button
            type="button"
            className={`vow-choice${answer === "time" ? " is-chosen" : ""}`}
            aria-pressed={answer === "time"}
            onClick={() => setAnswer("time")}
          >
            <span className="vow-index" aria-hidden="true">
              ii
            </span>
            <span className="vow-copy">
              <span className="vow-title">Not yet.</span>
              <span className="vow-sub">Let me sit with this.</span>
            </span>
            <span className="vow-mark" aria-hidden="true" />
          </button>
        </div>

        <div className="answer-response" aria-live="polite">
          {response ? (
            <>
              <span className="answer-response-mark" aria-hidden="true" />
              <p className="answer-response-line">{response.line}</p>
              <p className="answer-response-note">{response.note}</p>
            </>
          ) : (
            <p className="answer-response-quiet">
              Both answers are kept with care. Nothing changes until you say so.
            </p>
          )}
        </div>

        <div className="answer-actions">
          {answer ? (
            <a className="btn btn--gold answer-continue" href="#propose-message">
              Continue to the letter
            </a>
          ) : null}
          <a
            className="link-quiet answer-skip"
            href="#propose-message"
            aria-label={`Read the letter for ${firstName(data.receiver)} first`}
          >
            Read the letter first
          </a>
        </div>
      </div>
    </section>
  );
}
