/* Generated from the FLOWER PHOTOS originals by scripts/build-hero-assets.mjs. Do not edit by hand. */
import type { MoodId, SceneId } from "./moods";

export interface HeroAsset {
  bouquet: { src: string; width: number; height: number };
  /** Petal atlas: one image, plus [x, y, w, h] of each petal in it. */
  petals: { src: string; rects: readonly (readonly [number, number, number, number])[] };
}

export const HERO_ASSETS: Record<MoodId, HeroAsset> = {
  "peony-dreams": {
    bouquet: {
      src: "/images/hero/peony-dreams.webp",
      width: 873,
      height: 1038
    },
    petals: {
      src: "/images/hero/petals-peony-dreams.webp",
      rects: [
        [244, 34, 141, 130],
        [48, 46, 140, 143],
        [437, 49, 134, 139],
        [326, 172, 128, 120],
        [173, 175, 125, 129],
        [32, 241, 142, 136],
        [450, 244, 131, 138],
        [309, 310, 128, 132],
        [168, 338, 126, 134],
        [437, 426, 134, 135],
        [43, 438, 131, 131],
        [255, 460, 134, 119]
      ]
    }
  },
  "eternal-roses": {
    bouquet: {
      src: "/images/hero/eternal-roses.webp",
      width: 855,
      height: 980
    },
    petals: {
      src: "/images/hero/petals-eternal-roses.webp",
      rects: [
        [228, 37, 137, 123],
        [421, 79, 138, 138],
        [61, 88, 145, 141],
        [315, 161, 135, 140],
        [178, 200, 138, 143],
        [39, 267, 125, 122],
        [435, 272, 140, 144],
        [279, 313, 135, 138],
        [88, 365, 133, 123],
        [389, 421, 132, 134],
        [192, 443, 138, 136]
      ]
    }
  },
  "golden-sunshine": {
    bouquet: {
      src: "/images/hero/golden-sunshine.webp",
      width: 836,
      height: 1076
    },
    petals: {
      src: "/images/hero/petals-golden-sunshine.webp",
      rects: [
        [46, 48, 152, 154],
        [419, 48, 144, 153],
        [211, 56, 161, 131],
        [369, 124, 95, 196],
        [131, 159, 93, 147],
        [211, 228, 144, 163],
        [469, 232, 98, 189],
        [42, 256, 138, 162],
        [282, 358, 177, 84],
        [195, 418, 152, 122],
        [46, 432, 160, 150],
        [360, 448, 188, 116]
      ]
    }
  },
  "midnight-anemone": {
    bouquet: {
      src: "/images/hero/midnight-anemone.webp",
      width: 883,
      height: 1092
    },
    petals: {
      src: "/images/hero/petals-midnight-anemone.webp",
      rects: [
        [246, 40, 117, 115],
        [44, 45, 121, 128],
        [447, 45, 122, 123],
        [349, 159, 120, 108],
        [154, 168, 122, 115],
        [253, 244, 116, 129],
        [453, 248, 125, 115],
        [37, 256, 119, 113],
        [340, 344, 114, 119],
        [155, 345, 116, 119],
        [445, 447, 123, 125],
        [46, 451, 118, 121],
        [244, 462, 120, 114]
      ]
    }
  },
  "ivory-elegance": {
    bouquet: {
      src: "/images/hero/ivory-elegance.webp",
      width: 818,
      height: 991
    },
    petals: {
      src: "/images/hero/petals-ivory-elegance.webp",
      rects: [
        [423, 37, 151, 161],
        [38, 40, 158, 161],
        [228, 56, 178, 130],
        [132, 145, 153, 161],
        [429, 186, 147, 164],
        [239, 206, 161, 156],
        [29, 268, 132, 169],
        [318, 324, 172, 103],
        [171, 355, 125, 147],
        [430, 397, 146, 182],
        [38, 433, 171, 141],
        [237, 436, 165, 141]
      ]
    }
  },
  "lavender-whisper": {
    bouquet: {
      src: "/images/hero/lavender-whisper.webp",
      width: 868,
      height: 938
    },
    petals: {
      src: "/images/hero/petals-lavender-whisper.webp",
      rects: [
        [272, 63, 93, 96],
        [420, 81, 116, 105],
        [79, 81, 105, 108],
        [162, 204, 92, 86],
        [285, 205, 125, 113],
        [453, 259, 108, 97],
        [52, 273, 111, 103],
        [196, 322, 104, 113],
        [356, 337, 90, 92],
        [73, 437, 95, 92],
        [434, 442, 107, 102],
        [246, 456, 128, 100]
      ]
    }
  }
};

/** The Signature landing scene: a bouquet photo (with its silk backdrop) for the scene's bottom-right corner, and its petals. */
export const SIGNATURE_ASSET: HeroAsset = {
  bouquet: {
    src: "/images/hero/signature-photo.webp",
    width: 942,
    height: 1056
  },
  petals: {
    src: "/images/hero/petals-signature.webp",
    rects: [
      [288, 37, 134, 132],
      [57, 45, 156, 150],
      [423, 90, 143, 139],
      [186, 126, 146, 153],
      [305, 216, 122, 130],
      [38, 228, 142, 142],
      [429, 250, 144, 146],
      [167, 303, 149, 147],
      [265, 402, 134, 164],
      [413, 414, 150, 151],
      [49, 420, 143, 145]
    ]
  }
};

/** Every hero scene's assets, Signature included (for the petal engine). */
export const SCENE_ASSETS: Record<SceneId, HeroAsset> = { signature: SIGNATURE_ASSET, ...HERO_ASSETS };
