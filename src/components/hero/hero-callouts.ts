import type { MoodId } from "@/lib/moods";

/**
 * Close-up labels for each hero bouquet. All numbers are percentages of the
 * bouquet image (measured on the trimmed files in public/images/hero/):
 *   x, y   the dot on the part
 *   ly     the height of the label; most lines are straight (ly = y), two per
 *          bouquet bend to it for rhythm
 *   bend   "L" goes straight up/down then across; "diag" angles across at 45°
 * Labels on one side are kept ≥ 12% apart so neither text nor lines collide.
 * The stems carry the name / price / cart line (price comes from the catalogue).
 * If a bouquet photo is replaced, re-measure these points.
 */
export interface Callout {
  label: string;
  value: string;
  x: number;
  y: number;
  ly: number;
  side: "left" | "right";
  bend?: "L" | "diag";
}

export interface CloseUp {
  parts: Callout[];
  stems: { x: number; y: number; ly: number };
}

export const CLOSE_UPS: Record<MoodId, CloseUp> = {
  "peony-dreams": {
    parts: [
      { label: "The blooms", value: "10 imported pink peonies", x: 44, y: 38, ly: 38, side: "left" },
      { label: "Greenery", value: "Silver-dollar eucalyptus", x: 15, y: 24, ly: 24, side: "left" },
      { label: "Filler", value: "Clouds of baby's breath", x: 58, y: 22, ly: 12, side: "right", bend: "L" },
      { label: "The wrap", value: "Layered blush paper", x: 86, y: 46, ly: 46, side: "right" },
      { label: "The bow", value: "Dusty-rose satin", x: 52, y: 62, ly: 74, side: "right", bend: "diag" },
    ],
    stems: { x: 48, y: 90, ly: 90 },
  },
  "eternal-roses": {
    parts: [
      { label: "Greenery", value: "Fresh eucalyptus", x: 13, y: 28, ly: 28, side: "left" },
      { label: "The blooms", value: "12 long-stem red roses", x: 47, y: 44, ly: 44, side: "left" },
      { label: "Filler", value: "Baby's breath", x: 62, y: 30, ly: 14, side: "right", bend: "L" },
      { label: "The wrap", value: "Crimson & blush paper", x: 86, y: 40, ly: 40, side: "right" },
      { label: "The tie", value: "Satin ribbon, jute twine", x: 50, y: 74, ly: 62, side: "right", bend: "diag" },
    ],
    stems: { x: 52, y: 92, ly: 92 },
  },
  "golden-sunshine": {
    parts: [
      { label: "Filler", value: "Baby's breath", x: 37, y: 22, ly: 10, side: "left", bend: "L" },
      { label: "The blooms", value: "7 sunflowers, picked at sunrise", x: 31, y: 36, ly: 36, side: "left" },
      { label: "Greenery", value: "Golden solidago", x: 77, y: 42, ly: 42, side: "right" },
      { label: "The wrap", value: "Kraft paper", x: 86, y: 54, ly: 54, side: "right" },
      { label: "The bow", value: "Golden satin ribbon", x: 60, y: 66, ly: 76, side: "right", bend: "diag" },
    ],
    stems: { x: 48, y: 91, ly: 91 },
  },
  "midnight-anemone": {
    parts: [
      { label: "The blooms", value: "15 imported blue anemones", x: 40, y: 34, ly: 20, side: "left", bend: "diag" },
      { label: "Greenery", value: "Feathery anemone leaves", x: 24, y: 51, ly: 51, side: "left" },
      { label: "Outer wrap", value: "Sky-blue paper", x: 90, y: 30, ly: 30, side: "right" },
      { label: "Inner wrap", value: "Midnight navy paper", x: 82, y: 56, ly: 56, side: "right" },
      { label: "The bow", value: "Cobalt satin", x: 54, y: 70, ly: 78, side: "right", bend: "L" },
    ],
    stems: { x: 46, y: 92, ly: 92 },
  },
  "ivory-elegance": {
    parts: [
      { label: "Still opening", value: "Lily buds", x: 48, y: 8, ly: 8, side: "left" },
      { label: "The blooms", value: "White oriental lilies", x: 40, y: 30, ly: 30, side: "left" },
      { label: "The wrap", value: "Ivory paper", x: 20, y: 56, ly: 56, side: "left" },
      { label: "Accents", value: "Cream garden roses", x: 79, y: 40, ly: 28, side: "right", bend: "L" },
      { label: "Filler", value: "Baby's breath", x: 62, y: 52, ly: 52, side: "right" },
      { label: "The bow", value: "Champagne satin", x: 56, y: 68, ly: 74, side: "right", bend: "diag" },
    ],
    stems: { x: 50, y: 92, ly: 92 },
  },
  "lavender-whisper": {
    parts: [
      { label: "The blooms", value: "Fresh-cut lavender", x: 40, y: 22, ly: 10, side: "left", bend: "L" },
      { label: "Inner wrap", value: "Sheer white tissue", x: 28, y: 54, ly: 54, side: "left" },
      { label: "For the scent", value: "Loose florets", x: 88, y: 38, ly: 38, side: "right" },
      { label: "Outer wrap", value: "Lilac tissue paper", x: 80, y: 56, ly: 56, side: "right" },
      { label: "The bow", value: "Violet satin", x: 55, y: 68, ly: 78, side: "right", bend: "diag" },
    ],
    stems: { x: 52, y: 93, ly: 93 },
  },
};
