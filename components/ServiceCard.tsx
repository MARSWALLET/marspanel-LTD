import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { Service } from "@/lib/site-config";
import { ServiceIcon } from "@/lib/service-icons";

export function ServiceCard({
  service,
  compact = false,
}: {
  service: Service;
  compact?: boolean;
}) {
  return (
    <article
      id={service.slug}
      className="solid-surface group flex scroll-mt-24 flex-col justify-between rounded-xl border-2 border-border bg-surface p-6 transition-colors hover:border-border-strong sm:p-7"
    >
      <div>
        <div className="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-border-strong bg-background text-foreground">
          <ServiceIcon iconKey={service.icon} size={22} />
        </div>

        <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">
          {service.title}
        </h3>
        <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-muted">
          {service.summary}
        </p>

        {!compact ? (
          <ul className="mt-5 space-y-2 border-t-2 border-border pt-5">
            {service.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2.5 text-sm font-medium text-foreground/90"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xs bg-accent"
                  aria-hidden
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {compact ? (
        <div className="mt-6 pt-2">
          <Link
            href={`/services#${service.slug}`}
            className="focus-ring inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-foreground transition-colors hover:text-accent"
          >
            <span>Details</span>
            <ArrowUpRight
              size={15}
              weight="bold"
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </Link>
        </div>
      ) : null}
    </article>
  );
}
