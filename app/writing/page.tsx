import type { Metadata } from "next";
import { getAllPosts, getPostCategories } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { WritingList } from "@/components/ui/WritingList";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on architecture, permissions, debugging, and the parts of building software that only show up years later.",
};

export default function WritingArchive() {
  const posts = getAllPosts();
  const categories = getPostCategories();

  return (
    <>
    <div className="mx-auto max-w-[88rem] px-5 py-16 md:px-10 lg:px-14 xl:px-20">
      <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
        <span className="text-accent">Writing</span> — All articles
      </p>

      <div className="mt-8 max-w-2xl">
        <Reveal>
          <h1 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl xl:text-5xl">
            Writing
          </h1>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mt-5 text-base leading-relaxed text-muted">
            I write when something I&apos;ve built, broken, or had to maintain
            for years turns out to be worth explaining. Mostly architecture,
            debugging, and the decisions whose cost only shows up later.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <WritingList posts={posts} categories={categories} />
      </Reveal>
    </div>
    <ClosingCTA />
    </>
  );
}
