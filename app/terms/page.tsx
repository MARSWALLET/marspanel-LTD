import type { Metadata } from "next";
import Link from "next/link";
import { FileText } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${siteConfig.name} (${siteConfig.registration.rcNumber}). Terms governing website use and engineering engagements.`,
};

const sections = [
  {
    title: "1. Acceptance of terms",
    body: `By accessing or using this website operated by ${siteConfig.name} (${siteConfig.registration.rcNumber}), you agree to be bound by these Terms of Service and all applicable laws. If you do not agree with these terms, please discontinue use of the site.`,
  },
  {
    title: "2. Scope of services",
    body: `${siteConfig.name} provides custom software engineering, IT consulting, cloud architecture, digital platforms, AI automation, branding, hosting infrastructure, and technology advisory services. Specific deliverables, timelines, pricing, and service levels are governed by a separate written agreement or Statement of Work signed by both parties.`,
  },
  {
    title: "3. Intellectual property",
    body: `All original text, design elements, branding, and trademarks displayed on this website belong to ${siteConfig.name} unless otherwise stated. For client engagements, intellectual property ownership and software licensing terms are defined explicitly in the applicable project contract.`,
  },
  {
    title: "4. Acceptable use",
    body: "You agree not to misuse this website, attempt unauthorized access to any system or server, transmit malicious code, or submit fraudulent or abusive inquiries through our contact forms.",
  },
  {
    title: "5. Confidentiality",
    body: "Information shared during project discovery and technical evaluations is treated as confidential and used solely to assess and deliver your requested services, subject to any mutual non-disclosure agreement executed between the parties.",
  },
  {
    title: "6. Limitation of liability",
    body: `This website and its informational content are provided on an "as is" basis. To the fullest extent permitted by law, ${siteConfig.name} shall not be liable for any indirect, incidental, or consequential damages arising from your use of this website.`,
  },
  {
    title: "7. Governing law",
    body: "These Terms of Service are governed by and construed in accordance with the laws of the Federal Republic of Nigeria, without regard to conflict-of-law principles.",
  },
];

export default function TermsPage() {
  return (
    <main className="bg-background">
      <section className="border-b-2 border-border">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="inline-flex items-center gap-2 rounded-lg border-2 border-border-strong bg-surface px-3 py-1.5">
            <FileText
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
            Terms of Service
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
              Questions about these terms
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Reach {siteConfig.name} at{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="focus-ring font-semibold text-foreground underline decoration-border-strong decoration-2 underline-offset-4 hover:decoration-accent"
              >
                {siteConfig.contact.email}
              </a>{" "}
              or{" "}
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
                href="/privacy"
                className="focus-ring text-foreground underline decoration-border-strong decoration-2 underline-offset-4 hover:decoration-accent"
              >
                Privacy Policy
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
