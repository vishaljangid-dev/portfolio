import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getAllWork, getWork } from "@/lib/content";
import { Mdx } from "@/components/Mdx";
import { TagPill } from "@/components/ui/TagPill";

export function generateStaticParams() {
  return getAllWork().map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getWork(slug);
  if (!doc) return {};
  return {
    title: doc.meta.title,
    description: doc.meta.oneLiner,
    openGraph: { title: doc.meta.title, description: doc.meta.oneLiner, images: [doc.meta.cover] },
  };
}

export default async function WorkDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getWork(slug);
  if (!doc) notFound();

  const { meta, content } = doc;

  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <Link
        href="/work"
        className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
        All work
      </Link>

      <header className="mt-6">
        <div className="flex items-center gap-3 font-mono text-xs text-muted">
          <span>{meta.year}</span>
        </div>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          {meta.title}
        </h1>
        <p className="mt-3 text-lg text-muted">{meta.oneLiner}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {meta.tags.map((tag) => (
            <TagPill key={tag}>{tag}</TagPill>
          ))}
        </div>
      </header>

      {meta.cover && (
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl border border-border">
          <Image
            src={meta.cover}
            alt={meta.title}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            priority
            className="object-cover"
          />
        </div>
      )}

      {meta.metrics.length > 0 && (
        <dl className="mt-8 grid gap-4 rounded-xl border border-border bg-card p-5 sm:grid-cols-3">
          {meta.metrics.map((metric) => (
            <div key={metric}>
              <dd className="text-sm font-medium text-foreground/90">{metric}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-8">
        <Mdx source={content} />
      </div>
    </article>
  );
}
