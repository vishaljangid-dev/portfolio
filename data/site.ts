/**
 * Site-wide identity and contact info.
 */
export const site = {
  name: "Vishal Jangid",
  /** Short role shown under the name in the hero and nav. */
  role: "Principal Engineer & Technical Advisor",
  /** Three-word identity line. */
  tagline: ["Engineer.", "Architect.", "Rider."],
  /** One-line value proposition. */
  valueProp:
    "Systems that have to be correct, not just finished — pharmaceutical research platforms, enterprise distributor systems, and AI features that survive production. Nine years of it. Available for technical advisory and delivery work.",
  location: "Jaipur, India",
  builtNote: "Built in Jaipur. Architecture, code, and production support.",
  email: "vishaljangid@outlook.com",
  calendar: "https://cal.com/vishaljangid", // TODO: confirm or remove
  socials: {
    github: "https://github.com/vishaljangid-dev",
    linkedin: "https://www.linkedin.com/in/vishaljangid",
    x: "https://x.com/vishaljangid", // TODO: confirm or remove
  },
  url: "https://vishaljangid.in",
} as const;

/** Primary nav links (used by Nav and the command menu). */
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Lab", href: "/lab" },
  { label: "Writing", href: "/writing" },
  { label: "Life", href: "/life" },
  { label: "Contact", href: "/contact" },
] as const;
