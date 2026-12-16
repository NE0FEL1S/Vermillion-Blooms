/**
 * The six moods, in hero loop order (MOODS below is the source of order).
 * Warm half follows the colour wheel, then a day-to-night story; lavender and
 * midnight are kept apart because their blues/purples read too alike side by side:
 * pink → red → sunshine → midnight → ivory dawn → lavender → (pink).
 *
 * Colours live in globals.css (`[data-mood="…"]`); this file holds the words.
 */
export const MOOD_IDS = [
  "peony-dreams",
  "eternal-roses",
  "golden-sunshine",
  "midnight-anemone",
  "ivory-elegance",
  "lavender-whisper",
] as const;

export type MoodId = (typeof MOOD_IDS)[number];

export interface Mood {
  id: MoodId;
  name: string;
  flower: string;
  /** Hero headline: `lead` in capitals, then `accent` on its own line in italics. */
  headline: { lead: string; accent: string };
  /** Large faded word behind the hero bouquet. */
  ghost: string;
  /** One short line under the headline. */
  line: string;
  /** Editorial notes beside the bouquet. */
  notes: { bouquet: string; feeling: string; perfectFor: string };
  /** Bouquet photo for this mood; undefined until supplied. */
  image?: string;
  imageAlt: string;
}

export const MOODS: Mood[] = [
  {
    id: "peony-dreams",
    name: "Peony Dreams",
    flower: "Pink peonies",
    headline: { lead: "Sweet as", accent: "a daydream." },
    ghost: "Peonies",
    line: "For feelings that arrive gently and stay a long while.",
    notes: {
      bouquet: "Pink peonies · baby's breath · eucalyptus",
      feeling: "Tenderness",
      perfectFor: "Anniversaries & sweet beginnings",
    },
    image: "/images/bouquets/pink-peonies.jpg",
    imageAlt: "Bouquet of blush pink peonies in pale pink wrapping with a satin bow",
  },
  {
    id: "eternal-roses",
    name: "Eternal Roses",
    flower: "Red roses",
    headline: { lead: "Forever,", accent: "in red." },
    ghost: "Roses",
    line: "Say it once. Mean it for always.",
    notes: {
      bouquet: "Red roses · baby's breath · eucalyptus",
      feeling: "Devotion",
      perfectFor: "Valentine's, proposals & big yeses",
    },
    image: "/images/bouquets/red-roses.jpg",
    imageAlt: "Bouquet of deep red roses and baby's breath tied with a red satin ribbon",
  },
  {
    id: "golden-sunshine",
    name: "Golden Sunshine",
    flower: "Sunflowers",
    headline: { lead: "Happiness,", accent: "hand-tied." },
    ghost: "Sunflowers",
    line: "A bright hello for birthdays, big wins and slow Mondays.",
    notes: {
      bouquet: "Sunflowers · solidago · baby's breath",
      feeling: "Joy",
      perfectFor: "Birthdays, graduations & get-well wishes",
    },
    image: "/images/bouquets/sunflower.jpg",
    imageAlt: "Bouquet of bright sunflowers tied with a golden ribbon",
  },
  {
    id: "midnight-anemone",
    name: "Midnight Anemone",
    flower: "Blue anemones",
    headline: { lead: "Made for", accent: "midnight." },
    ghost: "Anemones",
    line: "For the one who's a little mystery and wholly unforgettable.",
    notes: {
      bouquet: "Blue anemones · navy wrap · satin bow",
      feeling: "Intrigue",
      perfectFor: "Date nights & the ones who stand out",
    },
    image: "/images/bouquets/blue-anemone.jpg",
    imageAlt: "Bouquet of cobalt blue anemones in navy wrapping with a blue satin bow",
  },
  {
    id: "ivory-elegance",
    name: "Ivory Elegance",
    flower: "White lilies",
    headline: { lead: "Quietly", accent: "timeless." },
    ghost: "Lilies",
    line: "Graceful for weddings, gentle enough for goodbyes.",
    notes: {
      bouquet: "White lilies · roses · baby's breath",
      feeling: "Grace",
      perfectFor: "Weddings, christenings & sympathy",
    },
    image: "/images/bouquets/white-lilies.jpg",
    imageAlt: "Bouquet of white lilies with green leaves in ivory wrapping",
  },
  {
    id: "lavender-whisper",
    name: "Lavender Whisper",
    flower: "Lavender",
    headline: { lead: "A little", accent: "quiet." },
    ghost: "Lavender",
    line: "A soft place to land for someone who needs one.",
    notes: {
      bouquet: "Fresh lavender · lilac tissue · satin ribbon",
      feeling: "Calm",
      perfectFor: "Self-care, thank-yous & new homes",
    },
    image: "/images/bouquets/lavender.jpg",
    imageAlt: "Bundle of fresh lavender in lilac wrapping with a purple ribbon",
  },
];

export const DEFAULT_MOOD: MoodId = "peony-dreams";
