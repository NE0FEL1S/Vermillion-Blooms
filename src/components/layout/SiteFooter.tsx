import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import { SocialIcon } from "@/components/brand/SocialIcon";
import { FOOTER_LINKS, site } from "@/lib/site";

const CARE_LINKS = [
  { label: "Delivery Info", href: "#delivery" },
  { label: "Track Order", href: "#track" },
  { label: "How to Order", href: "#how-to-order" },
  { label: "Flower Care", href: "#journal" },
  { label: "FAQs", href: "#help" },
];

const linkClass = "text-on-deep-muted transition-colors hover:text-on-deep";

export function SiteFooter() {
  return (
    <footer id="contact" className="on-deep bg-mood-deep text-on-deep">
      <div className="shell grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr]">
        <div data-reveal>
          {/* The full logo keeps its own blush backdrop, as a small panel on the wine. */}
          <Image
            src="/images/brand/logo-full.webp"
            alt="Vermillion Blooms, floral boutique"
            width={720}
            height={524}
            sizes="16rem"
            className="h-auto w-64 rounded-2xl shadow-soft ring-1 ring-white/15"
          />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-on-deep-muted">
            Hand-tied bouquets for every mood, delivered fresh across {site.deliveryArea}.
          </p>
          <ul className="mt-6 flex gap-2" aria-label="Social media">
            {site.socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  aria-label={`Vermillion Blooms on ${s.name}`}
                  className="grid size-11 place-items-center rounded-full ring-1 ring-on-deep/25 transition-colors hover:bg-on-deep hover:text-mood-deep"
                >
                  <SocialIcon name={s.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav data-reveal aria-labelledby="footer-quick">
          <h2 id="footer-quick" className="font-display text-xl font-semibold">
            Quick Links
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {FOOTER_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={linkClass}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav data-reveal aria-labelledby="footer-care">
          <h2 id="footer-care" className="font-display text-xl font-semibold">
            Customer Care
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {CARE_LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href} className={linkClass}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div data-reveal>
          <h2 className="font-display text-xl font-semibold">Get in Touch</h2>
          <ul className="mt-4 space-y-3.5 text-sm text-on-deep-muted">
            <li className="flex gap-3">
              <MapPin aria-hidden className="size-4 shrink-0 translate-y-0.5 text-mood-glow" />
              {site.location}
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden className="size-4 shrink-0 translate-y-0.5 text-mood-glow" />
              {site.phoneHref ? (
                <a href={site.phoneHref} className={linkClass}>
                  {site.phoneDisplay}
                </a>
              ) : (
                <span>{site.phoneDisplay}</span>
              )}
            </li>
            <li className="flex gap-3">
              <Clock aria-hidden className="size-4 shrink-0 translate-y-0.5 text-mood-glow" />
              {site.hours}
            </li>
            <li className="flex gap-3">
              <MessageCircle aria-hidden className="size-4 shrink-0 translate-y-0.5 text-mood-glow" />
              Order with your mobile number. We&rsquo;ll text you the details.
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-on-deep/15">
        <div className="shell flex flex-col items-center justify-between gap-2 py-6 text-xs text-on-deep-muted sm:flex-row">
          <p>© 2026 Vermillion Blooms. All rights reserved.</p>
          <p>Secure payments via GCash · Made with love in Cebu</p>
        </div>
      </div>
    </footer>
  );
}
