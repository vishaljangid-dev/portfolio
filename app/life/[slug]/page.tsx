import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getAllLife, getLife } from "@/lib/content";
import { Mdx } from "@/components/Mdx";
import { formatFullDate } from "@/lib/utils";

export function generateStaticParams() {
  return getAllLife().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getLife(slug);
  if (!doc) return {};
  return {
    title: doc.meta.title,
    description: doc.meta.excerpt,
    openGraph: {
      title: doc.meta.title,
      description: doc.meta.excerpt,
      type: "article",
      images: doc.meta.cover ? [doc.meta.cover] : undefined,
    },
  };
}

export default async function LifeDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getLife(slug);
  if (!doc) notFound();

  const { meta, content } = doc;

  return (
    <div>
      {/* ---- cover banner ---------------------------------------------- */}
      <div className="relative h-[38vh] min-h-[240px] w-full overflow-hidden border-b border-border">
        <Image
          src={meta.cover}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-3xl px-5 pb-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
              {meta.category}
            </span>
          </div>
        </div>
      </div>

      <article className="mx-auto max-w-2xl px-5 py-14">
        <Link
          href="/life"
          className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          All stories
        </Link>

        <header className="mt-6 border-b border-border pb-6">
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            {meta.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {meta.excerpt}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
            <span>{formatFullDate(meta.date)}</span>
            <span>·</span>
            <span>{meta.readingMinutes} min read</span>
          </div>
        </header>

        <div className="mt-8">
          <Mdx source={content} />
        </div>
      </article>
    </div>
  );
}
