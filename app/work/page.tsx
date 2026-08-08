import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  timeline,
  education,
  workHighlights,
  capabilities,
  type TimelineEntry,
  type TimelineProject,
} from "@/data/timeline";
import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { Recommendations } from "@/components/sections/Recommendations";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Nine years of platforms, in order — pharmaceutical research systems, Red Bull distributor platforms, and production AI features.",
};

function KindBadge({ kind }: { kind: TimelineEntry["kind"] }) {
  const isEmployment = kind === "Employment";
  return (
    <span
      className={`rounded px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.15em] ${
        isEmployment
          ? "text-muted"
          : "bg-accent text-accent-foreground"
      }`}
    >
      {kind}
    </span>
  );
}

function ProjectRow({ project }: { project: TimelineProject }) {
  const inner = (
    <>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span
            className={`truncate text-sm font-medium tracking-tight ${
              project.href ? "" : "text-foreground/80"
            }`}
          >
            {project.title}
          </span>
          {project.featured && (
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          )}
        </div>
        {project.kicker && (
          <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
            {project.kicker}
          </span>
        )}
      </div>

      <p className="text-xs leading-relaxed text-muted">{project.meta}</p>

      <span className="hidden shrink-0 items-center gap-1 justify-self-end font-mono text-[10px] uppercase tracking-wider text-muted sm:inline-flex">
        {project.href ? (
          <>
            Read
            <ArrowRight className="h-3 w-3 transition-transform group-hover/row:translate-x-0.5" />
          </>
        ) : null}
      </span>
    </>
  );

  // No per-row rules — rows separate by rhythm and hover tint instead, so a
  // six-project block reads as one list rather than a stack of bars.
  const shell =
    "group/row grid gap-2 rounded-lg px-4 py-3 sm:grid-cols-[minmax(0,14rem)_1fr_auto] sm:items-center sm:gap-6";

  if (!project.href) {
    return <div className={shell}>{inner}</div>;
  }

  return (
    <Link
      href={project.href}
      className={`${shell} transition-colors hover:bg-subtle`}
    >
      {inner}
    </Link>
  );
}

function TimelineBlock({ entry }: { entry: TimelineEntry }) {
  return (
    <div className="relative pl-6 sm:pl-10">
      {/* rail + node */}
      <span
        aria-hidden
        className="absolute left-0 top-0 h-full w-px bg-border sm:left-1.5"
      />
      <span
        aria-hidden
        className="absolute -left-[3px] top-7 h-[7px] w-[7px] rounded-full bg-accent sm:left-[3px]"
      />

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <div className="flex items-center gap-2.5">
              <h2 className="text-lg font-semibold tracking-tight">
                {entry.org}
              </h2>
              <KindBadge kind={entry.kind} />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
              {entry.period}
            </span>
          </div>

          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
            {entry.role}
          </p>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
            {entry.summary}
          </p>
        </div>

        <div className="border-t border-border p-2 sm:p-3">
          {entry.projects.map((p) => (
            <ProjectRow key={p.title} project={p} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function WorkArchive() {
  return (
    <>
      <div className="mx-auto max-w-[88rem] px-5 py-16 md:px-10 lg:px-14 xl:px-20">
      {/* ---- intro ---------------------------------------------------- */}
      <header>
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
          <span className="text-accent">Work</span> — Career timeline
        </p>

        <Reveal>
          <h1 className="mt-6 max-w-3xl text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl xl:text-5xl">
            Systems I still get called about.
          </h1>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
            Most of my work has the same shape: data that has to be correct,
            permissions that have to hold, and an audit trail somebody will
            eventually read properly. The interesting part is rarely the feature
            — it&apos;s what the system is still able to do three years after
            everyone who built it has moved on.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-8 max-w-3xl space-y-3">
            {workHighlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm leading-relaxed">
                <span aria-hidden className="mt-0.5 shrink-0 text-accent">
                  →
                </span>
                <span className="text-foreground/80">{h}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </header>

      {/* ---- availability panel --------------------------------------- */}
      <Reveal delay={0.15}>
        <div className="mt-12 grid gap-8 rounded-xl border border-border bg-subtle p-6 md:grid-cols-[1fr_1.1fr] sm:p-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
              Available for selected work
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-foreground/80">
              Best fit: teams with a system that has to be correct rather than
              merely finished — permissions, audit, integrations, or data that
              finance or a regulator will eventually read line by line.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-6 inline-flex items-center gap-1.5 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Get in touch
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <ul className="grid gap-x-6 gap-y-3 self-start sm:grid-cols-2">
            {capabilities.map((c) => (
              <li
                key={c}
                className="border-b border-border pb-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-muted"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* ---- timeline -------------------------------------------------- */}
      <div className="mt-16 space-y-6">
        {timeline.map((entry, i) => (
          <Reveal key={entry.org} delay={i * 0.05}>
            <TimelineBlock entry={entry} />
          </Reveal>
        ))}
      </div>

      {/* ---- education -------------------------------------------------- */}
      <section className="mt-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
          <span className="text-accent">Education</span> — Qualifications
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {education.map((e, i) => (
            <Reveal key={e.abbr} delay={i * 0.06}>
              <div className="group flex h-full items-start gap-5 rounded-xl border border-border bg-card p-6 transition-colors hover:border-muted sm:p-7">
                {/* degree monogram */}
                <span
                  aria-hidden
                  className="shrink-0 font-mono text-2xl font-semibold leading-none tracking-tight text-accent/70 transition-colors group-hover:text-accent sm:text-3xl"
                >
                  {e.abbr}
                </span>

                <span
                  aria-hidden
                  className="mt-1 h-10 w-px shrink-0 bg-border"
                />

                <div className="min-w-0">
                  <h3 className="text-base font-semibold leading-snug tracking-tight">
                    {e.qualification}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {e.institution}
                  </p>
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
                    {e.location}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---- recommendations --------------------------------------------- */}
      <Recommendations />
    </div>
    <ClosingCTA
      headline="Enough about me."
      body="Systems that have to be correct don't build themselves. If you've got one that needs building, fixing, or a second senior opinion — tell me about it."
     />
    </>
  );
}
