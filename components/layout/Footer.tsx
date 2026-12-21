import Link from "next/link";
import { site } from "@/data/site";
import { getRecentPosts } from "@/lib/content";

export function Footer() {
  const columns = [
    {
      heading: "Work",
      links: [
        { label: "LakePharma DPM", href: "/work/lakepharma-dpm" },
        { label: "Red Bull — WingTips", href: "/work/redbull-wingtips" },
        { label: "AI Assistant", href: "/work/ai-conversational-assistant" },
        { label: "All work", href: "/work" },
      ],
    },
    {
      heading: "Writing",
      // Real posts, newest first — the archive's category filter isn't
      // linkable, so topic links here would all land on the same page.
      links: [
        ...getRecentPosts(3).map((p) => ({
          label: p.title,
          href: `/writing/${p.slug}`,
        })),
        { label: "All writing", href: "/writing" },
      ],
    },
    {
      heading: "More",
      links: [
        { label: "Lab", href: "/lab" },
        { label: "Life", href: "/life" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ];

  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-[88rem] gap-10 px-5 md:px-10 lg:px-14 xl:px-20 py-14 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <p className="text-sm font-semibold tracking-tight">{site.name}</p>
          <p className="mt-2 max-w-[16rem] text-sm text-muted">{site.builtNote}</p>
        </div>
        {columns.map((col) => (
          <div key={col.heading}>
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              {col.heading}
            </p>
            <ul className="mt-3 space-y-2">
              {col.links.map((link) => (
                <li key={link.label + link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/80 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-[88rem] px-5 md:px-10 lg:px-14 xl:px-20 py-6 text-xs text-muted">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
