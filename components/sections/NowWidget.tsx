"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { now } from "@/data/now";
import { formatMonthYear } from "@/lib/utils";

function CardLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
      {children}
    </span>
  );
}

export function NowWidget() {
  const reduce = useReducedMotion();
  const [logIndex, setLogIndex] = useState(0);

  // Cycle the mono "log" line to give the panel a live feel.
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(
      () => setLogIndex((i) => (i + 1) % now.log.length),
      2400,
    );
    return () => clearInterval(id);
  }, [reduce]);

  const ridePct = Math.min(
    100,
    Math.round((now.riding.kmThisYear / now.riding.kmTarget) * 100),
  );

  return (
    <section className="mx-auto max-w-[88rem] px-5 md:px-10 lg:px-14 xl:px-20">
      {/* eyebrow */}
      <div className="flex items-center justify-between border-t border-border pt-5">
        <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
          <span className="text-accent">01</span> / Now — Currently
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
          Updated {formatMonthYear(`${now.updated}-01`)}
        </span>
      </div>

      <p className="mt-6 max-w-xl text-sm text-muted">
        A snapshot of what&apos;s moving right now — the platform work, what
        I&apos;m reading the markets for, and where the bike is pointed.
      </p>

      {/* bento grid */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {now.focus.map((f) => (
          <div
            key={f.label}
            className="rounded-xl border border-border bg-card p-5"
          >
            <CardLabel>{f.label}</CardLabel>
            <h3 className="mt-2 font-medium tracking-tight">{f.title}</h3>
            <p className="mt-2 text-sm text-muted">{f.detail}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {/* markets */}
        <div className="flex flex-col rounded-xl border border-border bg-card p-5">
          <CardLabel>{now.markets.label}</CardLabel>
          <h3 className="mt-2 font-medium tracking-tight">{now.markets.focus}</h3>
          <p className="text-xs text-muted">{now.markets.note}</p>
          <ul className="mt-4 space-y-1.5">
            {now.markets.watching.map((sector) => (
              <li
                key={sector}
                className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted"
              >
                <span className="h-px w-3 bg-accent" />
                {sector}
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-4 font-mono text-[10px] uppercase tracking-wider text-muted">
            {now.markets.horizon}
          </p>
        </div>

        {/* riding */}
        <div className="flex flex-col rounded-xl border border-border bg-card p-5">
          <CardLabel>{now.riding.label}</CardLabel>
          <h3 className="mt-2 font-medium tracking-tight">{now.riding.title}</h3>
          <p className="text-xs text-muted">{now.riding.note}</p>
          <div className="mt-auto pt-5">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted">
              <span>{now.riding.kmThisYear.toLocaleString("en-IN")} km this year</span>
              <span>{ridePct}%</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-subtle">
              <div
                className="h-full rounded-full bg-accent"
                style={{ width: `${ridePct}%` }}
              />
            </div>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-muted">
              Last: {now.riding.lastRide}
            </p>
          </div>
        </div>

        {/* mentoring */}
        <div className="flex flex-col rounded-xl border border-border bg-card p-5">
          <CardLabel>{now.mentoring.label}</CardLabel>
          <p className="mt-2 text-xs text-muted">{now.mentoring.context}</p>
          <h3 className="mt-1 font-medium tracking-tight">
            {now.mentoring.title}
          </h3>
          <p className="mt-2 text-xs text-muted">{now.mentoring.blurb}</p>
        </div>
      </div>

      {/* log bar */}
      <div className="mt-3 flex items-center gap-2 overflow-hidden rounded-xl border border-border bg-subtle px-4 py-3 font-mono text-xs text-muted">
        <span className="text-accent">Log →</span>
        <AnimatePresence mode="wait">
          <motion.span
            key={logIndex}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="truncate"
          >
            {now.log[logIndex]}
          </motion.span>
        </AnimatePresence>
      </div>
    </section>
  );
}
