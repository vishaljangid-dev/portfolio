/** Join class names, dropping falsy values. Tiny local alternative to clsx. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

// Content dates are calendar dates ("2026-08-01"), which JS parses as UTC
// midnight. Formatting them in UTC keeps the day and month as written: in the
// visitor's local zone anyone west of UTC would see the previous day, and since
// some of these run in client components, server and browser would disagree.

/** Format an ISO date string as e.g. "Feb 2025". */
export function formatMonthYear(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Format an ISO date string as e.g. "Feb 12, 2025". */
export function formatFullDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
