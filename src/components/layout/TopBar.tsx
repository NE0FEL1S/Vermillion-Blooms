import { Truck } from "lucide-react";
import { formatPHP } from "@/lib/format";
import { site } from "@/lib/site";

export function TopBar() {
  return (
    <div className="on-deep bg-mood-deep text-on-deep">
      <div className="shell flex min-h-9 items-center justify-between gap-4 py-1.5 text-xs">
        <p className="flex items-center gap-2">
          <Truck aria-hidden className="size-4 shrink-0 text-mood-glow" />
          <span>
            <span className="hidden sm:inline">Free delivery in {site.deliveryArea} on orders over </span>
            <span className="sm:hidden">Free delivery over </span>
            <strong className="font-semibold">{formatPHP(site.freeDeliveryMin)}</strong>
          </span>
        </p>
        <nav aria-label="Utility">
          <ul className="flex items-center divide-x divide-on-deep/30">
            <li>
              <a href="#track" className="px-3 underline-offset-4 hover:underline">
                Track Order
              </a>
            </li>
            <li>
              <a href="#help" className="pl-3 underline-offset-4 hover:underline">
                Help
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
