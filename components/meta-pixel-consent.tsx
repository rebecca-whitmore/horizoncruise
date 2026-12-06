"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  COOKIE_CONSENT_KEY,
  OPEN_COOKIE_SETTINGS_EVENT,
  revokeMetaPixelConsent,
  trackMetaPageView,
} from "@/lib/meta-pixel";
import styles from "@/app/cookie-consent.module.css";

type ConsentChoice = "accepted" | "declined";

export function MetaPixelConsent() {
  const pathname = usePathname();
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const trackedPath = useRef<string | null>(null);

  useEffect(() => {
    const initialiseConsent = window.setTimeout(() => {
      const saved = window.localStorage.getItem(COOKIE_CONSENT_KEY);
      if (saved === "accepted" || saved === "declined") setChoice(saved);
      else setSettingsOpen(true);
    }, 0);

    function openSettings() {
      setSettingsOpen(true);
    }

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
    return () => {
      window.clearTimeout(initialiseConsent);
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
    };
  }, []);

  useEffect(() => {
    if (choice !== "accepted" || trackedPath.current === pathname) return;
    trackMetaPageView();
    trackedPath.current = pathname;
  }, [choice, pathname]);

  function saveChoice(nextChoice: ConsentChoice) {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, nextChoice);
    setChoice(nextChoice);
    setSettingsOpen(false);

    if (nextChoice === "declined") {
      revokeMetaPixelConsent();
      trackedPath.current = null;
    } else {
      window.fbq?.("consent", "grant");
    }

    if (nextChoice === "accepted" && trackedPath.current !== pathname) {
      trackMetaPageView();
      trackedPath.current = pathname;
    }
  }

  if (!settingsOpen) return null;

  return (
    <aside className={styles.banner} aria-labelledby="cookie-heading">
      <div className={styles.copy}>
        <h2 id="cookie-heading">Your privacy choices</h2>
        <p>
          We would like to use Meta advertising cookies to measure visits and waitlist
          signups, and to improve our advertising. They will only load if you accept.
          Read our <Link href="/privacy">privacy notice</Link>.
        </p>
      </div>
      <div className={styles.actions}>
        <button type="button" onClick={() => saveChoice("declined")}>
          Reject non-essential
        </button>
        <button className={styles.accept} type="button" onClick={() => saveChoice("accepted")}>
          Accept advertising cookies
        </button>
      </div>
    </aside>
  );
}

export function CookieSettingsButton() {
  return (
    <button
      className={styles.settingsButton}
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}
    >
      Cookie settings
    </button>
  );
}
