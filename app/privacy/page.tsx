import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name} (${siteConfig.registration.rcNumber}). How we collect, use, and protect personal data.`,
};

const sections = [
  {
    title: "1. Who we are",
    body: `${siteConfig.name} (${siteConfig.registration.rcNumber}) is a software and digital engineering company registered with the Corporate Affairs Commission (CAC) of Nigeria. This Privacy Policy explains how we handle personal information collected through our website (${siteConfig.url}) and direct client communications.`,
  },
  {
    title: "2. Information we collect",
    body: "We only collect personal information that you voluntarily provide to us when submitting an inquiry or working with our team. This includes your name, email address, phone number, organization name, and project details.",
  },
  {
    title: "3. How we use your information",
    body: "We use the information you share to respond to project inquiries, prepare technical proposals, deliver contracted engineering services, maintain client records, and fulfill legal or regulatory obligations. We do not sell, rent, or trade your personal data to third parties.",
  },
  {
    title: "4. Legal basis and data protection",
    body: "We process personal data in accordance with the Nigeria Data Protection Act (NDPA) and applicable international privacy standards, relying on your consent, contractual necessity, or legitimate business interests.",
  },
  {
    title: "5. Data retention and security",
    body: "We retain inquiry and project records only for as long as necessary to fulfill the purpose for which they were collected or to meet statutory obligations. We apply technical and organizational safeguards to protect your data from unauthorized access, loss, or misuse.",
  },
  {
    title: "6. Your rights",
    body: "You may request access to, correction of, or deletion of the personal data we hold about you, or withdraw consent to communications at any time by contacting us directly.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="bg-background">
      <section className="border-b-2 border-border">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="inline-flex items-center gap-2 rounded-lg border-2 border-border-strong bg-surface px-3 py-1.5">
            <ShieldCheck
              size={16}
              weight="bold"
              className="text-accent"
              aria-hidden
            />
            <span className="font-mono text-xs font-semibold text-foreground">
              {siteConfig.registration.rcNumber}
            </span>
          </div>
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight leading-[1.08] text-foreground sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm font-medium text-muted">
            Effective date: December 1, 2026
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="space-y-8">
            {sections.map((section) => (
              <div
                key={section.title}
                className="solid-surface rounded-xl border-2 border-border bg-surface p-6 sm:p-8"
              >
                <h2 className="font-display text-xl font-bold tracking-tight text-foreground">
                  {section.title}
                </h2>
                <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-muted sm:text-base">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div className="solid-surface mt-10 rounded-xl border-2 border-border-strong bg-surface p-6 sm:p-8">
            <h2 className="font-display text-lg font-bold tracking-tight text-foreground">
              Privacy inquiries
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              For questions or data requests, contact {siteConfig.name} at{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="focus-ring font-semibold text-foreground underline decoration-border-strong decoration-2 underline-offset-4 hover:decoration-accent"
              >
                {siteConfig.contact.email}
              </a>{" "}
              or call{" "}
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="focus-ring font-mono font-semibold text-foreground underline decoration-border-strong decoration-2 underline-offset-4 hover:decoration-accent"
              >
                {siteConfig.contact.phone}
              </a>
              .
            </p>
            <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
              <Link
                href="/terms"
                className="focus-ring text-foreground underline decoration-border-strong decoration-2 underline-offset-4 hover:decoration-accent"
              >
                Terms of Service
              </Link>
              <Link
                href="/cookies"
                className="focus-ring text-foreground underline decoration-border-strong decoration-2 underline-offset-4 hover:decoration-accent"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
