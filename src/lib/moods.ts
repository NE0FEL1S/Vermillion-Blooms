/**
 * The seven moods, in hero loop order. Ordered around the colour wheel so every
 * step is a gentle neighbour and the last mood flows back into the first:
 * pink → red → coral → yellow → cream/green → midnight blue → lavender → (pink).
 *
 * Colours live in globals.css (`[data-mood="…"]`); this file holds the words.
 */
export const MOOD_IDS = [
  "peony-dreams",
  "eternal-roses",
  "tulip-symphony",
  "golden-sunshine",
  "ivory-elegance",
  "midnight-anemone",
  "lavender-whisper",
] as const;

export type MoodId = (typeof MOOD_IDS)[number];

export interface Mood {
  id: MoodId;
  name: string;
  flower: string;
  tagline: string;
  /** Bouquet photo for this mood; undefined until supplied. */
  image?: string;
  imageAlt: string;
}

export const MOODS: Mood[] = [
  {
    id: "peony-dreams",
    name: "Peony Dreams",
    flower: "Pink peonies",
    tagline: "Softness in every petal.",
    image: "/images/bouquets/pink-peonies.jpg",
    imageAlt: "Bouquet of blush pink peonies in pale pink wrapping with a satin bow",
  },
  {
    id: "eternal-roses",
    name: "Eternal Roses",
    flower: "Red roses",
    tagline: "Love in full bloom.",
    image: "/images/bouquets/red-roses.jpg",
    imageAlt: "Bouquet of deep red roses and baby's breath tied with a red satin ribbon",
  },
  {
    id: "tulip-symphony",
    name: "Tulip Symphony",
    flower: "Coral tulips",
    tagline: "Every moment deserves flowers.",
    imageAlt: "Coral tulip bouquet",
  },
  {
    id: "golden-sunshine",
    name: "Golden Sunshine",
    flower: "Sunflowers",
    tagline: "Send a little sunshine.",
    image: "/images/bouquets/sunflower.jpg",
    imageAlt: "Bouquet of bright sunflowers tied with a golden ribbon",
  },
  {
    id: "ivory-elegance",
    name: "Ivory Elegance",
    flower: "White lilies",
    tagline: "Purity in every bloom.",
    image: "/images/bouquets/white-lilies.jpg",
    imageAlt: "Bouquet of white lilies with green leaves in ivory wrapping",
  },
  {
    id: "midnight-anemone",
    name: "Midnight Anemone",
    flower: "Blue anemones",
    tagline: "Bloom after dark.",
    image: "/images/bouquets/blue-anemone.jpg",
    imageAlt: "Bouquet of cobalt blue anemones in navy wrapping with a blue satin bow",
  },
  {
    id: "lavender-whisper",
    name: "Lavender Whisper",
    flower: "Lavender",
    tagline: "Beauty in the quiet.",
    image: "/images/bouquets/lavender.jpg",
    imageAlt: "Bundle of fresh lavender in lilac wrapping with a purple ribbon",
  },
];

export const DEFAULT_MOOD: MoodId = "peony-dreams";
