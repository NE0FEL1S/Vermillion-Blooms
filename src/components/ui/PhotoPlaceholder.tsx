import { Flower2 } from "lucide-react";

/** Mood-tinted stand-in for a photo that hasn't been supplied yet. */
export function PhotoPlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_40%,var(--mood-light),var(--tint)_70%)] ${className}`}
    >
      <Flower2 aria-hidden strokeWidth={1} className="size-16 text-mood-ink/50" />
    </div>
  );
}
