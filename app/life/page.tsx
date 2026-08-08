import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllLife, getFeaturedLife, getLifeCategories } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { LifeGrid } from "@/components/ui/LifeGrid";
import { LifeArt } from "@/components/ui/LifeArt";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export const metadata: Metadata = {
  title: "Life",
  description:
    "Riding in Rajasthan, following the markets, mentoring, and the bits of life that keep the engineering from becoming the whole story.",
};

export default function LifeArchive() {
  const stories = getAllLife();
  const featured = getFeaturedLife();
  const categories = getLifeCategories();
  const rest = featured
    ? stories.filter((s) => s.slug !== featured.slug)
    : stories;

  return (
    <>
    <div>
      {/* ---- intro ---------------------------------------------------- */}
      <div className="mx-auto max-w-[88rem] px-5 md:px-10 lg:px-14 xl:px-20 py-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
          <span className="text-accent">Life</span> — Outside the work
        </p>

        {/* text left, image right — as it was */}
        <div className="mt-8 grid items-stretch gap-10 md:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <Reveal>
              <h1 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl xl:text-5xl">
                Life outside the work.
              </h1>
            </Reveal>

            <Reveal delay={0.05}>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
                Long rides through Rajasthan, a slow habit of reading the
                markets, notes on mentoring — and the parts of life that keep
                the engineering from becoming the whole story.
              </p>
            </Reveal>

            {featured && (
              <Reveal delay={0.1}>
                <div className="mt-10 border-t border-border pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    <span className="text-accent">Featured</span> ·{" "}
                    {featured.category}
                  </p>
                  <Link
                    href={`/life/${featured.slug}`}
                    className="group mt-3 inline-flex max-w-md items-start gap-2 text-xl font-semibold leading-snug tracking-tight transition-colors hover:text-accent sm:text-2xl"
                  >
                    {featured.title}
                    <ArrowUpRight className="mt-1.5 h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            )}
          </div>

          {/* Static artwork — deliberately not the featured post's cover, so it
              doesn't change when a different story is featured. */}
          {/* Nudged down to the headline's cap height. A text box is taller
              than its letters, so a box-aligned image reads as sitting high —
              these offsets are the measured half-leading plus the gap between
              the font's ascender and its cap height, at each type size. */}
          <Reveal
            delay={0.08}
            className="mt-[11px] h-[calc(100%-11px)] xl:mt-[14px] xl:h-[calc(100%-14px)]"
          >
            <div className="h-full min-h-[240px] overflow-hidden rounded-xl border border-border bg-subtle">
              <LifeArt className="h-full w-full" />
            </div>
          </Reveal>
        </div>
      </div>

      {/* ---- library --------------------------------------------------- */}
      <div className="border-t border-border">
        <div className="mx-auto max-w-[88rem] px-5 md:px-10 lg:px-14 xl:px-20 py-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
            <span className="text-accent">Library</span> — More stories
          </p>

          <LifeGrid stories={rest} categories={categories} />
        </div>
      </div>
    </div>
    <ClosingCTA />
    </>
  );
}
