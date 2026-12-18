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
  /** Alt text for this mood's bouquet photo. */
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
    imageAlt: "Bundle of fresh lavender in lilac wrapping with a purple ribbon",
  },
];

export const DEFAULT_MOOD: MoodId = "peony-dreams";

/*
 * Hero scenes: the Signature landing scene first, then the six moods.
 * First visit: the hero flips quickly through the six moods and comes to rest
 * on Signature; after that it only changes when the visitor asks.
 */
export type SceneId = "signature" | MoodId;

export interface SignatureScene {
  id: "signature";
  name: string;
  headline: { lead: string; accent: string };
  ghost: string;
  line: string;
  imageAlt: string;
}

export type Scene = SignatureScene | Mood;

export const SIGNATURE: SignatureScene = {
  id: "signature",
  name: "Signature",
  headline: { lead: "Let Your Feelings", accent: "Bloom" },
  ghost: "",
  line: "Hand-tied bouquets for every feeling you send.",
  imageAlt: "Pink rose bouquet with baby's breath, wrapped in pink satin with a large bow",
};

export const SCENES: Scene[] = [SIGNATURE, ...MOODS];

export const DEFAULT_SCENE: SceneId = "signature";

export const isMood = (s: Scene): s is Mood => s.id !== "signature";
