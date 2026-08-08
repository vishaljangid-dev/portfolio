/**
 * The "Now" widget — a living status snapshot rendered as a bento panel.
 * Update `updated` whenever you refresh these.
 */
export const now = {
  updated: "2026-08", // YYYY-MM, rendered as "Updated Aug 2026"

  /** Two wide "focus" cards at the top of the panel. */
  focus: [
    {
      label: "Work",
      title: "Permissions and audit architecture on a pharma research platform",
      detail:
        "Ninth year on LakePharma's data & process management system — configurable schemas, field-level permissions, and an audit trail that has to hold up under review.",
    },
    {
      label: "Learning",
      title: "Agent architecture beyond the chat box",
      detail:
        "Working out how LLM features stay maintainable in a real product — retrieval grounding, tool boundaries, and keeping prompt logic out of the UI.",
    },
  ],

  /** Markets card — tracking Indian equities. */
  markets: {
    label: "Markets",
    focus: "Indian equities",
    note: "NSE · long-only, slow",
    horizon: "Multi-year positions, reviewed quarterly",
    /** Rendered as a small mono list in the card. */
    watching: ["Capital goods", "IT services", "Public banks"],
  },

  /** Riding card — motorcycle trips around Rajasthan. */
  riding: {
    label: "Riding",
    title: "Rajasthan, in segments",
    note: "Weekend routes out of Jaipur",
    lastRide: "Jaipur → Pushkar, 290 km",
    /** Distance covered this year against a loose annual target. */
    kmThisYear: 2400,
    kmTarget: 4000,
  },

  /** Mentoring card. */
  mentoring: {
    label: "Mentoring",
    context: "Juniors → seniors",
    title: "Code review as teaching",
    blurb:
      "Most of what makes someone senior is not syntax. It's knowing which decisions are expensive to reverse — and that only transfers in review.",
  },

  /** Lines streamed into the animated mono "log" bar at the bottom. */
  log: [
    "tracing an OAuth token refresh failure",
    "profiling a batch record job",
    "reviewing PRs against the field-type spec",
    "drafting a permissions migration",
    "planning a route to Jaisalmer",
  ],
} as const;
