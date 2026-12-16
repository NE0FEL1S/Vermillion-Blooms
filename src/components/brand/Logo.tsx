/**
 * Placeholder lockup: a "V" monogram + Cormorant wordmark drawn in currentColor
 * so it recolours with the mood. Swap for the real logo once a transparent
 * SVG/PNG is supplied (the current file sits on a solid navy background).
 */
export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const main = tone === "dark" ? "text-mood-deep" : "text-on-deep";
  const accent = tone === "dark" ? "text-mood-ink" : "text-mood-glow";
  return (
    <span className={`inline-flex items-center gap-3 ${main} ${className}`}>
      <svg viewBox="0 0 48 48" aria-hidden className="size-11 shrink-0">
        <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="24" cy="24" r="18.5" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
        {/* petals */}
        <g className={accent} fill="currentColor">
          <path d="M24 5.5c1.6 1.6 1.6 3.9 0 5.5-1.6-1.6-1.6-3.9 0-5.5Z" />
          <path d="M9.5 15c2.2-.2 3.9 1.2 4.3 3.4-2.2.2-3.9-1.2-4.3-3.4Z" />
          <path d="M38.5 15c-.4 2.2-2.1 3.6-4.3 3.4.4-2.2 2.1-3.6 4.3-3.4Z" />
        </g>
        <text
          x="24"
          y="31.5"
          textAnchor="middle"
          fill="currentColor"
          style={{ font: "500 20px var(--font-cormorant), serif" }}
        >
          V
        </text>
      </svg>
      <span className="flex flex-col font-display leading-[0.95]">
        <span className="text-[1.35rem] font-semibold tracking-wide">Vermillion</span>
        <span className={`text-[1.05rem] italic ${accent}`}>Blooms</span>
      </span>
    </span>
  );
}
