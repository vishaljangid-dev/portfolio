import { ArrowUpRight } from "lucide-react";
import { recommendations } from "@/data/recommendations";
import { Reveal } from "@/components/ui/Reveal";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Recommendations() {
  if (recommendations.length === 0) return null;

  const total = recommendations.length;

  return (
    <section className="mt-24">
      <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
        <span className="text-accent">Recommendations</span> — In their words
      </p>

      {/* split header: headline left, note right */}
      <div className="mt-6 grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
        <Reveal>
          <h2 className="max-w-xl text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl">
            What it feels like to work with me
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="max-w-sm text-sm leading-relaxed text-muted md:pb-2">
            Notes from the engineers and managers I&apos;ve built alongside —
            quoted exactly as they wrote them.
          </p>
        </Reveal>
      </div>

      {/* cards */}
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {recommendations.map((rec, i) => (
          <Reveal key={rec.name + rec.date} delay={i * 0.06}>
            <figure className="flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-muted sm:p-8">
              {/* attribution sits at the top */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-start gap-3">
                  <span
                    aria-hidden
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-subtle font-mono text-[11px] font-semibold text-muted"
                  >
                    {initials(rec.name)}
                  </span>
                  <div className="min-w-0">
                    {rec.profile ? (
                      <a
                        href={rec.profile}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 text-sm font-semibold tracking-tight transition-colors hover:text-accent"
                      >
                        {rec.name}
                        <ArrowUpRight className="h-3 w-3 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    ) : (
                      <span className="text-sm font-semibold tracking-tight">
                        {rec.name}
                      </span>
                    )}
                    <p className="mt-0.5 text-xs leading-snug text-muted">
                      {rec.role}
                    </p>
                  </div>
                </div>

                <span
                  aria-hidden
                  className="shrink-0 font-mono text-[10px] tracking-[0.15em] text-muted"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              {/* quote */}
              <blockquote className="relative mt-6 flex-1 pl-7">
                <span
                  aria-hidden
                  className="absolute left-0 top-0 font-serif text-4xl leading-none text-accent/40"
                >
                  &ldquo;
                </span>
                <p className="whitespace-pre-line text-sm leading-relaxed text-foreground/85">
                  {rec.quote}
                </p>
              </blockquote>

              {/* provenance */}
              <figcaption className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-border pt-4 font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
                <span>{rec.relationship}</span>
                <span aria-hidden>·</span>
                <span>{rec.date}</span>
                <span aria-hidden>·</span>
                {rec.verifyUrl ? (
                  <a
                    href={rec.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted underline decoration-border underline-offset-2 transition-colors hover:text-accent"
                  >
                    {rec.source}
                    <ArrowUpRight className="h-2.5 w-2.5" />
                  </a>
                ) : (
                  <span>{rec.source}</span>
                )}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      {/* counter */}
      <div className="mt-6 flex items-center gap-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
          Showing 01–{String(total).padStart(2, "0")} of{" "}
          {String(total).padStart(2, "0")}
        </span>
        <span aria-hidden className="h-px flex-1 bg-border" />
      </div>
    </section>
  );
}
