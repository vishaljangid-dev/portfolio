"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import type { Stat } from "@/data/stats";

export function StatCounter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    // Reduced-motion users see the final value directly (derived below).
    if (!inView || reduce) return;
    const controls = animate(0, stat.value, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, reduce, stat.value]);

  const shown = reduce ? stat.value : Math.round(display);

  return (
    <div ref={ref}>
      <div className="font-mono text-3xl font-semibold tracking-tight sm:text-4xl">
        {stat.prefix}
        {shown}
        {stat.suffix}
      </div>
      <div className="mt-1 text-sm text-muted">{stat.label}</div>
    </div>
  );
}
