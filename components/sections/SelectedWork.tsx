import { getFeaturedWork } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkCard } from "@/components/ui/WorkCard";
import { Reveal } from "@/components/ui/Reveal";

export function SelectedWork() {
  const work = getFeaturedWork();

  return (
    <section className="mx-auto max-w-[88rem] px-5 md:px-10 lg:px-14 xl:px-20">
      <SectionHeading
        index="02"
        label="Work — Selected Work"
        headline={
          <>
            Nine years of making software people actually use.{" "}
            <span className="text-muted">Three that say the most.</span>
          </>
        }
        link={{ label: "View all work", href: "/work" }}
      />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {work.map((w, i) => (
          <Reveal key={w.slug} delay={i * 0.05}>
            <WorkCard work={w} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
