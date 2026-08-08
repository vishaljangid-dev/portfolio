/**
 * Lab — experimental / side projects, separate from polished case studies.
 */
export type LabStatus = "Won Award" | "Active" | "Completed";

export type LabProject = {
  title: string;
  category: string;
  description: string;
  status: LabStatus;
  href?: string;
};

export const labProjects: LabProject[] = [
  {
    title: "Acomm",
    category: "Real-time · Infrastructure",
    description:
      "Real-time platform on Socket.io, deployed end to end on AWS — Elastic IP, Nginx reverse proxy, PM2, Certbot SSL.",
    status: "Active",
    href: "#",
  },
  {
    title: "UIT Hub",
    category: "Salesforce · OAuth",
    description:
      "Portal surfacing live Salesforce data, with the entire OAuth exchange routed server-side to keep tokens off the client.",
    status: "Completed",
    href: "#",
  },
  {
    title: "AI CRM Insights",
    category: "AI · CRM",
    description:
      "Prototype pairing FastAPI, an LLM analysis layer, and Supabase over Salesforce data — grounded in retrieved records so answers stay checkable.",
    status: "Active",
    href: "#",
  },
  {
    title: "JWT Key Autopsy",
    category: "Debugging · Write-up",
    description:
      "A Salesforce private key silently truncated by the environment variable layer, and the auth error that pointed at entirely the wrong thing.",
    status: "Completed",
    href: "/writing/the-error-was-lying",
  },
];
