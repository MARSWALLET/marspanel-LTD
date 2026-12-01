import type { Metadata } from "next";
import Link from "next/link";
import { Cookie } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Cookie Policy for ${siteConfig.name} (${siteConfig.registration.rcNumber}). How our website uses technical cookies.`,
};

const sections = [
  {
    title: "1. What cookies are",
    body: "Cookies are small text files stored on your device by your web browser when you visit a website. They help sites remember preferences, maintain security, and deliver reliable performance.",
  },
  {
    title: "2. How Marspanel uses cookies",
    body: `${siteConfig.name} keeps this website lightweight and privacy-respecting. We only use strictly necessary technical cookies or local browser mechanisms required for core functionality, form submission security, and page performance. We do not run invasive third-party advertising trackers.`,
  },
  {
    title: "3. Managing your browser preferences",
    body: "Most web browsers allow you to view, delete, or block cookies through their settings panel. Disabling strictly necessary cookies may affect certain interactive features such as contact form submissions.",
  },
  {
    title: "4. Updates to this policy",
    body: "If we introduce analytics or additional tools in the future, we will update this Cookie Policy with clear details and update the effective date below.",
  },
];

export default function CookiesPage() {
  return (
    <main className="bg-background">
      <section className="border-b-2 border-border">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="inline-flex items-center gap-2 rounded-lg border-2 border-border-strong bg-surface px-3 py-1.5">
            <Cookie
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
            Cookie Policy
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
              Contact us
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Questions about cookies can be sent to{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="focus-ring font-semibold text-foreground underline decoration-border-strong decoration-2 underline-offset-4 hover:decoration-accent"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
            <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
              <Link
                href="/privacy"
                className="focus-ring text-foreground underline decoration-border-strong decoration-2 underline-offset-4 hover:decoration-accent"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="focus-ring text-foreground underline decoration-border-strong decoration-2 underline-offset-4 hover:decoration-accent"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
