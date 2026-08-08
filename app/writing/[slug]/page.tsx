import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getAllPosts, getPost } from "@/lib/content";
import { Mdx } from "@/components/Mdx";
import { TagPill } from "@/components/ui/TagPill";
import { formatFullDate } from "@/lib/utils";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getPost(slug);
  if (!doc) return {};
  return {
    title: doc.meta.title,
    description: doc.meta.excerpt,
    openGraph: { title: doc.meta.title, description: doc.meta.excerpt, type: "article" },
  };
}

export default async function PostDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getPost(slug);
  if (!doc) notFound();

  const { meta, content } = doc;

  return (
    <article className="mx-auto max-w-2xl px-5 py-16">
      <Link
        href="/writing"
        className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
        All writing
      </Link>

      <header className="mt-6 border-b border-border pb-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
          <span className="text-accent">{meta.category}</span>
          <span>·</span>
          <span>{meta.readingMinutes} min read</span>
          <span>·</span>
          <span>{formatFullDate(meta.date)}</span>
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          {meta.title}
        </h1>
        <p className="mt-3 text-muted">{meta.excerpt}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {meta.tags.map((tag) => (
            <TagPill key={tag}>{tag}</TagPill>
          ))}
        </div>
      </header>

      <div className="mt-8">
        <Mdx source={content} />
      </div>
    </article>
  );
}
