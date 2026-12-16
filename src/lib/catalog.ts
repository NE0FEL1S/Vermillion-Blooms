import type { MoodId } from "./moods";

export interface Bouquet {
  id: string;
  name: string;
  moodId: MoodId;
  /** Short line under the name, e.g. stem count. */
  detail: string;
  /** Price in whole pesos. PLACEHOLDER — benchmarked against Cebu florists, confirm before launch. */
  price: number;
  image?: string;
  alt: string;
}

/*
 * Placeholder prices for a mid-premium Cebu City florist (Dec 2026 research):
 * local roses ≈ ₱500–1,000 a dozen at market, premium wrapped bouquets ≈ ₱1,200–3,000,
 * sunflower bouquets ≈ ₱1,200–1,500. Peonies, tulips and anemones are imported, so higher.
 */
export const BOUQUETS: Bouquet[] = [
  {
    id: "peony-dreams",
    name: "Peony Dreams",
    moodId: "peony-dreams",
    detail: "10 imported pink peonies",
    price: 3850,
    image: "/images/bouquets/pink-peonies.jpg",
    alt: "Blush pink peony bouquet with a satin bow",
  },
  {
    id: "eternal-roses",
    name: "Eternal Roses",
    moodId: "eternal-roses",
    detail: "12 red roses, baby's breath",
    price: 1950,
    image: "/images/bouquets/red-roses.jpg",
    alt: "Dozen red roses with baby's breath and a red ribbon",
  },
  {
    id: "blush-rose-dozen",
    name: "Blush Rose Dozen",
    moodId: "peony-dreams",
    detail: "12 pink roses, eucalyptus",
    price: 1850,
    image: "/images/bouquets/pink-roses.jpg",
    alt: "Dozen soft pink roses with eucalyptus and a pink bow",
  },
  {
    id: "tulip-symphony",
    name: "Tulip Symphony",
    moodId: "tulip-symphony",
    detail: "10 imported coral tulips",
    price: 2850,
    alt: "Coral tulip bouquet",
  },
  {
    id: "golden-sunshine",
    name: "Golden Sunshine",
    moodId: "golden-sunshine",
    detail: "7 sunflowers, golden ribbon",
    price: 1450,
    image: "/images/bouquets/sunflower.jpg",
    alt: "Sunflower bouquet tied with a golden ribbon",
  },
  {
    id: "ivory-elegance",
    name: "Ivory Elegance",
    moodId: "ivory-elegance",
    detail: "White lilies and greenery",
    price: 1750,
    image: "/images/bouquets/white-lilies.jpg",
    alt: "White lily bouquet in ivory wrapping",
  },
  {
    id: "midnight-anemone",
    name: "Midnight Anemone",
    moodId: "midnight-anemone",
    detail: "15 imported blue anemones",
    price: 3250,
    image: "/images/bouquets/blue-anemone.jpg",
    alt: "Cobalt blue anemone bouquet in navy wrapping",
  },
  {
    id: "lavender-whisper",
    name: "Lavender Whisper",
    moodId: "lavender-whisper",
    detail: "Fresh lavender bundle",
    price: 1550,
    image: "/images/bouquets/lavender.jpg",
    alt: "Fresh lavender bundle in lilac wrapping",
  },
];
