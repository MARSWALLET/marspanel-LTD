import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  SealCheck,
} from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/MotionReveal";
import { ancillaryClause, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name} (${siteConfig.registration.rcNumber}): mission, engineering standards, and corporate registration.`,
};

const principles = [
  "Architecture-first delivery with clarity before velocity",
  "Security and maintainability as default requirements",
  "Transparent communication from discovery to handover",
  "Long-term technical partnership for production systems",
];

export default function AboutPage() {
  return (
    <main className="bg-background">
      <section className="border-b-2 border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <h1 className="max-w-3xl font-display text-4xl font-extrabold tracking-tight leading-[1.08] text-foreground sm:text-5xl">
            Engineering discipline, grounded in practical delivery.
          </h1>
          <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-muted sm:text-lg">
            {siteConfig.name} is a registered software and technology company
            focused on building dependable digital products and platforms for
            founders, corporate organizations, and public institutions.
          </p>
        </div>
      </section>

      <section className="border-b-2 border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
                Our mission
              </h2>
              <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-muted">
                Help people and organizations ship software that holds up in the
                real world: clear interfaces, resilient backends, observable
                infrastructure, and teams that can own what we build together.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
                How we work
              </h2>
              <ul className="mt-5 space-y-4">
                {principles.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-base font-medium text-foreground"
                  >
                    <CheckCircle
                      size={20}
                      weight="bold"
                      className="mt-0.5 shrink-0 text-accent"
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Reveal>
            <div className="solid-surface flex flex-col gap-6 rounded-xl border-2 border-border-strong bg-surface p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg border-2 border-border-strong bg-background px-3 py-1.5">
                  <SealCheck
                    size={16}
                    weight="bold"
                    className="text-accent"
                    aria-hidden
                  />
                  <span className="font-mono text-xs font-semibold text-foreground">
                    {siteConfig.registration.rcNumber}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-foreground">
                  Corporate registration and legal standing
                </h2>
                <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-muted">
                  {siteConfig.name} is formally registered with the Corporate
                  Affairs Commission (CAC). {ancillaryClause}
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href="/contact"
                  className="focus-ring solid-surface inline-flex items-center gap-2 whitespace-nowrap rounded-lg border-2 border-foreground bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform hover:opacity-90 active:scale-[0.98]"
                >
                  <span>{siteConfig.ctaLabel}</span>
                  <ArrowRight size={16} weight="bold" aria-hidden />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
