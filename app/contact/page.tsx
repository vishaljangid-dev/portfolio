import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Available for technical advisory, architecture review, and scoped delivery. Based in Jaipur, working with clients globally.",
};

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "LinkedIn", value: "in/vishaljangid", href: site.socials.linkedin },
  { label: "GitHub", value: "vishaljangid-dev", href: site.socials.github },
];

const facts = [
  { label: "Based in", value: "Jaipur, India — IST" },
  { label: "Overlap", value: "Regular US hours" },
  { label: "Reply", value: "Within a day or two" },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[88rem] px-5 pb-24 pt-16 md:px-10 lg:px-14 xl:px-20">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        <span className="text-accent">Contact</span> — Start a conversation
      </p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* ---- left ---------------------------------------------------- */}
        <div>
          <Reveal>
            <h1 className="max-w-xl text-balance text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl xl:text-[2.75rem]">
              Start with the <span className="text-accent">problem</span>, not
              the brief.
            </h1>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-6 inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Taking a limited number of engagements
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-foreground/80">
              I&apos;m most useful when something is already real — a system
              that has to be correct, an integration nobody wants to touch, a
              platform that has started to fight back.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              Describe what&apos;s going wrong and I can usually tell you within
              a day or two whether I&apos;m the right person for it — and who
              is, if I&apos;m not.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <ul className="mt-12 space-y-1">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group flex items-baseline gap-4 border-b border-border py-3 transition-colors hover:border-accent"
                  >
                    <span className="w-20 shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      {c.label}
                    </span>
                    <span className="inline-flex min-w-0 items-baseline gap-1.5 truncate text-base tracking-tight transition-colors group-hover:text-accent">
                      {c.value}
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 self-center text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.22}>
            <dl className="mt-10 space-y-2.5">
              {facts.map((f) => (
                <div key={f.label} className="flex items-baseline gap-4">
                  <dt className="w-20 shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    {f.label}
                  </dt>
                  <dd className="text-sm text-foreground/70">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* ---- right --------------------------------------------------- */}
        <Reveal delay={0.12}>
          <ContactForm />
        </Reveal>
      </div>
    </div>
  );
}
