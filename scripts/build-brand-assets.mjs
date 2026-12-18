// Usage (from project root): node scripts/build-brand-assets.mjs
// Reads "FLOWER PHOTOS/Vermillion Blooms Floral Boutique Logo.png" (kept out of git):
// wine lettering and a pink rose on blush, with a vignette that is only
// transparency. It is flattened onto its own blush first, then written as:
//   public/images/brand/monogram.webp   the "VB" monogram with its rose in a round
//                                     badge with a thin wine ring, for the header
//   public/images/brand/logo-full.webp  the whole logo on its blush, for the footer
import sharp from "sharp";

const SRC = "FLOWER PHOTOS/Vermillion Blooms Floral Boutique Logo.png";
const OUT = "public/images/brand/";
const BLUSH = { r: 253, g: 230, b: 230 }; // the logo's own background, #fde6e6
const WINE = "#822d3f"; // the logo's lettering

const flat = await sharp(SRC).flatten({ background: BLUSH }).png().toBuffer();
const { width: W, height: H } = await sharp(flat).metadata();

// --- Mark. The monogram and rose sit in x 455–1085, y 100–530 of the 1536×1024
// original. The circle is drawn tight around them so the letters stay legible at
// 48px; the wordmark (below y 555) and the one loose petal at the far left,
// which the circle would cut in half, are painted over with the blush.
{
  const CX = 765;
  const CY = 302;
  const R = 335;
  const SIZE = 192;
  const cover = Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <g fill="rgb(${BLUSH.r},${BLUSH.g},${BLUSH.b})">
        <rect x="0" y="555" width="${W}" height="${H - 555}"/>
        <rect x="395" y="425" width="90" height="80"/>
      </g>
    </svg>`,
  );
  const covered = await sharp(flat).composite([{ input: cover }]).png().toBuffer();
  // Padding above, since the circle reaches past the top edge of the original.
  // (Two steps: sharp would otherwise crop before padding.)
  const padded = await sharp(covered).extend({ top: R, background: BLUSH }).png().toBuffer();
  const monogram = await sharp(padded)
    .extract({ left: CX - R, top: CY, width: R * 2, height: R * 2 })
    .resize(SIZE, SIZE, { kernel: "lanczos3" })
    .png()
    .toBuffer();
  const ring = Buffer.from(
    `<svg width="${SIZE}" height="${SIZE}" xmlns="http://www.w3.org/2000/svg">
      <circle cx="${SIZE / 2}" cy="${SIZE / 2}" r="${SIZE / 2 - 5}" fill="none" stroke="${WINE}" stroke-width="3"/>
    </svg>`,
  );
  const disc = Buffer.from(
    `<svg width="${SIZE}" height="${SIZE}" xmlns="http://www.w3.org/2000/svg">
      <circle cx="${SIZE / 2}" cy="${SIZE / 2}" r="${SIZE / 2}" fill="#fff"/>
    </svg>`,
  );
  const r = await sharp(monogram)
    .ensureAlpha()
    .composite([{ input: ring }, { input: disc, blend: "dest-in" }])
    .webp({ quality: 92, alphaQuality: 100 })
    .toFile(OUT + "monogram.webp");
  console.log("monogram.webp", r.width + "x" + r.height, (r.size / 1024).toFixed(1) + "KB");
}

// --- Full logo: monogram, wordmark, "Floral Boutique" and the ornament, trimmed
// to an even blush margin.
{
  const r = await sharp(flat)
    .extract({ left: 170, top: 60, width: 1196, height: 870 })
    .resize({ width: 720 })
    .webp({ quality: 90 })
    .toFile(OUT + "logo-full.webp");
  console.log("logo-full.webp", r.width + "x" + r.height, (r.size / 1024).toFixed(1) + "KB");
}
