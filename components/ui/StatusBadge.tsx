import type { LabStatus } from "@/data/lab";
import { cn } from "@/lib/utils";

const styles: Record<LabStatus, string> = {
  "Won Award":
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  Active:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  Completed: "border-border bg-subtle text-muted",
};

export function StatusBadge({ status }: { status: LabStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        styles[status],
      )}
    >
      {status === "Active" && (
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
      )}
      {status}
    </span>
  );
}
