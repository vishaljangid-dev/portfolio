import { labProjects } from "@/data/lab";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LabRow } from "@/components/ui/LabRow";
import { Reveal } from "@/components/ui/Reveal";

export function LabGrid() {
  const projects = labProjects.slice(0, 3);

  return (
    <section className="mx-auto max-w-[88rem] px-5 md:px-10 lg:px-14 xl:px-20">
      <SectionHeading
        index="03"
        label="Lab — Side Quests"
        headline="Where I build things that don't have a brief yet."
        link={{ label: "All experiments", href: "/lab" }}
      />
      <div className="mt-8">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.05}>
            <LabRow project={project} />
          </Reveal>
        ))}
      </div>
      <p className="mt-6 max-w-2xl text-sm text-muted">
        Some experiments become client solutions. Some stay as internal tools. Some
        just teach me something useful.
      </p>
    </section>
  );
}
