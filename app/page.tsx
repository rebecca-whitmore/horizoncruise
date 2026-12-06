import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import heroFallback from "@/lib/images/alaska-cruise-ship.webp";
import icon from "@/app/icon.png";
import { LandingHeroMedia } from "@/components/landing-hero-media";
import { WaitlistForm } from "@/components/waitlist-form";
import { CookieSettingsButton } from "@/components/meta-pixel-consent";
import styles from "./landing.module.css";

export const metadata: Metadata = {
  title: "Horizon Cruise | Cruise inspiration is coming",
  description:
    "Join Horizon Cruise for inspiring cruise ideas, standout sailings and selected offers worth knowing about.",
};

export default function Home() {
  return (
    <main className={styles.page}>
      <LandingHeroMedia fallbackSrc={heroFallback.src} videoUrl="/videos/ship-wake.mp4" />
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.texture} aria-hidden="true" />

      <header className={styles.header}>
        <a className={styles.brand} href="#main-content" aria-label="Horizon Cruise home">
          <Image src={icon} alt="" width={38} height={38} priority />
          <span>Horizon Cruise</span>
        </a>
        <a className={styles.contactLink} href="mailto:contact@horizoncruise.co.uk">
          contact@horizoncruise.co.uk
        </a>
      </header>

      <section className={styles.hero} id="main-content">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>A new way to be inspired by cruise</p>
          <h1>Ready to chase the horizon?</h1>
          <p className={styles.introduction}>
            Be first to discover inspiring cruise ideas, standout sailings and
            selected offers worth knowing about. Carefully selected by Horizon Cruise.
          </p>
          <WaitlistForm />
        </div>

        <div className={styles.reasons} aria-label="What to expect from Horizon Cruise">
          <p><span>01</span> Inspiring cruise ideas</p>
          <p><span>02</span> Sailings worth knowing about</p>
          <p><span>03</span> A fresh view of what’s possible</p>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Horizon Cruise</p>
        <div className={styles.footerLinks}>
          <Link href="/privacy">Privacy notice</Link>
          <CookieSettingsButton />
          <p>Explore the world by land and sea.</p>
        </div>
      </footer>
    </main>
  );
}
