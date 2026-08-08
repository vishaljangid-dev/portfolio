/**
 * Hero illustration — four stacked isometric planes threaded by a single
 * vertical line.
 *
 * It's a picture of the work rather than decoration: the planes are the
 * four-layer permissions model (profile, user, criteria, field), and the line
 * running through all of them is the audit trail — the one thing that has to
 * hold across every layer. The topmost plane and its node carry the accent.
 *
 * Drawn inline rather than loaded as a file so it can use the theme tokens and
 * follow light/dark without a second asset.
 */
export function HeroArt({ className }: { className?: string }) {
  const planes = ["profile", "user", "criteria", "field"];

  // Half-width / half-height of each rhombus, and the vertical step between.
  const hw = 132;
  const hh = 44;
  const first = 112;
  const step = 68;

  return (
    <svg
      viewBox="0 0 400 400"
      role="img"
      aria-label="Four stacked layers threaded by a single line — a permissions model and its audit trail"
      className={className}
    >
      {/* the thread running through every layer */}
      <line
        x1="200"
        y1="46"
        x2="200"
        y2="372"
        strokeDasharray="3 6"
        strokeWidth="1.5"
        className="stroke-foreground/25"
      />

      {planes.map((label, i) => {
        const cy = first + i * step;
        const top = i === 0;
        const points = [
          `200,${cy - hh}`,
          `${200 + hw},${cy}`,
          `200,${cy + hh}`,
          `${200 - hw},${cy}`,
        ].join(" ");

        return (
          <g key={label}>
            <polygon
              points={points}
              strokeWidth="1.5"
              className={`fill-card ${
                top ? "stroke-accent" : "stroke-foreground/25"
              }`}
            />

            {/* short tick on the left edge, marking the layer */}
            <line
              x1={200 - hw - 16}
              y1={cy}
              x2={200 - hw - 4}
              y2={cy}
              strokeWidth="1.5"
              className={top ? "stroke-accent" : "stroke-foreground/25"}
            />

            {/* node where the thread crosses this layer */}
            <circle
              cx="200"
              cy={cy}
              r={top ? 5 : 3.5}
              className={top ? "fill-accent" : "fill-foreground/30"}
            />
          </g>
        );
      })}
    </svg>
  );
}
