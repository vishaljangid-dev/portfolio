"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Search } from "lucide-react";

export type CommandItem = {
  label: string;
  href: string;
  group: string;
};

export function CommandMenu({ items }: { items: CommandItem[] }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const reduce = useReducedMotion();
  /** Where focus was before we opened, so we can hand it back on close. */
  const opener = useRef<HTMLElement | null>(null);

  // ⌘K / Ctrl+K toggles; Escape always closes. cmdk's bare <Command> doesn't
  // handle Escape itself — only <Command.Dialog> does — so we own it here.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => {
          if (!o) opener.current = document.activeElement as HTMLElement;
          return !o;
        });
      }
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Lock the page behind the overlay, and restore focus when it closes.
  useEffect(() => {
    if (!open) {
      opener.current?.focus?.();
      return;
    }
    const { overflow, paddingRight } = document.body.style;
    const barWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    // Compensate for the scrollbar so the page doesn't jump sideways.
    if (barWidth > 0) document.body.style.paddingRight = `${barWidth}px`;
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const groups = Array.from(new Set(items.map((i) => i.group)));

  return (
    <>
      <button
        type="button"
        aria-label="Open command menu"
        onClick={(e) => {
          opener.current = e.currentTarget;
          setOpen(true);
        }}
        className="hidden items-center gap-2 rounded-md border border-border px-2.5 py-1.5 text-sm text-muted transition-colors hover:bg-subtle hover:text-foreground sm:inline-flex"
      >
        <Search className="h-3.5 w-3.5" />
        <span className="hidden md:inline">Search</span>
        <kbd className="ml-1 hidden rounded bg-subtle px-1.5 font-mono text-[10px] text-muted md:inline">
          ⌘K
        </kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="cmd-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site search"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-background/70 p-4 pt-[14vh] backdrop-blur-md"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={reduce ? false : { opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="w-full max-w-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Command
                label="Site search"
                loop
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
              >
                <div className="flex items-center gap-3 border-b border-border px-4">
                  <Search className="h-4 w-4 shrink-0 text-muted" />
                  <Command.Input
                    autoFocus
                    placeholder="Search work, writing, life, pages…"
                    className="h-14 w-full bg-transparent text-sm outline-none placeholder:text-muted"
                  />
                  <kbd className="hidden shrink-0 rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline">
                    esc
                  </kbd>
                </div>

                <Command.List className="max-h-[min(60vh,26rem)] overflow-y-auto p-2">
                  <Command.Empty className="px-3 py-10 text-center text-sm text-muted">
                    Nothing matches that.
                  </Command.Empty>

                  {groups.map((group) => (
                    <Command.Group
                      key={group}
                      heading={group}
                      className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.15em] [&_[cmdk-group-heading]]:text-muted"
                    >
                      {items
                        .filter((i) => i.group === group)
                        .map((item) => (
                          <Command.Item
                            key={item.href + item.label}
                            value={`${item.group} ${item.label}`}
                            onSelect={() => go(item.href)}
                            className="cursor-pointer rounded-md px-3 py-2.5 text-sm text-foreground transition-colors data-[selected=true]:bg-subtle data-[selected=true]:text-accent"
                          >
                            {item.label}
                          </Command.Item>
                        ))}
                    </Command.Group>
                  ))}
                </Command.List>

                <div className="flex items-center gap-4 border-t border-border bg-subtle px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                  <span>↑↓ navigate</span>
                  <span>↵ open</span>
                  <span>esc close</span>
                </div>
              </Command>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
