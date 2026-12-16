import type { LucideIcon } from "lucide-react";

interface IconFeatureProps {
  icon: LucideIcon;
  title: string;
  text?: string;
}

/** Round tinted badge + label, used by Why Choose Us and Services. */
export function IconFeature({ icon: Icon, title, text }: IconFeatureProps) {
  return (
    <li data-reveal className="group flex flex-col items-center text-center">
      <span className="grid size-[4.5rem] place-items-center rounded-full bg-tint text-mood-ink ring-1 ring-line transition-transform duration-500 motion-safe:group-hover:-translate-y-1">
        <Icon aria-hidden strokeWidth={1.5} className="size-7" />
      </span>
      <h3 className="mt-4 text-[0.95rem] font-semibold text-fg">{title}</h3>
      {text && <p className="mt-1 max-w-[16rem] text-sm leading-relaxed text-fg-muted">{text}</p>}
    </li>
  );
}
