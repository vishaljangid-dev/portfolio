"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PostMeta } from "@/lib/content";
import { TagPill } from "@/components/ui/TagPill";
import { formatMonthYear } from "@/lib/utils";

/**
 * Article index: category pills over a dense editorial list.
 *
 * Hovering a row reveals the post's pull-quote in the right-hand column rather
 * than a preview image — the site's currency is prose, so the reward for
 * hovering should be a line worth reading. The column is always in the grid, so
 * revealing it never shifts the layout.
 */
export function WritingList({
  posts,
  categories,
}: {
  posts: PostMeta[];
  categories: string[];
}) {
  const [active, setActive] = useState("All");
  const filtered =
    active === "All" ? posts : posts.filter((p) => p.category === active);

  const allTags = [...new Set(filtered.flatMap((p) => p.tags))];

  return (
    <>
      {/* filters */}
      <div className="mt-10 flex flex-wrap gap-2">
        {["All", ...categories].map((cat) => {
          const on = cat === active;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              aria-pressed={on}
              className={`rounded border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors ${
                on
                  ? "border-accent text-accent"
                  : "border-border text-muted hover:border-muted hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* list */}
      <div className="mt-10 border-t border-border">
        {filtered.map((post) => (
          <Link
            key={post.slug}
            href={`/writing/${post.slug}`}
            className="group relative grid gap-6 border-b border-border py-8 transition-colors hover:bg-subtle/60 lg:grid-cols-[1fr_18rem] lg:gap-10"
          >
            {/* accent rail — grows from the top edge on hover */}
            <span
              aria-hidden
              className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100 motion-reduce:transition-none"
            />

            <div className="pl-0 transition-[padding] duration-300 group-hover:pl-4 motion-reduce:transition-none">
              <div className="flex flex-wrap items-center gap-x-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                <span className="text-accent">{post.category}</span>
                <span>·</span>
                <span>{formatMonthYear(post.date)}</span>
                <span>·</span>
                <span>{post.readingMinutes} min read</span>
              </div>

              <h2 className="mt-3 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                {post.title}
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                {post.excerpt}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <TagPill key={tag}>{tag}</TagPill>
                ))}
              </div>
            </div>

            {/* hover reveal: the pull-quote, not a picture */}
            <div className="hidden lg:flex lg:items-center">
              <div className="w-full opacity-0 transition-all duration-300 group-hover:opacity-100 motion-reduce:transition-none">
                {post.takeaway ? (
                  <blockquote className="border-l-2 border-accent/40 pl-4 text-sm italic leading-relaxed text-foreground/70">
                    {post.takeaway}
                  </blockquote>
                ) : null}
                <span className="mt-3 inline-flex items-center gap-1 pl-4 font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
                  Read
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </div>

            {/* small screens keep a plain arrow */}
            <ArrowRight className="h-4 w-4 text-muted lg:hidden" />
          </Link>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 text-sm text-muted">Nothing filed under that yet.</p>
      ) : (
        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
          {filtered.length} article{filtered.length === 1 ? "" : "s"}
          {allTags.length > 0 && <> · {allTags.slice(0, 6).join(", ")}</>}
        </p>
      )}
    </>
  );
}
