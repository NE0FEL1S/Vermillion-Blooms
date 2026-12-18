interface SectionHeadingProps {
  id: string;
  before?: string;
  /** The one word (or two) set in the mood's accent colour. */
  accent: string;
  after?: string;
  subtitle?: string;
  eyebrow?: string;
  tone?: "light" | "dark";
  align?: "center" | "left";
  className?: string;
}

/** "Our Popular *Bouquets*": Cormorant heading with one accent-coloured word. */
export function SectionHeading({
  id,
  before,
  accent,
  after,
  subtitle,
  eyebrow,
  tone = "light",
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div data-reveal className={`${align === "center" ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow && (
        <p
          className={`mb-3 text-xs font-semibold uppercase tracking-[0.22em] ${dark ? "text-mood-glow" : "text-mood-ink"}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`font-display text-[2.1rem] font-medium leading-[1.05] tracking-tight text-balance sm:text-[2.6rem] ${dark ? "text-on-deep" : "text-fg"}`}
      >
        {before && <>{before} </>}
        <em className={`italic ${dark ? "text-mood-glow" : "text-mood-ink"}`}>{accent}</em>
        {after}
      </h2>
      {subtitle && (
        <p className={`mt-2 text-[0.95rem] leading-relaxed ${dark ? "text-on-deep-muted" : "text-fg-muted"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
