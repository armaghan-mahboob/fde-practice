"use client";

import { useActionState } from "react";
import { submitContactForm } from "@/app/actions/contact";
import { initialContactState } from "@/lib/validation";

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialContactState,
  );

  const errorId = (field: string) => `${field}-error`;

  return (
    <form action={formAction} noValidate aria-label="Contact form">
      <div>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          defaultValue={state.values.name}
          aria-invalid={Boolean(state.errors.name)}
          aria-describedby={state.errors.name ? errorId("name") : undefined}
          disabled={isPending}
        />
        {state.errors.name && (
          <p id={errorId("name")} role="alert">
            {state.errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          defaultValue={state.values.email}
          aria-invalid={Boolean(state.errors.email)}
          aria-describedby={state.errors.email ? errorId("email") : undefined}
          disabled={isPending}
        />
        {state.errors.email && (
          <p id={errorId("email")} role="alert">
            {state.errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="topic">Topic</label>
        <select
          id="topic"
          name="topic"
          defaultValue={state.values.topic}
          aria-invalid={Boolean(state.errors.topic)}
          aria-describedby={state.errors.topic ? errorId("topic") : undefined}
          disabled={isPending}
        >
          <option value="">Select a topic</option>
          <option value="support">Support</option>
          <option value="sales">Sales</option>
          <option value="billing">Billing</option>
        </select>
        {state.errors.topic && (
          <p id={errorId("topic")} role="alert">
            {state.errors.topic}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          defaultValue={state.values.message}
          aria-invalid={Boolean(state.errors.message)}
          aria-describedby={
            state.errors.message ? errorId("message") : undefined
          }
          disabled={isPending}
        />
        {state.errors.message && (
          <p id={errorId("message")} role="alert">
            {state.errors.message}
          </p>
        )}
      </div>

      <button type="submit" disabled={isPending}>
        {isPending ? "Submitting..." : "Send message"}
      </button>

      <div aria-live="polite" role="status">
        {state.status === "success" && state.confirmation && (
          <p>{state.confirmation}</p>
        )}
      </div>
    </form>
  );
}
