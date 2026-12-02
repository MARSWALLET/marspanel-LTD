import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Buildings,
  GlobeHemisphereWest,
  SealCheck,
  User,
} from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/MotionReveal";
import { ServiceIcon } from "@/lib/service-icons";
import { services, siteConfig } from "@/lib/site-config";

const audiences = [
  {
    icon: User,
    title: "Individuals and founders",
    text: "Take a product from first architecture to production without accumulating unnecessary complexity.",
  },
  {
    icon: Buildings,
    title: "Corporate organizations",
    text: "Custom internal software, resilient cloud integrations, and dedicated engineering capacity.",
  },
  {
    icon: GlobeHemisphereWest,
    title: "Public institutions",
    text: "Reliable, security-conscious digital systems built for long-term operational ownership.",
  },
];

export default function Home() {
  const [software, cloud, products, ai] = services;

  return (
    <main className="bg-background">
      {/* SECTION 1: ASYMMETRIC SPLIT HERO */}
      <section className="border-b-2 border-border">
        <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-20 lg:pb-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                CAC Registered, {siteConfig.registration.rcNumber}
              </p>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight leading-[1.06] text-foreground sm:text-5xl lg:text-6xl">
                Software engineering built for scale.
              </h1>
              <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-muted sm:text-lg">
                {siteConfig.name} designs, builds, and operates custom software,
                cloud platforms, and applied AI for founders, corporates, and
                public institutions.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="focus-ring solid-surface inline-flex items-center gap-2 whitespace-nowrap rounded-lg border-2 border-foreground bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform hover:opacity-90 active:scale-[0.98]"
                >
                  <span>{siteConfig.ctaLabel}</span>
                  <ArrowRight size={16} weight="bold" aria-hidden />
                </Link>
                <Link
                  href="/services"
                  className="focus-ring solid-surface inline-flex items-center gap-2 whitespace-nowrap rounded-lg border-2 border-border-strong bg-surface px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-foreground active:scale-[0.98]"
                >
                  <span>Explore services</span>
                  <ArrowUpRight size={16} weight="bold" aria-hidden />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="solid-surface overflow-hidden rounded-xl border-2 border-border-strong bg-surface">
                <Image
                  src="/images/hero-architecture.jpg"
                  alt="Monolithic charcoal server hardware and precision glass blocks representing Marspanel systems engineering"
                  width={1200}
                  height={900}
                  priority
                  className="aspect-[4/3] h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ASYMMETRIC 4-CELL BENTO GRID */}
      <section className="border-b-2 border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Core capabilities
            </h2>
            <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-muted">
              Four primary engineering practices supported by full
              infrastructure, branding, and IP advisory.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Cell 1: Wide visual card (Software & Web) */}
            <Reveal className="lg:col-span-7">
              <article className="solid-surface flex h-full flex-col justify-between overflow-hidden rounded-xl border-2 border-border-strong bg-surface">
                <div className="p-6 sm:p-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-border-strong bg-background text-foreground">
                    <ServiceIcon iconKey={software.icon} size={22} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    {software.title}
                  </h3>
                  <p className="mt-2.5 max-w-[55ch] text-sm leading-relaxed text-muted sm:text-base">
                    {software.summary}
                  </p>
                  <Link
                    href={`/services#${software.slug}`}
                    className="focus-ring mt-5 inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-foreground transition-colors hover:text-accent"
                  >
                    <span>Explore software engineering</span>
                    <ArrowUpRight size={15} weight="bold" aria-hidden />
                  </Link>
                </div>
                <div className="border-t-2 border-border">
                  <Image
                    src="/images/bento-systems.jpg"
                    alt="Precision graphite architectural fins and optical prisms"
                    width={1200}
                    height={675}
                    className="aspect-[16/8] h-auto w-full object-cover"
                  />
                </div>
              </article>
            </Reveal>

            {/* Cell 2: Solid elevated card (Cloud & Digital Solutions) */}
            <Reveal delay={0.08} className="lg:col-span-5">
              <article className="solid-surface flex h-full flex-col justify-between rounded-xl border-2 border-border-strong bg-surface-elevated p-6 sm:p-8">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-border-strong bg-background text-foreground">
                    <ServiceIcon iconKey={cloud.icon} size={22} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    {cloud.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                    {cloud.summary}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t-2 border-border pt-5">
                    {cloud.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm font-medium text-foreground"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xs bg-accent"
                          aria-hidden
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={`/services#${cloud.slug}`}
                  className="focus-ring mt-6 inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-foreground transition-colors hover:text-accent"
                >
                  <span>Explore cloud solutions</span>
                  <ArrowUpRight size={15} weight="bold" aria-hidden />
                </Link>
              </article>
            </Reveal>

            {/* Cell 3: Accent-edged solid card (Digital Products & Training) */}
            <Reveal delay={0.08} className="lg:col-span-5">
              <article className="solid-surface flex h-full flex-col justify-between rounded-xl border-2 border-border-strong border-l-4 border-l-accent bg-surface p-6 sm:p-8">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-border-strong bg-background text-accent">
                    <ServiceIcon iconKey={products.icon} size={22} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    {products.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                    {products.summary}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t-2 border-border pt-5">
                    {products.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm font-medium text-foreground"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xs bg-accent"
                          aria-hidden
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={`/services#${products.slug}`}
                  className="focus-ring mt-6 inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-foreground transition-colors hover:text-accent"
                >
                  <span>Explore platforms and training</span>
                  <ArrowUpRight size={15} weight="bold" aria-hidden />
                </Link>
              </article>
            </Reveal>

            {/* Cell 4: Wide visual card (AI & Automation) */}
            <Reveal delay={0.14} className="lg:col-span-7">
              <article className="solid-surface flex h-full flex-col justify-between overflow-hidden rounded-xl border-2 border-border-strong bg-surface">
                <div className="p-6 sm:p-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-border-strong bg-background text-foreground">
                    <ServiceIcon iconKey={ai.icon} size={22} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    {ai.title}
                  </h3>
                  <p className="mt-2.5 max-w-[55ch] text-sm leading-relaxed text-muted sm:text-base">
                    {ai.summary}
                  </p>
                  <Link
                    href={`/services#${ai.slug}`}
                    className="focus-ring mt-5 inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-foreground transition-colors hover:text-accent"
                  >
                    <span>Explore AI and automation</span>
                    <ArrowUpRight size={15} weight="bold" aria-hidden />
                  </Link>
                </div>
                <div className="border-t-2 border-border">
                  <Image
                    src="/images/bento-ai.jpg"
                    alt="Aligned obsidian optical lenses and brushed steel rings"
                    width={1200}
                    height={675}
                    className="aspect-[16/8] h-auto w-full object-cover"
                  />
                </div>
              </article>
            </Reveal>
          </div>

          <div className="mt-8">
            <Link
              href="/services"
              className="focus-ring solid-surface inline-flex items-center gap-2 whitespace-nowrap rounded-lg border-2 border-border-strong bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-foreground active:scale-[0.98]"
            >
              <span>View all {services.length} services</span>
              <ArrowRight size={15} weight="bold" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 3: EDITORIAL 2-COLUMN SPLIT (WHO WE SERVE) */}
      <section className="border-b-2 border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Built for teams that need dependable delivery.
              </h2>
              <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-muted">
                From early-stage product architecture to institutional cloud
                operations, we work directly with decision-makers and engineers.
              </p>
              <div className="mt-6 inline-flex items-center gap-2.5 rounded-lg border-2 border-border-strong bg-surface px-3.5 py-2">
                <SealCheck
                  size={18}
                  weight="bold"
                  className="text-accent"
                  aria-hidden
                />
                <span className="font-mono text-xs font-semibold text-foreground">
                  {siteConfig.registration.rcNumber}
                </span>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <ul className="divide-y-2 divide-border border-t-2 border-border">
                {audiences.map((item, idx) => (
                  <li key={item.title} className="py-7">
                    <Reveal delay={idx * 0.06}>
                      <div className="flex items-start gap-5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border-2 border-border-strong bg-surface text-foreground">
                          <item.icon size={22} weight="bold" aria-hidden />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">
                            {item.title}
                          </h3>
                          <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-muted sm:text-base">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SAME-THEME ANCHORED CTA */}
      <section>
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <div className="solid-surface flex flex-col items-start justify-between gap-8 rounded-xl border-2 border-border-strong bg-surface p-8 sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                  Ready to build your next system?
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  Share your technical scope and timeline with {siteConfig.name}{" "}
                  ({siteConfig.registration.rcNumber}) to get a clear plan.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="focus-ring solid-surface inline-flex items-center gap-2 whitespace-nowrap rounded-lg border-2 border-foreground bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform hover:opacity-90 active:scale-[0.98]"
                >
                  <span>{siteConfig.ctaLabel}</span>
                  <ArrowRight size={16} weight="bold" aria-hidden />
                </Link>
                <Link
                  href="/about"
                  className="focus-ring inline-flex items-center gap-2 whitespace-nowrap rounded-lg border-2 border-border-strong bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-foreground active:scale-[0.98]"
                >
                  <span>About {siteConfig.name}</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
