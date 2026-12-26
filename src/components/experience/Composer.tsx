"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  DAYS,
  MESSAGE_LIMIT,
  SAMPLE_JOURNEY,
  SAMPLE_MESSAGE,
  cleanName,
  dayInfo,
  initialsFor,
  scopeLabel,
} from "@/lib/journey";
import type { GiftScope, JourneyData } from "@/lib/journey";

interface ComposerProps {
  data: JourneyData;
  onSubmit: (data: JourneyData) => void;
  onResetSample: () => void;
}

interface FormState {
  giver: string;
  receiver: string;
  message: string;
  scope: GiftScope;
  day: number;
}

type FormErrors = Partial<Record<"giver" | "receiver" | "message", string>>;

function formFromData(data: JourneyData): FormState {
  return {
    giver: data.giver,
    receiver: data.receiver,
    message: data.message,
    scope: data.scope,
    day: data.day,
  };
}

export default function Composer({ data, onSubmit, onResetSample }: ComposerProps) {
  const [form, setForm] = useState<FormState>(() => formFromData(data));
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    setForm(formFromData(data));
    setErrors({});
  }, [data]);

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (key === "giver" || key === "receiver" || key === "message") {
      setErrors((current) => ({ ...current, [key]: undefined }));
    }
  };

  const initials = initialsFor({
    giver: form.giver,
    receiver: form.receiver,
  });

  const draft: JourneyData = {
    giver: cleanName(form.giver) || "Aarav",
    receiver: cleanName(form.receiver) || "Meera",
    message: form.message.trim() || SAMPLE_MESSAGE,
    scope: form.scope,
    day: form.scope === "single" ? form.day : 1,
    isSample: false,
  };

  const isDraftSample =
    form.giver === SAMPLE_JOURNEY.giver &&
    form.receiver === SAMPLE_JOURNEY.receiver &&
    form.message === SAMPLE_MESSAGE &&
    form.scope === SAMPLE_JOURNEY.scope &&
    form.day === SAMPLE_JOURNEY.day;

  const selectedDay = dayInfo(form.day);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    const giver = cleanName(form.giver);
    const receiver = cleanName(form.receiver);
    const message = form.message.trim();

    if (!giver) nextErrors.giver = "Add the name this gift is signed with.";
    else if (giver.length > 40) nextErrors.giver = "Keep the name under 40 characters.";

    if (!receiver) nextErrors.receiver = "Add the name this gift is for.";
    else if (receiver.length > 40)
      nextErrors.receiver = "Keep the name under 40 characters.";

    if (!message) nextErrors.message = "Write a few words for the glass card.";
    else if (message.length > MESSAGE_LIMIT)
      nextErrors.message = `Keep the note under ${MESSAGE_LIMIT} characters.`;

    setErrors(nextErrors);
    const firstError = (["giver", "receiver", "message"] as const).find(
      (key) => nextErrors[key],
    );
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }

    onSubmit({
      giver,
      receiver,
      message,
      scope: form.scope,
      day: form.scope === "single" ? form.day : 1,
      isSample: isDraftSample,
    });
  };

  const useSample = () => {
    setForm(formFromData(SAMPLE_JOURNEY));
    setErrors({});
    onResetSample();
  };

  return (
    <section className="composer" id="compose" aria-labelledby="composer-heading">
      <div className="composer-glow" aria-hidden="true" />
      <div className="composer-shell">
        <header className="composer-head">
          <p className="composer-kicker micro micro--gold">
            <span className="eyebrow-rule" aria-hidden="true" />
            The atelier
          </p>
          <h2 className="composer-title" id="composer-heading">
            Begin with a <em>name.</em>
          </h2>
          <p className="composer-lede">
            A private gift, made by hand. Tell us who it is for and how much of
            the week belongs to them — the rest unfolds in its own time.
          </p>
        </header>

        <div className="composer-grid">
          <form className="gift-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="field">
                <label className="field-label" htmlFor="giver">
                  From <span>Your name</span>
                </label>
                <input
                  className="field-input"
                  id="giver"
                  name="giver"
                  type="text"
                  value={form.giver}
                  onChange={(event) => setField("giver", event.target.value)}
                  placeholder="Aarav"
                  autoComplete="off"
                  inputMode="text"
                  maxLength={40}
                  aria-invalid={Boolean(errors.giver)}
                  aria-describedby={errors.giver ? "giver-error" : undefined}
                />
                {errors.giver ? (
                  <p className="form-error" id="giver-error" role="alert">
                    {errors.giver}
                  </p>
                ) : null}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="receiver">
                  For <span>Their name</span>
                </label>
                <input
                  className="field-input"
                  id="receiver"
                  name="receiver"
                  type="text"
                  value={form.receiver}
                  onChange={(event) => setField("receiver", event.target.value)}
                  placeholder="Meera"
                  autoComplete="off"
                  inputMode="text"
                  maxLength={40}
                  aria-invalid={Boolean(errors.receiver)}
                  aria-describedby={errors.receiver ? "receiver-error" : undefined}
                />
                {errors.receiver ? (
                  <p className="form-error" id="receiver-error" role="alert">
                    {errors.receiver}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="field">
              <div className="field-label-row">
                <label className="field-label" htmlFor="message">
                  The note <span>Read on the glass card</span>
                </label>
                <span className="field-count" aria-hidden="true">
                  {form.message.length} / {MESSAGE_LIMIT}
                </span>
              </div>
              <textarea
                className="field-input field-textarea"
                id="message"
                name="message"
                rows={6}
                value={form.message}
                onChange={(event) => setField("message", event.target.value)}
                placeholder="Write the thing you would say if you were braver."
                maxLength={MESSAGE_LIMIT}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : "message-hint"}
              />
              {errors.message ? (
                <p className="form-error" id="message-error" role="alert">
                  {errors.message}
                </p>
              ) : (
                <p className="field-hint" id="message-hint">
                  A line break becomes a breath. Up to {MESSAGE_LIMIT} characters.
                </p>
              )}
            </div>

            <fieldset className="form-group">
              <legend className="field-label">The gift</legend>
              <div className="scope-options">
                <label className="scope-option">
                  <input
                    type="radio"
                    name="scope"
                    value="journey"
                    checked={form.scope === "journey"}
                    onChange={() => setField("scope", "journey")}
                  />
                  <span className="scope-mark" aria-hidden="true" />
                  <span className="scope-copy">
                    <span className="scope-title">
                      <span className="scope-num">01—08</span>
                      The full journey
                    </span>
                    <span className="scope-sub">
                      Eight days, one unfolding story.
                    </span>
                  </span>
                </label>
                <label className="scope-option">
                  <input
                    type="radio"
                    name="scope"
                    value="single"
                    checked={form.scope === "single"}
                    onChange={() => setField("scope", "single")}
                  />
                  <span className="scope-mark" aria-hidden="true" />
                  <span className="scope-copy">
                    <span className="scope-title">
                      <span className="scope-num">01 · 02</span>
                      One day, on its own
                    </span>
                    <span className="scope-sub">
                      A single chapter, held on its own.
                    </span>
                  </span>
                </label>
              </div>
            </fieldset>

            {form.scope === "single" ? (
              <fieldset className="day-picker">
                <legend className="field-label">
                  Choose the day <span>Rose, Propose, Chocolate, Teddy, Promise, Hug, Kiss and Valentine are open in this preview</span>
                </legend>
                <div className="day-options">
                  {DAYS.map((day) => {
                    const selected = form.day === day.day;
                    return (
                      <label
                        key={day.day}
                        className={`day-option${selected ? " is-selected" : ""}${
                          day.built ? "" : " is-future"
                        }`}
                      >
                        <input
                          type="radio"
                          name="day"
                          value={day.day}
                          checked={selected}
                          onChange={() => setField("day", day.day)}
                        />
                        <span className="day-option-num">{day.number}</span>
                        <span className="day-option-name">{day.name}</span>
                        <span className="day-option-state">
                          {day.built ? "Open" : "Sealed"}
                        </span>
                      </label>
                    );
                  })}
                </div>
                {!selectedDay.built ? (
                  <p className="field-hint" role="status">
                    {selectedDay.name} Day is still sealed. Previews of it show
                    its sealed cover, exactly as a future day would arrive.
                  </p>
                ) : null}
              </fieldset>
            ) : null}

            <div className="photo-slot">
              <div className="photo-slot-frame" aria-hidden="true">
                <span className="photo-slot-light" />
                <span className="photo-slot-initials">
                  <em>{initials.first}</em>
                  <i>&amp;</i>
                  <em>{initials.second}</em>
                </span>
              </div>
              <div className="photo-slot-copy">
                <p className="field-label">
                  A photograph <span>Optional</span>
                </p>
                <p>
                  The gold frame is already complete with your initials. A
                  photograph can be set into it by hand when the gift is
                  prepared.
                </p>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn--gold btn--wide">
                Preview this gift
              </button>
              <button type="button" className="link-quiet" onClick={useSample}>
                Use the sample journey
              </button>
            </div>
            <p className="form-note micro micro--dim">
              This is a preview only. No link is created and nothing leaves this
              page.
            </p>
          </form>

          <aside className="gift-preview" aria-label="Live gift preview">
            <div className="preview-head">
              <span className="micro micro--gold">Gift preview</span>
              <span className="micro micro--dim">
                {isDraftSample ? "Sample" : "Your draft"}
              </span>
            </div>
            <div className="preview-for">
              <span className="micro micro--dim">For</span>
              <p className="preview-name">
                <em>{cleanName(form.receiver) || "Her name"}</em>
              </p>
            </div>
            <span className="hairline" aria-hidden="true" />
            <dl className="preview-meta">
              <div>
                <dt>From</dt>
                <dd>{cleanName(form.giver) || "Your name"}</dd>
              </div>
              <div>
                <dt>Gift</dt>
                <dd>{scopeLabel(draft)}</dd>
              </div>
              <div>
                <dt>Chapter</dt>
                <dd>{draft.scope === "journey" ? "Eight days" : draft.day === 1 ? "Gather" : selectedDay.chapter}</dd>
              </div>
            </dl>
            <blockquote className="preview-message">
              <p>{form.message.trim() || "Your words will rest here, behind glass."}</p>
            </blockquote>
            <div className="preview-foot">
              <div className="preview-frame" aria-hidden="true">
                <span>{initials.first}</span>
                <i>&amp;</i>
                <span>{initials.second}</span>
              </div>
              <p>
                Signed <em>{cleanName(form.giver) || "with love"}</em>
              </p>
            </div>
            <p className="preview-stamp micro micro--dim" aria-hidden="true">
              AquiraCraft · private preview
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
