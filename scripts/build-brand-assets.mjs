// Usage (from project root): node scripts/build-brand-assets.mjs
// Reads "FLOWER PHOTOS/VERMILLION BLOOMS LOGO.png" (crest on solid navy, kept out of git) and writes:
//   public/images/brand/mark.webp   the round "V" medallion, navy disc kept, for the header
//   public/images/brand/crest.webp  the full crest with the navy removed, for dark bands
import sharp from "sharp";

const SRC = "FLOWER PHOTOS/VERMILLION BLOOMS LOGO.png";
const OUT = "public/images/brand/";
const NAVY = [11, 6, 43];

// Medallion: the gold ring's centre and outer radius, measured on the 801×637 original
// (ring ≈ 59px radius, ~2px thick), so the ring itself becomes the badge's edge.
const CX = 402.5;
const CY = 218;
const R = 61;

const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;

// --- Mark: circular crop, antialiased edge, upscaled for 2× screens.
{
  const size = R * 2;
  const out = Buffer.alloc(size * size * 4);
  const x0 = Math.round(CX - R);
  const y0 = Math.round(CY - R);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const sx = x0 + x;
      const sy = y0 + y;
      const d = Math.hypot(sx + 0.5 - CX, sy + 0.5 - CY);
      const a = Math.max(0, Math.min(1, R - d)); // 1px soft edge
      const i = (sy * W + sx) * 3;
      const o = (y * size + x) * 4;
      out[o] = data[i];
      out[o + 1] = data[i + 1];
      out[o + 2] = data[i + 2];
      out[o + 3] = Math.round(a * 255);
    }
  }
  const r = await sharp(out, { raw: { width: size, height: size, channels: 4 } })
    .resize(192, 192, { kernel: "lanczos3" })
    .webp({ quality: 92, alphaQuality: 100 })
    .toFile(OUT + "mark.webp");
  console.log("mark.webp", r.width + "x" + r.height, (r.size / 1024).toFixed(1) + "KB");
}

// --- Crest: key out the navy. Pixels far from navy stay solid; near-navy ones
// fade out, with the navy removed from their colour so edges don't glow blue.
{
  const crop = 3; // the original has a 1px light frame
  const w = W - crop * 2;
  const h = H - crop * 2;
  const out = Buffer.alloc(w * h * 4);
  const LOW = 28; // below this distance: background (incl. the faint grid)
  const HIGH = 110; // above: fully solid
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = ((y + crop) * W + (x + crop)) * 3;
      const c = [data[i], data[i + 1], data[i + 2]];
      const d = Math.hypot(c[0] - NAVY[0], c[1] - NAVY[1], c[2] - NAVY[2]);
      const a = Math.max(0, Math.min(1, (d - LOW) / (HIGH - LOW)));
      const o = (y * w + x) * 4;
      for (let k = 0; k < 3; k++) {
        const v = a > 0 ? NAVY[k] + (c[k] - NAVY[k]) / Math.max(a, 0.35) : 0;
        out[o + k] = Math.max(0, Math.min(255, Math.round(v)));
      }
      out[o + 3] = Math.round(a * 255);
    }
  }
  const r = await sharp(out, { raw: { width: w, height: h, channels: 4 } })
    .trim({ threshold: 1 })
    .webp({ quality: 90, alphaQuality: 100 })
    .toFile(OUT + "crest.webp");
  console.log("crest.webp", r.width + "x" + r.height, (r.size / 1024).toFixed(1) + "KB");
}
