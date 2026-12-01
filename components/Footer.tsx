import Link from "next/link";
import { SealCheck } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "@/components/Logo";
import { ancillaryClause, siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t-2 border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link
              href="/"
              className="focus-ring inline-flex items-center gap-2.5 rounded-lg"
            >
              <Logo alt={`${siteConfig.name} logo`} size={26} />
              <span className="font-display text-lg font-bold tracking-tight text-foreground">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.tagline}. Custom software, cloud platforms, and
              applied AI engineering.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border-2 border-border-strong bg-background px-3 py-1.5">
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
            <p className="mt-2 text-xs text-muted">
              {siteConfig.registration.entityType}
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="text-sm font-bold text-foreground">Company</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="focus-ring text-sm font-medium text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-sm font-bold text-foreground">Legal</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {siteConfig.legalNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="focus-ring text-sm font-medium text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-bold text-foreground">Contact</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="focus-ring font-semibold text-foreground underline decoration-border-strong decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              {siteConfig.contact.phone ? (
                <li>
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="focus-ring font-mono font-semibold text-foreground underline decoration-border-strong decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </li>
              ) : null}
              {siteConfig.contact.address ? (
                <li>{siteConfig.contact.address}</li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t-2 border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="font-medium text-foreground">
            © {siteConfig.copyrightStartYear} {siteConfig.name} (
            {siteConfig.registration.rcNumber}). All rights reserved.
          </p>
          <p className="max-w-xl leading-relaxed">{ancillaryClause}</p>
        </div>
      </div>
    </footer>
  );
}
