// Soft, out-of-focus roses for the page edges, cut from our own pink rose
// bouquet photo: each crop gets a feathered oval mask (so the grey studio
// backdrop fades away) and a light blur, like a shallow depth of field.
// Run: node scripts/build-decor-assets.mjs
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const SRC = "FLOWER PHOTOS/PINK ROSES.jpeg";
const OUT = "public/images/decor";

/** left/top/width/height in the 864×1152 source; size = output width. */
const CROPS = {
  "roses-cluster": { left: 150, top: 205, width: 570, height: 400, size: 720, blur: 3 },
  "rose-single": { left: 300, top: 380, width: 220, height: 210, size: 440, blur: 4.5 },
  "roses-pair": { left: 160, top: 280, width: 215, height: 245, size: 440, blur: 3.5 },
};

await mkdir(OUT, { recursive: true });

for (const [name, c] of Object.entries(CROPS)) {
  const w = c.size;
  const h = Math.round((c.height / c.width) * w);
  const mask = Buffer.from(
    `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="g" cx="50%" cy="50%" r="50%">
        <stop offset="55%" stop-color="#fff" stop-opacity="1"/>
        <stop offset="100%" stop-color="#fff" stop-opacity="0"/>
      </radialGradient></defs>
      <ellipse cx="${w / 2}" cy="${h / 2}" rx="${w / 2}" ry="${h / 2}" fill="url(#g)"/>
    </svg>`,
  );
  await sharp(SRC)
    .extract({ left: c.left, top: c.top, width: c.width, height: c.height })
    .resize(w, h)
    .blur(c.blur)
    .ensureAlpha()
    .composite([{ input: mask, blend: "dest-in" }])
    .webp({ quality: 80, alphaQuality: 80 })
    .toFile(`${OUT}/${name}.webp`);
  console.log(`${name}.webp ${w}x${h}`);
}
