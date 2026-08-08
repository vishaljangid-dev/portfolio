/**
 * Recommendations, quoted verbatim, from any platform.
 *
 * These are other people's words about a real person — do not paraphrase,
 * trim, or "improve" the `quote` text. If a wording change is wanted, it has
 * to come from the author, not from here.
 *
 * To add one: copy a block below, set `source` to wherever it came from, and
 * link `verifyUrl` at the recommendation itself if it's publicly viewable.
 * For anything private (email, WhatsApp, a DM), get written permission from
 * the author before publishing their name and words, and leave `verifyUrl`
 * off — an unverifiable claim is better than a broken link.
 */
export type RecommendationSource =
  | "LinkedIn"
  | "Upwork"
  | "Fiverr"
  | "GitHub"
  | "Email"
  | "Direct";

export type Recommendation = {
  name: string;
  /** Leading claim from their title/headline — kept short for the card. */
  role: string;
  /** How you worked together, in their words where possible. */
  relationship: string;
  date: string;
  /** Verbatim. Newlines preserved as written. */
  quote: string;
  /** Where it was given. Shown as a badge on the card. */
  source: RecommendationSource;
  /** Their profile, if they have a public one. */
  profile?: string;
  /** Direct link to the recommendation itself, if publicly viewable. */
  verifyUrl?: string;
};

export const recommendations: Recommendation[] = [
  {
    name: "Parmanand Sharma",
    role: "Certified AWS Architect · Full-Stack · AI & LLM Integration",
    relationship: "Senior to Vishal, but didn't manage directly",
    date: "April 2026",
    quote:
      "It is rare to come across a standout talent like Vishal. I had the pleasure of working with them while they tackled complex full-stack challenges using PHP, Laravel, and Node.js. What truly set them apart was their proactive approach to AI models integration and building autonomous AI agents. Despite being a junior, Vishal demonstrated a deep understanding of database management across both MySQL and MongoDB, always ensuring our data structures were efficient and scalable. Their enthusiasm for emerging tech is contagious, and I would recommend them without hesitation for any team pushing the boundaries of modern web development.",
    source: "LinkedIn",
    profile: "https://www.linkedin.com/in/parmanand-sharma/",
    verifyUrl:
      "https://www.linkedin.com/in/vishaljangid/details/recommendations/",
  },
  {
    name: "Kishore Asudani",
    role: "Technical PM @ Publicis Sapient · Ex-Builder.ai",
    relationship: "Managed Vishal directly",
    date: "June 2025",
    quote:
      "Vishal has excellent coding and problem solving skills.\nHe is dedicated to team's success and a worked as key team player within my team.\nI would highly recommend him for his expertise in php and javascript based frameworks.",
    source: "LinkedIn",
    profile: "https://www.linkedin.com/in/kishore-asudani/",
    verifyUrl:
      "https://www.linkedin.com/in/vishaljangid/details/recommendations/",
  },

  // --- Template: copy, fill in, delete this comment ------------------------
  // {
  //   name: "Client Name",
  //   role: "Founder, Company",
  //   relationship: "Hired Vishal for a 3-month integration build",
  //   date: "September 2026",
  //   quote: "Their exact words, unedited.",
  //   source: "Upwork",              // or "Email", "Direct", "GitHub", ...
  //   profile: "https://...",        // optional
  //   verifyUrl: "https://...",      // optional — omit if not public
  // },
];
