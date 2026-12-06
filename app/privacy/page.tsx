import type { Metadata } from "next";
import Link from "next/link";
import styles from "./privacy.module.css";

export const metadata: Metadata = {
  title: "Privacy Notice | Horizon Cruise",
  description: "How Horizon Cruise collects and uses personal information.",
};

export default function PrivacyPage() {
  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <Link className={styles.backLink} href="/">← Horizon Cruise</Link>

        <article className={styles.notice}>
          <header>
            <p className={styles.eyebrow}>Your information</p>
            <h1>Privacy notice</h1>
            <p className={styles.updated}>Last updated: 6 December 2026</p>
          </header>

          <section>
            <h2>Who we are</h2>
            <p>
              Horizon Cruise is responsible for the personal information described in
              this notice. If you have a privacy question or would like to exercise one
              of your rights, email us at{" "}
              <a href="mailto:contact@horizoncruise.co.uk">contact@horizoncruise.co.uk</a>.
            </p>
          </section>

          <section>
            <h2>Information we collect</h2>
            <p>
              If you join the Horizon Cruise email list, we collect the email address
              you provide. We also keep a record of when and how you signed up and the
              consent wording shown to you at that time.
            </p>
            <p>
              Our website and hosting services may also process limited technical
              information needed to operate and protect the site, such as request logs,
              device or browser information and security data.
            </p>
          </section>

          <section>
            <h2>How we use your information</h2>
            <p>We use your email address to send you:</p>
            <ul>
              <li>inspiring cruise ideas and travel content;</li>
              <li>selected cruise offers and sailings worth knowing about; and</li>
              <li>news and updates from Horizon Cruise.</li>
            </ul>
            <p>
              We rely on your consent to send these emails. You can withdraw that
              consent at any time by using the unsubscribe link in an email or by
              contacting us. Withdrawing consent does not affect anything we did before
              you withdrew it.
            </p>
          </section>

          <section>
            <h2>Who we share information with</h2>
            <p>
              We do not sell your personal information. We may use trusted service
              providers to host our website, securely store subscriber details and send
              emails on our behalf. They may only process the information for the
              services they provide to Horizon Cruise and under appropriate safeguards.
            </p>
            <p>
              We may also disclose information where required by law or where reasonably
              necessary to protect our legal rights or the security of our services.
            </p>
          </section>

          <section>
            <h2>International processing</h2>
            <p>
              Some technology providers may process information outside the UK. Where
              this happens, we will use providers that put appropriate legal safeguards
              in place for the transfer and protection of personal information.
            </p>
          </section>

          <section>
            <h2>Advertising cookies and the Meta Pixel</h2>
            <p>
              If you accept advertising cookies, we use the Meta Pixel supplied by Meta
              Platforms to measure visits to our website and successful waitlist signups,
              understand the effectiveness of our advertising and help us improve future
              campaigns. Meta may receive information such as the page visited, browser
              and device information, IP address and identifiers stored by its cookies.
              We do not send your waitlist email address to Meta through the Pixel.
            </p>
            <p>
              The Meta Pixel does not load unless you accept advertising cookies. You can
              reject them or change your choice at any time using “Cookie settings” in
              the website footer.
            </p>
          </section>

          <section>
            <h2>How long we keep it</h2>
            <p>
              We keep your subscriber information while you remain signed up. If you
              unsubscribe, we may retain the minimum information needed to record and
              respect that choice and to meet our legal obligations. We periodically
              review the information we hold and remove it when it is no longer needed.
            </p>
          </section>

          <section>
            <h2>Your rights</h2>
            <p>
              Depending on the circumstances, you may have the right to ask for a copy
              of your personal information, to correct or delete it, to restrict its use
              or to receive it in a portable format. You can withdraw your consent and
              object to direct marketing at any time.
            </p>
            <p>
              Contact us at{" "}
              <a href="mailto:contact@horizoncruise.co.uk">contact@horizoncruise.co.uk</a>
              {" "}to make a request. You also have the right to complain to the UK
              Information Commissioner’s Office at{" "}
              <a href="https://ico.org.uk/make-a-complaint/" rel="noreferrer">
                ico.org.uk/make-a-complaint
              </a>.
            </p>
          </section>

          <section>
            <h2>Changes to this notice</h2>
            <p>
              We may update this notice when our services or the way we use information
              changes. The latest version will always appear on this page with its
              updated date.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
