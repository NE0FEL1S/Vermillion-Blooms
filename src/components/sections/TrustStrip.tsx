import { Headset, Heart, ShieldCheck } from "lucide-react";
import { formatPHP } from "@/lib/format";
import { site } from "@/lib/site";

/**
 * Delivery truck in the lucide line style, but filled: a white cargo box with
 * a pink heart, a white cab, and wheels and window in the band's wine.
 */
function DeliveryTruck({ strokeWidth = 1.5, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="1.75" y="5.25" width="12.5" height="11" rx="1.75" fill="#fff" />
      <path d="M14.25 8.75h3.4a1 1 0 0 1 .8.4l2.65 3.5a1 1 0 0 1 .2.6v2.5a.5.5 0 0 1-.5.5h-6.55z" fill="#fff" />
      <path d="M15.9 10.4h1.5l1.5 2h-3z" style={{ fill: "var(--mood-deep)" }} stroke="none" />
      <path
        d="M8 13.2l-2-1.9a1.15 1.15 0 0 1 1.6-1.65l.4.4.4-.4a1.15 1.15 0 0 1 1.6 1.65z"
        fill="#e0587f"
        stroke="none"
      />
      <circle cx="6.5" cy="17.5" r="2" style={{ fill: "var(--mood-deep)" }} />
      <circle cx="17.5" cy="17.5" r="2" style={{ fill: "var(--mood-deep)" }} />
    </svg>
  );
}

const ITEMS = [
  { icon: DeliveryTruck, title: "Free Delivery", text: `${site.deliveryArea}, orders ${formatPHP(site.freeDeliveryMin)}+` },
  { icon: ShieldCheck, title: "Secure GCash Payment", text: "Pay safely, right from your phone" },
  { icon: Heart, title: "Fresh Flowers", text: "Hand-tied the day we deliver" },
  { icon: Headset, title: "Friendly Support", text: "Call or text us, every day" },
];

/**
 * Wine band with rounded corners, tucked 1rem up into the hero so the hero's
 * colour shows behind its top corners (no side space: it runs edge to edge).
 */
export function TrustStrip() {
  return (
    <section
      id="discover"
      aria-label="Why shop with us"
      className="on-deep relative z-10 -mt-4 rounded-[1.25rem] bg-mood-deep text-on-deep"
    >
      <ul className="shell grid grid-cols-2 gap-y-7 py-7 lg:grid-cols-4">
        {ITEMS.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            data-reveal
            className="flex flex-col items-center px-3 text-center lg:border-l lg:border-on-deep/15 lg:first:border-l-0"
          >
            <Icon aria-hidden strokeWidth={1.5} className="size-7 text-mood-glow" />
            <h3 className="mt-2.5 text-sm font-semibold">{title}</h3>
            <p className="mt-0.5 text-xs text-on-deep-muted">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
