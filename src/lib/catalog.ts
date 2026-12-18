import type { MoodId } from "./moods";

export interface Bouquet {
  id: string;
  name: string;
  moodId: MoodId;
  /** Short line under the name, e.g. stem count. */
  detail: string;
  /** Price in whole pesos. PLACEHOLDER — benchmarked against Cebu florists, confirm before launch. */
  price: number;
  /** Cut-out bouquet (transparent background). */
  image?: string;
  alt: string;
}

/*
 * Placeholder prices for a mid-premium Cebu City florist (Dec 2026 research):
 * local roses ≈ ₱500–1,000 a dozen at market, premium wrapped bouquets ≈ ₱1,200–3,000,
 * sunflower bouquets ≈ ₱1,200–1,500. Peonies and anemones are imported, so higher.
 */
export const BOUQUETS: Bouquet[] = [
  {
    id: "peony-dreams",
    name: "Peony Dreams",
    moodId: "peony-dreams",
    detail: "10 imported pink peonies",
    price: 3850,
    image: "/images/hero/peony-dreams.webp",
    alt: "Blush pink peony bouquet with a satin bow",
  },
  {
    id: "eternal-roses",
    name: "Eternal Roses",
    moodId: "eternal-roses",
    detail: "12 red roses, baby's breath",
    price: 1950,
    image: "/images/hero/eternal-roses.webp",
    alt: "Dozen red roses with baby's breath and a red ribbon",
  },
  {
    id: "blush-rose-dozen",
    name: "Blush Rose Dozen",
    moodId: "peony-dreams",
    detail: "12 pink roses, baby's breath",
    price: 1850,
    image: "/images/bouquets/blush-roses.webp",
    alt: "Dozen dusty pink roses with baby's breath and a satin bow",
  },
  {
    id: "golden-sunshine",
    name: "Golden Sunshine",
    moodId: "golden-sunshine",
    detail: "7 sunflowers, golden ribbon",
    price: 1450,
    image: "/images/hero/golden-sunshine.webp",
    alt: "Sunflower bouquet tied with a golden ribbon",
  },
  {
    id: "midnight-anemone",
    name: "Midnight Anemone",
    moodId: "midnight-anemone",
    detail: "15 imported blue anemones",
    price: 3250,
    image: "/images/hero/midnight-anemone.webp",
    alt: "Cobalt blue anemone bouquet in navy wrapping",
  },
  {
    id: "ivory-elegance",
    name: "Ivory Elegance",
    moodId: "ivory-elegance",
    detail: "White lilies, roses, baby's breath",
    price: 1750,
    image: "/images/hero/ivory-elegance.webp",
    alt: "White lily bouquet in ivory wrapping",
  },
  {
    id: "lavender-whisper",
    name: "Lavender Whisper",
    moodId: "lavender-whisper",
    detail: "Fresh lavender bundle",
    price: 1550,
    image: "/images/hero/lavender-whisper.webp",
    alt: "Fresh lavender bundle in lilac wrapping",
  },
];
