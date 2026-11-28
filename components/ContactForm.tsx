"use client";

import { useActionState } from "react";
import { ArrowRight, CheckCircle } from "@phosphor-icons/react";
import { submitContact, type ContactState } from "@/app/actions/contact";

const initialState: ContactState = {
  ok: false,
  message: "",
};

const inputClasses =
  "focus-ring w-full rounded-lg border-2 border-border-strong bg-background px-4 py-3 text-sm font-medium text-foreground placeholder:text-muted transition-colors hover:border-foreground/60 focus:border-accent";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState,
  );

  if (state.ok) {
    return (
      <div
        className="solid-surface rounded-xl border-2 border-border-strong bg-surface p-8"
        role="status"
      >
        <div className="flex items-center gap-3">
          <CheckCircle
            size={24}
            weight="bold"
            className="text-accent"
            aria-hidden
          />
          <p className="font-display text-xl font-bold tracking-tight">
            Message received
          </p>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="solid-surface space-y-5 rounded-xl border-2 border-border bg-surface p-6 sm:p-8"
      noValidate
    >
      {state.message && !state.ok ? (
        <div
          className="rounded-lg border-2 border-red-600/60 bg-red-600/10 px-4 py-3 text-sm font-semibold text-red-700 dark:text-red-400"
          role="alert"
        >
          {state.message}
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="name"
            className="text-sm font-semibold text-foreground"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className={inputClasses}
            placeholder="Your full name"
            aria-invalid={Boolean(state.fieldErrors?.name)}
            aria-describedby={state.fieldErrors?.name ? "name-error" : undefined}
          />
          {state.fieldErrors?.name ? (
            <p
              id="name-error"
              className="text-xs font-semibold text-red-700 dark:text-red-400"
            >
              {state.fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="email"
            className="text-sm font-semibold text-foreground"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={inputClasses}
            placeholder="you@company.com"
            aria-invalid={Boolean(state.fieldErrors?.email)}
            aria-describedby={
              state.fieldErrors?.email ? "email-error" : undefined
            }
          />
          {state.fieldErrors?.email ? (
            <p
              id="email-error"
              className="text-xs font-semibold text-red-700 dark:text-red-400"
            >
              {state.fieldErrors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="company"
          className="text-sm font-semibold text-foreground"
        >
          Organization <span className="font-normal text-muted">(optional)</span>
        </label>
        <input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          className={inputClasses}
          placeholder="Company or public institution"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="message"
          className="text-sm font-semibold text-foreground"
        >
          Project details
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={`${inputClasses} resize-y`}
          placeholder="Share scope, timeline, or technical goals."
          aria-invalid={Boolean(state.fieldErrors?.message)}
          aria-describedby={
            state.fieldErrors?.message ? "message-error" : "message-hint"
          }
        />
        {state.fieldErrors?.message ? (
          <p
            id="message-error"
            className="text-xs font-semibold text-red-700 dark:text-red-400"
          >
            {state.fieldErrors.message}
          </p>
        ) : (
          <p id="message-hint" className="text-xs text-muted">
            We typically reply within one business day.
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="focus-ring solid-surface inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-foreground bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        <span>{pending ? "Sending..." : "Send message"}</span>
        <ArrowRight size={16} weight="bold" aria-hidden />
      </button>
    </form>
  );
}
