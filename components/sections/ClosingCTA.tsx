import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Page-closing call to action. Reusable across pages — the homepage passes
 * `index` so it joins that page's numbered section run; everywhere else omits
 * it and just gets the label.
 *
 * Renders as a full-bleed tinted band so it reads as the end of the page and
 * flows straight into the footer.
 */
export function ClosingCTA({
  index,
  label = "Let's talk",
  headline,
  body,
  id,
}: {
  /** Section number, e.g. "06". Only the homepage numbers its sections. */
  index?: string;
  /** Text after the accented lead-in. */
  label?: string;
  headline?: ReactNode;
  body?: string;
  id?: string;
}) {
  const links = [
    { label: "Email", href: `mailto:${site.email}` },
    { label: "LinkedIn", href: site.socials.linkedin },
    { label: "GitHub", href: site.socials.github },
  ];

  return (
    <section id={id} className="scroll-mt-24 border-t border-border bg-subtle">
      <div className="mx-auto max-w-[88rem] px-5 py-20 md:px-10 lg:px-14 xl:px-20">
        <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
          <span className="text-accent">{index ?? "Contact"}</span>
          {index ? " / Contact — " : " — "}
          {label}
        </span>

        <div className="mt-10 grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <h2 className="text-4xl font-bold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              {headline ?? (
                <>
                  Tell me{" "}
                  <span className="text-accent">what&apos;s breaking.</span>
                </>
              )}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="md:pt-2">
              <p className="text-sm leading-relaxed text-muted">
                {body ??
                  "A system that needs building, an integration nobody on the team wants to touch, or a technical decision you'd like a senior second opinion on before you commit. I take on a limited number of engagements at a time, so I can usually tell you within a day or two whether it's a fit."}
              </p>

              <Link
                href="/contact"
                className="group mt-6 inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
              >
                Get in touch
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>

              {/* inline row, the way the footer lists them */}
              <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={
                        link.href.startsWith("mailto") ? undefined : "_blank"
                      }
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 text-sm text-foreground/80 underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
