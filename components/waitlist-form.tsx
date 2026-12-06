"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import styles from "@/app/landing.module.css";

type SubmissionState = "idle" | "submitting" | "success" | "error";

export function WaitlistForm() {
  const [state, setState] = useState<SubmissionState>("idle");
  const [message, setMessage] = useState("");

  async function submitWaitlist(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setState("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          website: data.get("website"),
          source: "landing-page",
        }),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) throw new Error(result.message || "We could not add you right now.");

      form.reset();
      setState("success");
      setMessage("You’re on the Horizon list. Watch your inbox for what comes next.");
    } catch (error) {
      setState("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "We could not add you right now. Please try again shortly.",
      );
    }
  }

  return (
    <form className={styles.waitlistForm} onSubmit={submitWaitlist} noValidate>
      <div className={styles.formFields}>
        <label htmlFor="waitlist-email">Email address</label>
        <div className={styles.inputRow}>
          <input
            id="waitlist-email"
            name="email"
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
        <input id="waitlist-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p className={styles.consent} id="waitlist-consent">
        Inspiring cruise ideas, selected offers and Horizon Cruise news, sent by email.
        Unsubscribe at any time. Read our <Link href="/privacy">privacy notice</Link>.
      </p>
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
