import type { LabProject } from "@/data/lab";
import { StatusBadge } from "./StatusBadge";

export function LabCard({ project }: { project: LabProject }) {
  const Wrapper = project.href ? "a" : "div";
  return (
    <Wrapper
      {...(project.href ? { href: project.href } : {})}
      className="group flex flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-accent/50"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold tracking-tight">{project.title}</h3>
        <StatusBadge status={project.status} />
      </div>
      <p className="mt-1 font-mono text-xs text-muted">{project.category}</p>
      <p className="mt-3 text-sm text-foreground/80">{project.description}</p>
    </Wrapper>
  );
}
