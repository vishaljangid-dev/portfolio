import { ArrowUpRight } from "lucide-react";
import type { LabProject } from "@/data/lab";
import { StatusBadge } from "./StatusBadge";

export function LabRow({ project }: { project: LabProject }) {
  const Wrapper = project.href ? "a" : "div";
  return (
    <Wrapper
      {...(project.href ? { href: project.href } : {})}
      className="group flex flex-col gap-3 border-b border-border py-6 transition-colors first:border-t hover:bg-card/40 sm:flex-row-reverse sm:items-start sm:justify-between sm:gap-8"
    >
      <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end sm:gap-2 sm:text-right">
        <StatusBadge status={project.status} />
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
          {project.category}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="flex items-center gap-1.5 font-medium tracking-tight transition-colors group-hover:text-accent">
          {project.title}
          <ArrowUpRight className="h-4 w-4 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
        </h3>
        <p className="mt-1 max-w-2xl text-sm text-muted">{project.description}</p>
      </div>
    </Wrapper>
  );
}
