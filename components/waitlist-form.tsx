"use client";

import { FormEvent, useRef, useState } from "react";
import { Forminit } from "forminit";
import { trackMetaLead } from "@/lib/meta-pixel";
import styles from "@/app/landing.module.css";

type SubmissionState = "idle" | "submitting" | "success" | "error";

// Forminit form: inputs are named fi-{type}-{name}. Rules: https://forminit.com/setup.md
const FORM_ID = "tdmnuzajtc2";
const FIELD_ERRORS: Record<string, string> = {
  "sender.email": "Please enter a valid email address.",
};

function errorText(error?: { error?: string; fieldName?: string; message?: string }): string {
  const field = error?.fieldName ?? /['"]([^'"]+)['"]/.exec(error?.message ?? "")?.[1];
  if (field && FIELD_ERRORS[field]) return FIELD_ERRORS[field];
  if (error?.error === "TOO_MANY_REQUESTS") {
    return "Please wait a few seconds and try again.";
  }
  return "We could not add you right now. Please try again shortly.";
}

const forminit = new Forminit();

export function WaitlistForm() {
  const sendingRef = useRef(false);
  const [state, setState] = useState<SubmissionState>("idle");
  const [message, setMessage] = useState("");

  async function submitWaitlist(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;

    const form = event.currentTarget;
    const emailInput = form.elements.namedItem("fi-sender-email") as HTMLInputElement | null;

    if (!emailInput?.validity.valid) {
      setState("error");
      setMessage("Please enter a valid email address.");
      emailInput?.focus();
      return;
    }

    const data = new FormData(form);

    sendingRef.current = true;
    setState("submitting");
    setMessage("");

    try {
      const { data: result, error } = await forminit.submit(FORM_ID, data);
      if (error || typeof result?.hashId !== "string") {
        console.error("Forminit:", error ?? result);
        setState("error");
        setMessage(errorText(error));
        return;
      }

      form.reset();
      trackMetaLead();
      setState("success");
      setMessage("You’re on the Horizon list. Watch your inbox for what comes next.");
    } catch (error) {
      console.error("Forminit:", error);
      setState("error");
      setMessage("We could not add you right now. Please try again shortly.");
    } finally {
      sendingRef.current = false;
      setState((current) => (current === "submitting" ? "idle" : current));
    }
  }

  return (
    <form className={styles.waitlistForm} onSubmit={submitWaitlist} noValidate>
      <div className={styles.formFields}>
        <label htmlFor="waitlist-email">Email address</label>
        <div className={styles.inputRow}>
          <input
            id="waitlist-email"
            name="fi-sender-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            aria-describedby="waitlist-consent waitlist-status"
          />
          <button type="submit" disabled={state === "submitting"}>
            {state === "submitting" ? "Joining…" : "Keep me inspired"}
          </button>
        </div>
      </div>

      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="waitlist-website">Website</label>
        <input id="waitlist-website" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.consent} id="waitlist-consent">
        <p className={styles.consentLead}>
          Inspiring cruise ideas, selected offers and Horizon Cruise news, sent by email.
        </p>
        <p className={styles.consentFine}>
          Unsubscribe at any time.
        </p>
      </div>
      <p
        className={`${styles.formStatus} ${state === "error" ? styles.formError : ""}`}
        id="waitlist-status"
        role="status"
        aria-live="polite"
      >
        {message}
      </p>
    </form>
  );
}
