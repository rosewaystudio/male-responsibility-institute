"use client";

import { useActionState } from "react";
import { submitInquiry, type FormState } from "@/app/actions";
import { roleOptions, serviceOptions, startOptions } from "@/lib/content";

const initialState: FormState = { status: "idle" };

export default function BookingForm() {
  const [state, formAction, pending] = useActionState(submitInquiry, initialState);
  const errors = state.fieldErrors ?? {};
  const sent = state.status === "success";

  const invalid = (key: keyof typeof errors) => ({
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });
  const error = (key: keyof typeof errors) =>
    errors[key] ? <p id={`${key}-error`} className="field-error">{errors[key]}</p> : null;

  return (
    <form className="inq" action={formAction} noValidate>
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="inq-website">Leave this field empty</label>
        <input id="inq-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="row2">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" type="text" placeholder="First & last" autoComplete="name" required {...invalid("name")} />
          {error("name")}
        </div>
        <div className="field">
          <label htmlFor="role">Your role</label>
          <select id="role" name="role" defaultValue="">
            <option value="" disabled>Choose one…</option>
            {roleOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="organization">School or district</label>
        <input id="organization" name="organization" type="text" placeholder="School name, city"
          autoComplete="organization" required {...invalid("organization")} />
        {error("organization")}
      </div>

      <div className="row2">
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="you@school.org" autoComplete="email" required {...invalid("email")} />
          {error("email")}
        </div>
        <div className="field">
          <label htmlFor="phone">Phone (optional)</label>
          <input id="phone" name="phone" type="tel" placeholder="(313) 000 · 0000" autoComplete="tel" />
        </div>
      </div>

      <div className="row2">
        <div className="field">
          <label htmlFor="grades">Grade levels</label>
          <input id="grades" name="grades" type="text" placeholder="e.g. 6–8" />
        </div>
        <div className="field">
          <label htmlFor="students">Students to support</label>
          <input id="students" name="students" type="text" inputMode="numeric" placeholder="About how many?" />
        </div>
      </div>

      <fieldset className="svc">
        <legend>Interested in</legend>
        <div className="svc-grid">
          {serviceOptions.map((option) => (
            <label key={option} className="svc-item">
              <input type="checkbox" name="services" value={option} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <label htmlFor="start">When would you like to start?</label>
        <select id="start" name="start" defaultValue="">
          <option value="" disabled>Choose one…</option>
          {startOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="message">Anything else we should know?</label>
        <textarea id="message" name="message" rows={3} placeholder="The challenges you're seeing, schedules, budget…" />
      </div>

      <button className={`btn submit${sent ? " is-sent" : ""}`} type="submit" disabled={pending || sent}>
        <span>{sent ? "Request Received" : pending ? "Sending…" : "Send Request"}</span>
        <span className="arr" aria-hidden="true">→</span>
      </button>

      <p className={`form-status${state.status === "error" ? " is-error" : ""}`} role="status" aria-live="polite">
        {state.message}
      </p>
    </form>
  );
}
