import React from 'react';
import { AppRoute } from '../components/SiteLayout';

interface PrivacyPolicyPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  const contactEmail = 'eoxystudio@gmail.com';

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <header className="space-y-3 border-b border-white/10 pb-8">
        <p className="text-xs font-semibold text-[#f59e0b]">Legal &amp; Transparency</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#f7f3eb]">
          Privacy Policy
        </h1>
        <p className="text-xs text-[#9c9286]">
          Effective Date: November 29, 2026 · Applies to Rolex Empire (Web Version 1.0)
        </p>
      </header>

      <div className="space-y-7 text-sm sm:text-base text-[#cfc6ba] leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#f7f3eb]">
            1. Overview &amp; Information We Collect
          </h2>
          <p>
            Rolex Empire is a browser-based simulation game that can be played without creating an
            account. We do not collect, sell, or store personal registration profiles on remote
            application servers in Version 1.0.
          </p>
          <p>
            If you reach out through our Contact page or email us directly, the details you share
            (such as your name, email address, and message) are used solely to respond to your
            support, feedback, or privacy inquiry.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#f7f3eb]">
            2. Local Browser Storage (localStorage &amp; IndexedDB)
          </h2>
          <p>
            To preserve your game progress and business statistics directly on your own device
            without requiring an account, Rolex Empire uses two standard browser storage mechanisms:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-sm text-[#bfb5a8]">
            <li>
              <strong>
                <code>localStorage</code> (key <code>rolex_empire_save_v1</code>):
              </strong>{' '}
              Stores a lightweight snapshot of your UGX cash balance, lifetime earnings, XP and
              level, shift count, completed order total, satisfaction rating, purchased stall
              upgrade ranks, Assistant Chef Juma status, best shift profit, and audio mute setting.
            </li>
            <li>
              <strong>
                <code>IndexedDB</code> (database <code>rolex_empire_db</code>):
              </strong>{' '}
              Stores structured gameplay history locally across four object stores &mdash;{' '}
              <code>profile</code> (career state), <code>shift_history</code> (per-shift sales,
              tips, expenses, and net profit summaries), <code>order_ledger</code> (individual Rolex
              orders served or missed), and <code>upgrade_log</code> (stall equipment and staff
              purchase timestamps) &mdash; so the Owner&apos;s Ledger page can display your career
              analytics.
            </li>
          </ul>
          <p>
            All save data stays strictly inside your own browser on your device and is never
            uploaded to external servers. You can export a JSON/CSV backup or clear your local career
            data at any time using the in-game Upgrades panel (&ldquo;Reset Career Progress&rdquo;),
            the Owner&apos;s Ledger (&ldquo;Data &amp; Upgrades&rdquo;), or your browser&apos;s site
            storage settings.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#f7f3eb]">
            3. Advertising &amp; Google AdSense Cookies
          </h2>
          <p>
            To support free access to Rolex Empire, informational pages on this website are
            structured to display advertisements served by Google AdSense once enabled and approved.
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-sm text-[#bfb5a8]">
            <li>
              Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s
              prior visits to this website or other websites on the internet.
            </li>
            <li>
              Google&apos;s use of advertising cookies enables it and its partners to serve ads to
              visitors based on their visit to this site and/or other sites on the internet.
            </li>
            <li>
              Users may opt out of personalized advertising by visiting{' '}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#fcdc04] underline underline-offset-4"
              >
                Google Ads Settings
              </a>{' '}
              or opt out of a third-party vendor&apos;s use of cookies for personalized advertising
              by visiting{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#fcdc04] underline underline-offset-4"
              >
                aboutads.info
              </a>
              .
            </li>
          </ul>
          <p>
            Advertisements are kept strictly on informational pages and are never placed over active
            3D gameplay controls.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#f7f3eb]">
            4. Hosting Logs &amp; Security
          </h2>
          <p>
            Our static web hosting provider (Vercel) may process standard technical request metadata
            (such as IP address, browser user agent, and requested URL path) transiently in server
            logs for network delivery, uptime monitoring, and abuse prevention.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#f7f3eb]">
            5. Children&apos;s Privacy
          </h2>
          <p>
            Rolex Empire does not knowingly collect personally identifiable information from children
            under the age of 13. If you believe a child has submitted personal information via our
            contact channels, please notify us immediately so we can delete it.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#f7f3eb]">
            6. Contact &amp; Policy Updates
          </h2>
          <p>
            We may update this Privacy Policy as new features or optional cloud services are
            introduced in future versions. Any updates will be posted on this page with an updated
            effective date. For privacy questions, email{' '}
            <a
              href={`mailto:${contactEmail}`}
              className="text-[#fcdc04] underline underline-offset-4"
            >
              {contactEmail}
            </a>{' '}
            or visit our{' '}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="text-[#fcdc04] underline underline-offset-4"
            >
              Contact page
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
};
