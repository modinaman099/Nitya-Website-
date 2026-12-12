"use client";

import { useState } from "react";

export type FormState = "idle" | "sending" | "sent" | "error" | "not-connected";

/**
 * Posts a form to a Formspree-style endpoint (src/config/site.ts → forms).
 * With no endpoint configured it reports "not-connected" and never fakes success.
 */
export function useForm(endpoint: string) {
  const [state, setState] = useState<FormState>("idle");

  async function submit(form: HTMLFormElement): Promise<boolean> {
    // Native validation first; focus the first invalid field.
    if (!form.checkValidity()) {
      const first = form.querySelector<HTMLElement>("input:invalid, textarea:invalid, select:invalid");
      form.querySelectorAll<HTMLInputElement>("input, textarea, select").forEach((el) =>
        el.setAttribute("aria-invalid", String(!el.checkValidity())),
      );
      first?.focus();
      return false;
    }
    form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
    if (!endpoint) {
      setState("not-connected");
      return false;
    }
    setState("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      setState(res.ok ? "sent" : "error");
      if (res.ok) form.reset();
      return res.ok;
    } catch {
      setState("error");
      return false;
    }
  }

  return { state, submit, reset: () => setState("idle") };
}

export const formMessages: Record<Exclude<FormState, "idle" | "sending">, string> = {
  sent: "",
  error: "That didn't go through. Check your connection and try again in a minute.",
  "not-connected": "Nothing was sent: this form isn't connected yet. Add your form endpoint in src/config/site.ts.",
};
