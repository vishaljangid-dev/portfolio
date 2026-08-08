/**
 * Static artwork for the Life page header — a road leaving town toward the
 * Aravalli ridges, which is where most of these stories start.
 *
 * Inline rather than a file so it uses the theme tokens and follows light/dark
 * without a second asset. Purely decorative: aria-hidden, no link.
 *
 * `slice` means it crops to fill whatever box it's given, so the container can
 * stretch to match the text column beside it without distorting the drawing.
 */
export function LifeArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      aria-hidden
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      {/* sun */}
      <circle cx="298" cy="86" r="26" className="fill-accent/80" />

      {/* far ridge */}
      <path
        d="M0 176 L54 150 L108 170 L166 132 L226 164 L288 140 L344 166 L400 148 L400 300 L0 300 Z"
        className="fill-foreground/[0.10]"
      />

      {/* near ridge */}
      <path
        d="M0 206 L70 182 L142 204 L214 178 L286 202 L352 184 L400 200 L400 300 L0 300 Z"
        className="fill-foreground/[0.18]"
      />

      {/* road, narrowing to the horizon */}
      <path
        d="M150 300 L188 196 L212 196 L250 300 Z"
        className="fill-foreground/[0.28]"
      />

      {/* centre line */}
      <g className="stroke-background" strokeWidth="3" strokeLinecap="round">
        <path d="M200 208 L200 222" />
        <path d="M200 236 L200 254" />
        <path d="M200 268 L200 292" />
      </g>

      {/* horizon */}
      <path
        d="M0 196 L400 196"
        className="stroke-foreground/20"
        strokeWidth="1"
      />

      {/* a couple of birds, because the sky was empty */}
      <g
        className="stroke-foreground/30"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      >
        <path d="M96 66 q7 -6 14 0" />
        <path d="M112 78 q6 -5 12 0" />
      </g>
    </svg>
  );
}
