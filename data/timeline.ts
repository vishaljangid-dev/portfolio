/**
 * Career timeline for the Work page — employers and independent work, newest
 * first, each with the projects that sat underneath it.
 */

export type TimelineProject = {
  title: string;
  /** Single meta line: scale, client, role — whatever is true and specific. */
  meta: string;
  /** Internal case-study route, if one exists. */
  href?: string;
  /** Small mono sub-label under the title. */
  kicker?: string;
  /** Marks the two or three worth reading first. */
  featured?: boolean;
};

export type TimelineEntry = {
  org: string;
  /** Badge shown next to the org name. */
  kind: "Employment" | "Independent" | "Education";
  role: string;
  period: string;
  summary: string;
  projects: TimelineProject[];
};

export const timeline: TimelineEntry[] = [
  {
    org: "Independent",
    kind: "Independent",
    role: "Consulting · Technical Advisory · Delivery",
    period: "2024 — Present",
    summary:
      "Where I take on work outside the day job — integration problems, production infrastructure, and AI features that need to survive contact with real users. Some of it becomes a long engagement; some of it stays a prototype that taught me something.",
    projects: [
      {
        title: "AI Conversational Assistant",
        kicker: "Case study",
        meta: "React · FastAPI · OpenAI — streaming responses, prompt logic decoupled from the UI",
        href: "/work/ai-conversational-assistant",
        featured: true,
      },
      {
        title: "Acomm",
        kicker: "Real-time · Infrastructure",
        meta: "Socket.io platform deployed end to end on AWS — Elastic IP, Nginx, PM2, Certbot SSL",
      },
      {
        title: "UIT Hub",
        kicker: "Salesforce · OAuth",
        meta: "Portal on live Salesforce data, OAuth exchange routed server-side to keep tokens off the client",
      },
      {
        title: "AI CRM Insights",
        kicker: "Prototype",
        meta: "FastAPI + LLM analysis + Supabase over Salesforce data, grounded in retrieved records",
      },
    ],
  },
  {
    org: "A3logics (India) Pvt Ltd",
    kind: "Employment",
    role: "Software Engineer — Full Stack",
    // TODO: confirm — your resume reads "Oct 2017 – 2026". Set the end date or
    // change this to "Oct 2017 — Present" depending on where you've landed.
    period: "Oct 2017 — 2026",
    summary:
      "Nine years building enterprise applications in React, Next.js, Node.js, and Laravel — most of it on a single pharmaceutical research platform for a US client, where correctness mattered more than velocity and I stayed long enough to live with my own decisions.",
    projects: [
      {
        title: "LakePharma DPM",
        kicker: "Case study",
        meta: "Client: LakePharma (US pharmaceutical research) · Role: Core full-stack developer, team of 10",
        href: "/work/lakepharma-dpm",
        featured: true,
      },
      {
        title: "Four-layer permissions system",
        kicker: "Architecture",
        meta: "Profile, user, criteria, and field-level access over a user-configurable schema",
      },
      {
        title: "Audit trail & activity logger",
        kicker: "Architecture",
        meta: "System-wide change tracking — the record that makes the platform defensible under review",
      },
      {
        title: "Configurable field-type system",
        kicker: "Platform",
        meta: "27 custom field types with their own behaviour and validation, no engineering ticket required",
      },
      {
        title: "SSO & notification layer",
        kicker: "Platform",
        meta: "Single identity across client applications · RabbitMQ-backed task and to-do delivery",
      },
      {
        title: "Batch record processing",
        kicker: "Backend",
        meta: "High-volume data operations in Node.js and MongoDB",
      },
    ],
  },
  {
    org: "WeDig Techsolutions Pvt Ltd",
    kind: "Employment",
    role: "Web Developer",
    period: "Jul 2014 — Oct 2017",
    summary:
      "Analytics, surveys, reporting, and incentive management systems for live client applications — including two platforms for Red Bull North America, built by a team of three.",
    projects: [
      {
        title: "Red Bull — WingTips",
        kicker: "Case study",
        meta: "Client: Red Bull North America · Offline-first distributor incentive platform · Team of 3",
        href: "/work/redbull-wingtips",
        featured: true,
      },
      {
        title: "Red Bull — DP Evolution",
        kicker: "Case study",
        meta: "Client: Red Bull North America · Automated distributor scoring and benchmarking · Team of 3",
        href: "/work/redbull-dp-evolution",
        featured: true,
      },
      {
        title: "Dashboards & reporting tools",
        kicker: "Frontend",
        meta: "Interactive reporting interfaces with amChart and PHPExcel data visualisation and export",
      },
      {
        title: "REST API work",
        kicker: "Backend",
        meta: "Node.js and MySQL APIs supporting analytics and survey products",
      },
    ],
  },
];

/** Education, rendered as cards below the timeline. */
export const education = [
  {
    abbr: "MCA",
    qualification: "Master of Computer Application",
    institution: "Compucom Institute of Information Technology & Management",
    location: "Jaipur",
  },
  {
    abbr: "BCA",
    qualification: "Bachelor of Computer Application",
    institution: "Drishti College of Technical Education",
    location: "Jaipur",
  },
];

/** Headline claims shown as an arrow list under the page intro. */
export const workHighlights = [
  "Nine years on a single pharmaceutical research platform for a US client — permissions, audit, and configurable data schemas under real regulatory weight.",
  "Two platforms for Red Bull North America: an offline-first distributor incentive system and an automated scoring and benchmarking programme.",
  "A four-layer permissions model and a system-wide audit trail, both designed early and still in production years later.",
  "Production AI features on FastAPI and the OpenAI API — response streaming, prompt architecture, and conversation state kept out of the UI.",
];

/** Capability tags shown in the availability panel. */
export const capabilities = [
  "Technical advisory & architecture review",
  "Permissions & audit architecture",
  "Salesforce / CRM integration",
  "AI feature delivery",
  "Legacy modernisation",
  "AWS deployment & production support",
];
