import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Editorial section header: a tiny "02 / WORK — SELECTED WORK" eyebrow over an
 * optional large headline, with an optional right-aligned link or aside text.
 */
export function SectionHeading({
  index,
  label,
  headline,
  link,
  aside,
  id,
}: {
  index: string;
  label: string;
  headline?: ReactNode;
  link?: { label: string; href: string };
  aside?: string;
  id?: string;
}) {
  return (
    <div id={id} className="scroll-mt-24">
      <div className="flex items-center justify-between border-t border-border pt-5">
        <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
          <span className="text-accent">{index}</span> / {label}
        </span>
        {aside && (
          <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
            {aside}
          </span>
        )}
      </div>

      {(headline || link) && (
        <div className="mt-6 flex items-end justify-between gap-6">
          {headline ? (
            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {headline}
            </h2>
          ) : (
            <span />
          )}
          {link && (
            <Link
              href={link.href}
              className="group inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm text-muted transition-colors hover:text-accent"
            >
              {link.label}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
