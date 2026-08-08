import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedLife } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { formatFullDate } from "@/lib/utils";

export function Life() {
  const featured = getFeaturedLife();
  if (!featured) return null;

  return (
    <section className="mx-auto max-w-[88rem] px-5 md:px-10 lg:px-14 xl:px-20">
      <SectionHeading
        index="05"
        label="Life — Outside the Work"
        id="life"
        link={{ label: "All stories", href: "/life" }}
      />
      <Reveal>
        <Link
          href={`/life/${featured.slug}`}
          className="group mt-8 grid items-center gap-8 overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-muted md:grid-cols-2"
        >
          <div className="relative aspect-[4/3] md:h-full">
            <Image
              src={featured.cover}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <div className="p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
              {featured.category} · {formatFullDate(featured.date)}
            </p>
            <h3 className="mt-3 text-2xl font-semibold leading-snug tracking-tight">
              {featured.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {featured.excerpt}
            </p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm text-accent">
              Read the story
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>
      </Reveal>
    </section>
  );
}
