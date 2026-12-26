"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitContact } from "@/app/actions";
import { initialContactState } from "@/lib/contact";
import { ArrowUpRightIcon } from "./icons";

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContact,
    initialContactState,
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "sent" && state.delivery === "webhook") {
      formRef.current?.reset();
    }
  }, [state]);

  const fieldErrors = state.status === "error" ? state.fieldErrors : {};

  return (
    <form
      ref={formRef}
      action={formAction}
      noValidate
      className="rounded-xl border border-line bg-surface p-6 sm:p-8"
      aria-describedby="contact-form-note"
    >
      <div className="space-y-5">
        {/* Honeypot field hidden from assistive tech and sighted users */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-company">Company</label>
          <input
            id="contact-company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-[11px] tracking-[0.14em] text-muted uppercase"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
            className="mt-2 w-full rounded-lg border border-line bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-faint transition-colors focus:border-accent"
          />
          {fieldErrors.name ? (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 text-xs text-accent"
            >
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-[11px] tracking-[0.14em] text-muted uppercase"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
            className="mt-2 w-full rounded-lg border border-line bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-faint transition-colors focus:border-accent"
          />
          {fieldErrors.email ? (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1.5 text-xs text-accent"
            >
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block font-mono text-[11px] tracking-[0.14em] text-muted uppercase"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            placeholder="Tell me about the role, project, or question."
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={
              fieldErrors.message ? "contact-message-error" : undefined
            }
            className="mt-2 w-full resize-y rounded-lg border border-line bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-faint transition-colors focus:border-accent"
          />
          {fieldErrors.message ? (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-1.5 text-xs text-accent"
            >
              {fieldErrors.message}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-ink transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Sending…" : "Send message"}
        </button>

        <div aria-live="polite" className="min-h-5">
          {state.status === "error" && state.formError ? (
            <p
              role="alert"
              className="rounded-lg border border-accent/40 bg-accent/10 px-3.5 py-2.5 text-xs text-foreground"
            >
              {state.formError}
            </p>
          ) : null}

          {state.status === "sent" && state.delivery === "webhook" ? (
            <p className="rounded-lg border border-accent/40 bg-accent/10 px-3.5 py-2.5 text-xs text-foreground">
              Thanks — your message has been sent.
            </p>
          ) : null}

          {state.status === "sent" && state.delivery === "mailto" ? (
            <div className="rounded-lg border border-accent/40 bg-accent/10 px-3.5 py-3 text-xs leading-relaxed text-foreground">
              <p>
                Your message is validated and ready to send via your email client
                (direct server delivery is not yet configured).
              </p>
              <a
                href={state.href}
                className="mt-2 inline-flex items-center gap-1 font-medium text-accent underline underline-offset-4 hover:opacity-90"
              >
                <span>Open email draft</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          ) : null}
        </div>

        <p
          id="contact-form-note"
          className="font-mono text-[11px] leading-relaxed text-faint"
        >
          I&apos;ll reply directly to the email address you provide.
        </p>
      </div>
    </form>
  );
}
