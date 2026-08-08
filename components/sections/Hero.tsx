import { site } from "@/data/site";
import { stats } from "@/data/stats";
import { Reveal } from "@/components/ui/Reveal";
import { HeroArt } from "@/components/ui/HeroArt";

export function Hero() {
  return (
    <section className="mx-auto max-w-[88rem] px-5 md:px-10 lg:px-14 xl:px-20 pt-10 pb-16 sm:pt-16">
      <Reveal>
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Available for advisory &amp; delivery engagements
        </div>
      </Reveal>

      <div className="mt-8 grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <Reveal delay={0.05}>
            <h1 className="text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl">
              {site.tagline.map((word, i) => (
                <span
                  key={word}
                  className="block"
                  style={{ color: i === site.tagline.length - 1 ? "var(--accent)" : undefined }}
                >
                  {word}
                </span>
              ))}
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-md text-base text-foreground/70">
              {site.valueProp}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <HeroArt className="mx-auto h-56 w-56 sm:h-72 sm:w-72 lg:h-80 lg:w-80" />
        </Reveal>
      </div>

      <Reveal delay={0.2}>
        <div className="mt-14 flex flex-wrap gap-x-12 gap-y-6 border-t border-border pt-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-mono text-2xl font-semibold tracking-tight sm:text-3xl">
                {stat.display}
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
