import Image from "next/image";
import Link from "next/link";
import type { WorkMeta } from "@/lib/content";

export function WorkCard({ work, index }: { work: WorkMeta; index: number }) {
  const nn = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/work/${work.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-accent/50"
    >
      <div className="relative aspect-[16/11] overflow-hidden bg-subtle">
        {work.cover && (
          <Image
            src={work.cover}
            alt={work.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          <span>
            <span className="text-accent">{nn}</span> / {work.title}
          </span>
          <span>{work.year}</span>
        </div>
        <p className="mt-3 text-[15px] font-medium leading-snug tracking-tight text-foreground transition-colors group-hover:text-accent">
          {work.oneLiner}
        </p>
        <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
          {work.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
