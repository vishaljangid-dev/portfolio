"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { LifeMeta } from "@/lib/content";

export function LifeGrid({
  stories,
  categories,
}: {
  stories: LifeMeta[];
  categories: string[];
}) {
  const [active, setActive] = useState<string>("All");

  const filtered =
    active === "All" ? stories : stories.filter((s) => s.category === active);

  return (
    <>
      <div className="mt-6 flex flex-wrap gap-2">
        {["All", ...categories].map((pill) => {
          const isActive = pill === active;
          return (
            <button
              key={pill}
              type="button"
              onClick={() => setActive(pill)}
              aria-pressed={isActive}
              className={`rounded border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors ${
                isActive
                  ? "border-accent text-accent"
                  : "border-border text-muted hover:border-muted hover:text-foreground"
              }`}
            >
              {pill}
            </button>
          );
        })}
      </div>

      {/* Two per row, print-style: the photo is mounted inside the card with a
          visible margin, caption below — so the image leads and every card
          keeps the same shape. */}
      <div className="mt-8 grid items-stretch gap-6 sm:grid-cols-2">
        {filtered.map((story) => (
          <Link
            key={story.slug}
            href={`/life/${story.slug}`}
            className="group flex h-full flex-col rounded-xl border border-border bg-subtle p-3 transition-colors hover:border-muted"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src={story.cover}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>

            <div className="flex flex-1 flex-col px-4 pb-4 pt-5 sm:px-5 sm:pb-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                {story.category}
              </span>

              <h3 className="mt-2.5 line-clamp-2 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                {story.title}
              </h3>

              <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted">
                {story.excerpt}
              </p>

              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm text-accent">
                Read
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-sm text-muted">Nothing filed under that yet.</p>
      )}
    </>
  );
}
