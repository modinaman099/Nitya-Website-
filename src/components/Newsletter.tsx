"use client";

import { useId } from "react";
import { site } from "@/config/site";
import { formMessages, useForm } from "@/lib/useForm";

/** Email sign-up. Posts to site.forms.newsletter; says so plainly when not connected. */
export function Newsletter({ heading = "Letters from the studio", line = "New scents first, once a season." }: { heading?: string; line?: string }) {
  const id = useId();
  const { state, submit } = useForm(site.forms.newsletter);

  return (
    <form
      className="signup"
      noValidate
      onSubmit={(e) => { e.preventDefault(); submit(e.currentTarget); }}
      aria-describedby={`${id}-status`}
    >
      <h2 className="signup__title">{heading}</h2>
      <p className="signup__line">{line}</p>
      <label htmlFor={`${id}-email`} className="signup__label">Email address</label>
      <div className="signup__row">
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" inputMode="email" required placeholder="name@example.com" />
        <button type="submit" className="btn btn--light" disabled={state === "sending"}>
          {state === "sending" ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      <p id={`${id}-status`} className={`form-status form-status--${state}`} aria-live="polite">
        {state === "sent" ? "You're on the list. Look out for the first letter." : state === "error" || state === "not-connected" ? formMessages[state] : ""}
      </p>
    </form>
  );
}
