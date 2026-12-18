// Usage (from project root): node scripts/build-section-assets.mjs
// Section imagery for the pink boutique look, all our own no-background photos
// from FLOWER PHOTOS (kept out of git):
//   public/images/bouquets/blush-roses.webp       our pink rose bouquet (no background), trimmed
//   public/images/sections/moments-rose.webp      our pink rose close-up (no background), for the "Make Moments" band
//   public/images/sections/beauty-home.webp       our roses and gift box (no background), for "Bring Beauty Home"
//   public/images/sections/journal-bouquet-1..4.webp  our pink bouquet cut-outs (no background), for the journal cards
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const PHOTOS = "FLOWER PHOTOS/";

await mkdir("public/images/sections", { recursive: true });

const log = (name, r) => console.log(name, `${r.width}x${r.height}`, `${(r.size / 1024).toFixed(1)}KB`);

// --- Blush Rose Dozen: our own no-background photo, trimmed to the bouquet.
log(
  "blush-roses.webp",
  await sharp(PHOTOS + "PINK ROSES NO BG.png")
    .trim({ threshold: 1 })
    .webp({ quality: 86, alphaQuality: 90 })
    .toFile("public/images/bouquets/blush-roses.webp"),
);

// --- Banners: wide, the subject on the right, sitting on the band's colour.
log(
  "moments-rose.webp",
  await sharp(PHOTOS + "MAKE MOMENTS MORE SPECIAL PHOTO.png")
    .webp({ quality: 84, alphaQuality: 90 })
    .toFile("public/images/sections/moments-rose.webp"),
);
log(
  "beauty-home.webp",
  await sharp(PHOTOS + "BRING BEAUTY HOME.png")
    .trim({ threshold: 1 })
    .webp({ quality: 84, alphaQuality: 90 })
    .toFile("public/images/sections/beauty-home.webp"),
);

// --- Journal: our own no-background bouquets, trimmed. The card draws the blush behind them.
const JOURNAL = ["JOURNAL FLOWER NO BG", "JOURNAL FLOWER NO BG 2", "JOURNAL FLOWER NO BG 3", "JOURNAL FLOWER NO BG 4"];
for (const [i, name] of JOURNAL.entries()) {
  log(
    `journal-bouquet-${i + 1}.webp`,
    await sharp(PHOTOS + name + ".png")
      .trim({ threshold: 1 })
      .resize({ width: 760, withoutEnlargement: true })
      .webp({ quality: 84, alphaQuality: 90 })
      .toFile(`public/images/sections/journal-bouquet-${i + 1}.webp`),
  );
}
