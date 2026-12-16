/**
 * Store details in one place. Anything marked PLACEHOLDER must be confirmed
 * before launch. There is deliberately no email: customers leave a mobile
 * number and the shop texts them their order details.
 */
export const site = {
  name: "Vermillion Blooms",
  tagline: "Let your feelings bloom.",
  location: "Cebu City, Cebu, Philippines",
  deliveryArea: "Metro Cebu",
  /** Free delivery threshold in pesos. PLACEHOLDER */
  freeDeliveryMin: 2500,
  phoneDisplay: "0981 569 3884",
  phoneHref: "tel:+639815693884" as string | null,
  /** PLACEHOLDER */
  hours: "Daily, 8:00 AM – 8:00 PM",
  socials: [
    { name: "Facebook", href: "https://www.facebook.com/arbien.armenion.77" },
    { name: "Instagram", href: "https://www.instagram.com/etherealbien" },
    { name: "TikTok", href: "https://www.tiktok.com/@arbien_" },
  ] as const,
} as const;

/** Header and mobile menu. */
export const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "Shop", href: "#bouquets" },
  { label: "Services", href: "#services" },
  { label: "Journal", href: "#journal" },
] as const;

/** Footer quick links: the header's plus About and Contact. */
export const FOOTER_LINKS = [
  ...NAV_LINKS,
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;
