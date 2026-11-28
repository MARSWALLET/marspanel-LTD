"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRight, List, X } from "@phosphor-icons/react";
import { Logo } from "@/components/Logo";
import { siteConfig } from "@/lib/site-config";

function NavLinks({
  onNavigate,
  className,
}: {
  onNavigate?: () => void;
  className?: string;
}) {
  const pathname = usePathname();

  return (
    <ul className={className}>
      {siteConfig.nav.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              className={`focus-ring inline-flex items-center whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
                active
                  ? "bg-surface-elevated text-foreground"
                  : "text-muted hover:bg-surface hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-border bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="focus-ring flex shrink-0 items-center gap-2.5 rounded-lg py-1"
        >
          <Logo
            alt={`${siteConfig.name} logo`}
            size={28}
            className="max-h-7 shrink-0"
            priority
          />
          <span className="font-display text-lg font-bold tracking-tight text-foreground">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          <NavLinks className="flex items-center gap-1" />
          <Link
            href="/contact"
            className="focus-ring solid-surface inline-flex items-center gap-2 whitespace-nowrap rounded-lg border-2 border-foreground bg-foreground px-4 py-2 text-sm font-semibold text-background transition-transform hover:opacity-90 active:scale-[0.98]"
          >
            <span>{siteConfig.ctaLabel}</span>
            <ArrowRight size={15} weight="bold" aria-hidden />
          </Link>
        </nav>

        <button
          type="button"
          className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-lg border-2 border-border bg-surface text-foreground transition-colors hover:border-foreground md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? (
            <X size={20} weight="bold" aria-hidden />
          ) : (
            <List size={20} weight="bold" aria-hidden />
          )}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t-2 border-border bg-surface px-4 py-5 md:hidden"
        >
          <NavLinks
            className="flex flex-col gap-2"
            onNavigate={() => setOpen(false)}
          />
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="focus-ring mt-4 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-foreground bg-foreground px-4 py-2.5 text-sm font-semibold text-background active:scale-[0.98]"
          >
            <span>{siteConfig.ctaLabel}</span>
            <ArrowRight size={15} weight="bold" aria-hidden />
          </Link>
        </div>
      ) : null}
    </header>
  );
}
