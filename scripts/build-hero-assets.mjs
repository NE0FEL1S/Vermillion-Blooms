// Usage (from project root): node scripts/build-hero-assets.mjs
// Reads the originals in "FLOWER PHOTOS/" (kept out of git) and writes
// public/images/hero/* and src/lib/hero-assets.ts.
// The Signature (landing) bouquet is cropped on purpose: it bleeds off the
// scene's bottom-right corner, so it is only trimmed on its open sides.
// Bouquets → trimmed WebP. Petal sheets → one downscaled WebP atlas per mood plus
// the bounding box of every petal (connected components of the alpha channel).
import sharp from "sharp";
import fs from "node:fs";
const SRC = "FLOWER PHOTOS/";
const OUT = "public/images/hero/";
const MAP = {
  "peony-dreams": ["PINK PEONIES NO BG.png", "PINK PEONIES PETALS NO BG.png"],
  "eternal-roses": ["RED ROSES NO BG.png", "RED ROSES PETALS NO BG.png"],
  "golden-sunshine": ["SUNFLOWER NO BG.png", "SUNFLOWER PETALS NO BG.png"],
  "midnight-anemone": ["BLUE ANEMONE NO BG.png", "BLUE ANEMONE PETALS NO BG.png"],
  "ivory-elegance": ["WHITE LILY NO BG.png", "WHITE LILY PETAL NO BG.png"],
  "lavender-whisper": ["LAVENDER NO BG.png", "LAVENDER PETALS NO BG.png"],
  // The Signature landing scene: our pink rose bouquet, photographed on its soft
  // pink silk (feathered into the hero in CSS), and its rose petals.
  signature: ["DEFAULT PHOTO WITH BACKGROUND.jpeg", "DEFAULT PETALS NO BG.png"],
};
const ATLAS_SCALE = 0.6;

function components(alpha, w, h) {
  const label = new Int32Array(w * h).fill(-1);
  const boxes = [];
  const stack = [];
  for (let i = 0; i < w * h; i++) {
    if (alpha[i] < 24 || label[i] !== -1) continue;
    const id = boxes.length;
    const b = { x0: w, y0: h, x1: 0, y1: 0, area: 0 };
    stack.push(i);
    label[i] = id;
    while (stack.length) {
      const p = stack.pop();
      const x = p % w, y = (p / w) | 0;
      b.area++;
      if (x < b.x0) b.x0 = x; if (x > b.x1) b.x1 = x;
      if (y < b.y0) b.y0 = y; if (y > b.y1) b.y1 = y;
      for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const q = ny * w + nx;
        if (alpha[q] >= 24 && label[q] === -1) { label[q] = id; stack.push(q); }
      }
    }
    boxes.push(b);
  }
  return boxes;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const result = {};
  for (const [id, [bq, pt]] of Object.entries(MAP)) {
    // A photo with its own background is kept whole; cut-outs are trimmed to the flowers.
    const photo = /\.jpe?g$/i.test(bq);
    const name = photo ? `${id}-photo` : id;
    const b = await (photo ? sharp(SRC + bq) : sharp(SRC + bq).trim({ threshold: 1 }))
      .webp({ quality: 84, alphaQuality: 90, effort: 6 })
      .toFile(OUT + `${name}.webp`);
    const { data, info } = await sharp(SRC + pt).ensureAlpha().extractChannel(3).raw().toBuffer({ resolveWithObject: true });
    const boxes = components(data, info.width, info.height).filter((c) => c.area > 2500);
    const pad = 12; // room for the blurred copy used for near petals
    const rects = boxes.map((c) => [
      Math.max(0, Math.floor((c.x0 - pad) * ATLAS_SCALE)),
      Math.max(0, Math.floor((c.y0 - pad) * ATLAS_SCALE)),
      Math.ceil((c.x1 - c.x0 + 1 + pad * 2) * ATLAS_SCALE),
      Math.ceil((c.y1 - c.y0 + 1 + pad * 2) * ATLAS_SCALE),
    ]);
    const size = Math.round(info.width * ATLAS_SCALE);
    const p = await sharp(SRC + pt).resize(size).webp({ quality: 82, alphaQuality: 90, effort: 6 }).toFile(OUT + `petals-${id}.webp`);
    result[id] = { bouquet: { src: `/images/hero/${name}.webp`, width: b.width, height: b.height },
      petals: { src: `/images/hero/petals-${id}.webp`, rects } };
    console.log(id, "bouquet", b.width + "x" + b.height, (b.size / 1024).toFixed(0) + "KB", "| petals", rects.length, (p.size / 1024).toFixed(0) + "KB");
  }
  const { signature, ...moods } = result;
  const fmt = (o) => JSON.stringify(o, null, 2).replace(/"(\w+)":/g, "$1:").replace(/\[\s+(\d+),\s+(\d+),\s+(\d+),\s+(\d+)\s+\]/g, "[$1, $2, $3, $4]");
  const ts = `/* Generated from the FLOWER PHOTOS originals by scripts/build-hero-assets.mjs. Do not edit by hand. */
import type { MoodId, SceneId } from "./moods";

export interface HeroAsset {
  bouquet: { src: string; width: number; height: number };
  /** Petal atlas: one image, plus [x, y, w, h] of each petal in it. */
  petals: { src: string; rects: readonly (readonly [number, number, number, number])[] };
}

export const HERO_ASSETS: Record<MoodId, HeroAsset> = ${fmt(moods)};

/** The Signature landing scene: a bouquet photo (with its silk backdrop) for the scene's bottom-right corner, and its petals. */
export const SIGNATURE_ASSET: HeroAsset = ${fmt(signature)};

/** Every hero scene's assets, Signature included (for the petal engine). */
export const SCENE_ASSETS: Record<SceneId, HeroAsset> = { signature: SIGNATURE_ASSET, ...HERO_ASSETS };
`;
  fs.writeFileSync("src/lib/hero-assets.ts", ts);
})();
