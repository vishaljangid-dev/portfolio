import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PostMeta } from "@/lib/content";
import { formatMonthYear } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function PostTeaser({
  post,
  plain = false,
}: {
  post: PostMeta;
  plain?: boolean;
}) {
  return (
    <Link
      href={`/writing/${post.slug}`}
      className={cn(
        "group block transition-colors",
        plain
          ? "border-t border-border pt-6"
          : "rounded-xl border border-border bg-card p-5 hover:border-accent/50",
      )}
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
        <span>
          <span className="text-accent">{post.category}</span> ·{" "}
          {post.readingMinutes} min read
        </span>
        <span>{formatMonthYear(post.date)}</span>
      </div>
      <h3 className="mt-3 text-lg font-medium tracking-tight transition-colors group-hover:text-accent">
        {post.title}
      </h3>
      <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
      {plain && (
        <span className="mt-3 inline-flex items-center gap-1 text-sm text-accent">
          Read the piece
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      )}
    </Link>
  );
}
