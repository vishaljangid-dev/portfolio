"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";
import { CommandMenu, type CommandItem } from "./CommandMenu";

export function Nav({ commandItems }: { commandItems: CommandItem[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      {/* Three-track grid so the links stay optically centred regardless of how
          wide the identity block or the right-hand controls get. */}
      <nav className="mx-auto grid h-16 max-w-[88rem] grid-cols-[auto_1fr_auto] items-center gap-4 px-5 md:px-10 lg:px-14 xl:px-20">
        {/* identity */}
        <Link href="/" className="flex min-w-0 flex-col justify-center">
          <span className="truncate text-sm font-semibold leading-tight tracking-[0.03em]">
            {site.name}
          </span>
          <span className="hidden truncate font-mono text-[10px] uppercase leading-tight tracking-[0.15em] text-muted sm:block">
            {site.role}
          </span>
        </Link>

        {/* links */}
        <div className="hidden items-center justify-center gap-0.5 lg:flex">
          {navLinks.map((link) => {
            const base = link.href.split("#")[0] || "/";
            const isHashOnHome = link.href.includes("#") && base === "/";
            const active = isHashOnHome
              ? false
              : base === "/"
                ? pathname === "/"
                : pathname.startsWith(base);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm transition-colors hover:bg-subtle",
                  active ? "text-accent" : "text-muted hover:text-foreground",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* controls */}
        <div className="flex items-center justify-end gap-2">
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.15em] text-muted xl:inline">
            {site.location}
          </span>
          <CommandMenu items={commandItems} />
          <ThemeToggle />
          <Link
            href="/contact"
            className="hidden whitespace-nowrap rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 sm:inline-flex"
          >
            Get in touch
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="mx-auto flex max-w-[88rem] flex-col px-5 py-3 md:px-8 xl:px-12">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2.5 text-sm text-muted hover:bg-subtle hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-md bg-accent px-3 py-2.5 text-center text-sm font-medium text-accent-foreground"
            >
              Get in touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
