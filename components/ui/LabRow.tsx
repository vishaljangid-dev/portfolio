import { ArrowUpRight } from "lucide-react";
import type { LabProject } from "@/data/lab";
import { cn } from "@/lib/utils";
import { StatusBadge } from "./StatusBadge";

export function LabRow({ project }: { project: LabProject }) {
  const isLink = Boolean(project.href);
  const Wrapper = isLink ? "a" : "div";
  return (
    <Wrapper
      {...(isLink ? { href: project.href } : {})}
      className={cn(
        "group flex flex-col gap-3 border-b border-border py-6 first:border-t sm:flex-row-reverse sm:items-start sm:justify-between sm:gap-8",
        // Only rows that go somewhere get hover affordances.
        isLink && "transition-colors hover:bg-card/40",
      )}
    >
      <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end sm:gap-2 sm:text-right">
        <StatusBadge status={project.status} />
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
          {project.category}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <h3
          className={cn(
            "flex items-center gap-1.5 font-medium tracking-tight",
            isLink && "transition-colors group-hover:text-accent",
          )}
        >
          {project.title}
          {isLink && (
            <ArrowUpRight className="h-4 w-4 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
          )}
        </h3>
        <p className="mt-1 max-w-2xl text-sm text-muted">{project.description}</p>
      </div>
    </Wrapper>
  );
}
