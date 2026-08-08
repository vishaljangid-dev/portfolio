import type { Metadata } from "next";
import { labProjects } from "@/data/lab";
import { LabRow } from "@/components/ui/LabRow";
import { Reveal } from "@/components/ui/Reveal";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export const metadata: Metadata = {
  title: "Lab",
  description: "Experiments and side projects — some become products, some just teach me something.",
};

export default function LabArchive() {
  return (
    <>
    <div className="mx-auto max-w-[88rem] px-5 md:px-10 lg:px-14 xl:px-20 py-16">
      <header className="border-b border-border pb-8">
        <p className="font-mono text-sm text-accent">Lab</p>
        <h1 className="mt-2 text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl xl:text-5xl">
          Experiments
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          Some experiments become client solutions. Some stay as internal tools. Some
          just teach me something useful.
        </p>
      </header>
      <div className="mt-10">
        {labProjects.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.04}>
            <LabRow project={project} />
          </Reveal>
        ))}
      </div>
    </div>
    <ClosingCTA />
    </>
  );
}
