import { ArrowRight } from "lucide-react";

type Variant = "primary" | "deep" | "outline" | "light" | "ghost-light";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-mood-ink text-white hover:bg-mood-deep",
  deep: "bg-mood-deep text-white hover:bg-mood-ink",
  outline: "border border-mood-ink text-mood-ink hover:bg-mood-ink hover:text-white",
  light: "bg-on-deep text-mood-deep hover:bg-white",
  "ghost-light": "border border-on-deep/40 text-on-deep hover:bg-on-deep/10",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return [
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold",
    "transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60",
    VARIANTS[variant],
    extra,
  ].join(" ");
}

interface ButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  arrow?: boolean;
}

/** Pill link styled as a button, with the reference's trailing arrow. */
export function ButtonLink({ variant = "primary", arrow = true, className = "", children, ...rest }: ButtonLinkProps) {
  return (
    <a className={buttonClass(variant, `group/btn ${className}`)} {...rest}>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-300 motion-safe:group-hover/btn:translate-x-0.5"
        />
      )}
    </a>
  );
}
