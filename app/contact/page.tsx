import type { Metadata } from "next";
import { EnvelopeSimple, Phone, SealCheck } from "@phosphor-icons/react/dist/ssr";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${siteConfig.name} (${siteConfig.registration.rcNumber}) for software development, cloud, and digital product inquiries.`,
};

export default function ContactPage() {
  return (
    <main className="bg-background">
      <section className="border-b-2 border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <h1 className="max-w-2xl font-display text-4xl font-extrabold tracking-tight leading-[1.08] text-foreground sm:text-5xl">
            Tell us what you are building.
          </h1>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-muted sm:text-lg">
            Share your scope, timeline, and technical requirements. We will
            follow up promptly with clear next steps.
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="solid-surface flex items-center gap-4 rounded-xl border-2 border-border bg-surface p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border-2 border-border-strong bg-background text-foreground">
                  <EnvelopeSimple size={20} weight="bold" aria-hidden />
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted">Email</p>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="focus-ring text-sm font-bold text-foreground underline decoration-border-strong decoration-2 underline-offset-4 hover:decoration-accent"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              {siteConfig.contact.phone ? (
                <div className="solid-surface flex items-center gap-4 rounded-xl border-2 border-border bg-surface p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border-2 border-border-strong bg-background text-foreground">
                    <Phone size={20} weight="bold" aria-hidden />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted">Phone</p>
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      className="focus-ring font-mono text-sm font-bold text-foreground underline decoration-border-strong decoration-2 underline-offset-4 hover:decoration-accent"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </div>
              ) : null}

              <div className="solid-surface flex items-center gap-4 rounded-xl border-2 border-border bg-surface p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border-2 border-border-strong bg-background text-accent">
                  <SealCheck size={20} weight="bold" aria-hidden />
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted">
                    Corporate registration
                  </p>
                  <p className="font-mono text-sm font-bold text-foreground">
                    {siteConfig.name} ({siteConfig.registration.rcNumber})
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
