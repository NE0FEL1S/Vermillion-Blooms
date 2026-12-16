import { Flower2, Headset, ShieldCheck, Truck } from "lucide-react";
import { formatPHP } from "@/lib/format";
import { site } from "@/lib/site";

const ITEMS = [
  { icon: Truck, title: "Free Delivery", text: `${site.deliveryArea}, orders ${formatPHP(site.freeDeliveryMin)}+` },
  { icon: ShieldCheck, title: "Secure GCash Payment", text: "Pay safely, right from your phone" },
  { icon: Flower2, title: "Fresh Flowers", text: "Hand-tied the day we deliver" },
  { icon: Headset, title: "Friendly Support", text: "Call or text us, every day" },
];

export function TrustStrip() {
  return (
    <section aria-label="Why shop with us" className="shell mt-12">
      <ul className="on-deep grid grid-cols-2 gap-y-8 rounded-[2rem] bg-mood-deep px-4 py-8 text-on-deep shadow-lift lg:grid-cols-4 lg:px-2">
        {ITEMS.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            data-reveal
            className="flex flex-col items-center px-3 text-center lg:border-l lg:border-on-deep/15 lg:first:border-l-0"
          >
            <Icon aria-hidden strokeWidth={1.5} className="size-8 text-mood-glow" />
            <h3 className="mt-3 text-sm font-semibold">{title}</h3>
            <p className="mt-0.5 text-xs text-on-deep-muted">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
