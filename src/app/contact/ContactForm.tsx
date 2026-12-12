"use client";

import { site } from "@/config/site";
import { formMessages, useForm } from "@/lib/useForm";

export function ContactForm() {
  const { state, submit, reset } = useForm(site.forms.contact);

  if (state === "sent") {
    return (
      <div className="empty" role="status">
        <p className="empty__title">Thank you, your message is with us</p>
        <p>We'll reply to the address you gave.</p>
        <button type="button" className="textlink" onClick={reset}>Send another message</button>
      </div>
    );
  }

  return (
    <form className="contact__form" noValidate onSubmit={(e) => { e.preventDefault(); submit(e.currentTarget); }}>
      <div className="field">
        <label htmlFor="c-name">Name</label>
        <input id="c-name" name="name" autoComplete="name" required />
        <p className="field__error">Add your name.</p>
      </div>
      <div className="field">
        <label htmlFor="c-email">Email</label>
        <input id="c-email" name="email" type="email" autoComplete="email" inputMode="email" required />
        <p className="field__error">Write it as name@example.com.</p>
      </div>
      <div className="field">
        <label htmlFor="c-topic">Topic</label>
        <select id="c-topic" name="topic" defaultValue="Order">
          <option>Order</option>
          <option>Product question</option>
          <option>Gifting</option>
          <option>Press or wholesale</option>
          <option>Something else</option>
        </select>
        <p className="field__error" />
      </div>
      <div className="field">
        <label htmlFor="c-order">Order number (optional)</label>
        <input id="c-order" name="order" />
        <p className="field__error" />
      </div>
      <div className="field field--wide">
        <label htmlFor="c-msg">Message</label>
        <textarea id="c-msg" name="message" rows={6} required minLength={10} />
        <p className="field__error">Write at least a sentence so we can help.</p>
      </div>
      <button type="submit" className="btn btn--primary" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
      <p className={`form-status form-status--${state} field--wide`} aria-live="polite">
        {state === "error" || state === "not-connected" ? formMessages[state] : ""}
      </p>
    </form>
  );
}
