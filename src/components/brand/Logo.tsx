import Image from "next/image";

/**
 * Header lockup: the round "V" medallion from the crest (navy disc, gold ring,
 * so it reads on every mood) beside the Cormorant wordmark, which takes the
 * mood's colours. The full crest is used in the footer.
 */
export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const main = tone === "dark" ? "text-mood-deep" : "text-on-deep";
  const accent = tone === "dark" ? "text-mood-ink" : "text-mood-glow";
  return (
    <span className={`inline-flex items-center gap-3 ${main} ${className}`}>
      <Image src="/images/brand/mark.webp" alt="" width={96} height={96} className="size-11 shrink-0" />
      <span className="flex flex-col font-display leading-[0.95]">
        <span className="text-[1.35rem] font-semibold tracking-wide">Vermillion</span>
        <span className={`text-[1.05rem] italic ${accent}`}>Blooms</span>
      </span>
    </span>
  );
}
