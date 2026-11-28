import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/MotionReveal";
import { ServiceCard } from "@/components/ServiceCard";
import { ancillaryClause, services, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Services",
  description: `Technology services from ${siteConfig.name}: software development, cloud, SaaS, AI, marketing, infrastructure, and partnerships.`,
};

export default function ServicesPage() {
  return (
    <main className="bg-background">
      <section className="border-b-2 border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <h1 className="max-w-3xl font-display text-4xl font-extrabold tracking-tight leading-[1.08] text-foreground sm:text-5xl">
            Capabilities aligned with how we operate.
          </h1>
          <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-muted sm:text-lg">
            Every discipline below maps directly to our corporate objects under{" "}
            <span className="font-mono font-semibold text-foreground">
              {siteConfig.registration.rcNumber}
            </span>
            , covering custom engineering, cloud systems, applied AI, and
            long-term operations.
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((service, idx) => (
              <Reveal key={service.slug} delay={Math.min(idx * 0.05, 0.25)}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>

          <div className="solid-surface mt-12 flex flex-col items-start justify-between gap-6 rounded-xl border-2 border-border-strong bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
            <p className="max-w-[65ch] text-sm font-medium leading-relaxed text-muted">
              {ancillaryClause}
            </p>
            <Link
              href="/contact"
              className="focus-ring solid-surface inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border-2 border-foreground bg-foreground px-5 py-3 text-sm font-semibold text-background transition-transform hover:opacity-90 active:scale-[0.98]"
            >
              <span>{siteConfig.ctaLabel}</span>
              <ArrowRight size={15} weight="bold" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
