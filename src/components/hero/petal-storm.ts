import type { HeroAsset } from "@/lib/hero-assets";
import type { SceneId } from "@/lib/moods";

/*
 * Canvas petals for the hero, drawn on two canvases so the bouquet can sit
 * between them: far and mid petals behind it, near (large, blurred) petals in
 * front. Two behaviours:
 *
 *   ambient  a steady rain of the current mood's petals falling on a light breeze
 *   storm    a gust of the next mood's petals sweeping across the screen, which
 *            covers the bouquet swap; the old mood's petals are swept away with it
 *
 * Each petal sheet is one small image (an atlas) plus the box of every petal in
 * it, so a few shapes are reused with random size, spin, tumble and depth.
 * The hero only creates this when reduced motion is off.
 */

type Rect = readonly [number, number, number, number];

interface Sheet {
  img: HTMLImageElement;
  /** Same atlas, pre-blurred for near petals (null where canvas filters are unsupported). */
  blurred: HTMLCanvasElement | null;
  rects: readonly Rect[];
}

interface Petal {
  sheet: Sheet;
  rect: Rect;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  spin: number;
  /** Tumble phase: scaleX = cos(tumble), so the petal seems to turn in 3D. */
  tumble: number;
  tumbleSpeed: number;
  sway: number;
  swaySpeed: number;
  /** Longest side on screen, CSS px. */
  size: number;
  /** 0.35 (far) … 1.45 (near). Near petals go on the front canvas. */
  z: number;
  alpha: number;
  fadeIn: number;
  storm: boolean;
  /** Speed a swept-away petal is accelerating towards. */
  targetVx?: number;
}

const NEAR = 1.12;
const rand = (a: number, b: number) => a + Math.random() * (b - a);

export class PetalStorm {
  private back: CanvasRenderingContext2D;
  private front: CanvasRenderingContext2D;
  private sheets = new Map<SceneId, Sheet>();
  private loading = new Map<SceneId, Promise<Sheet | null>>();
  private petals: Petal[] = [];
  private ambientMood: SceneId;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private raf = 0;
  private last = 0;
  private running = false;
  private destroyed = false;

  constructor(
    private backCanvas: HTMLCanvasElement,
    private frontCanvas: HTMLCanvasElement,
    private assets: Record<SceneId, HeroAsset>,
    mood: SceneId,
  ) {
    this.back = backCanvas.getContext("2d")!;
    this.front = frontCanvas.getContext("2d")!;
    this.ambientMood = mood;
    this.resize();
  }

  /** Load one mood's petal sheet (cached). Resolves null if the image fails. */
  load(mood: SceneId): Promise<Sheet | null> {
    const existing = this.loading.get(mood);
    if (existing) return existing;
    const promise = new Promise<Sheet | null>((resolve) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        const sheet: Sheet = { img, blurred: blurCopy(img), rects: this.assets[mood].petals.rects };
        this.sheets.set(mood, sheet);
        resolve(sheet);
      };
      img.onerror = () => resolve(null);
      img.src = this.assets[mood].petals.src;
    });
    this.loading.set(mood, promise);
    return promise;
  }

  resize() {
    const rect = this.backCanvas.getBoundingClientRect();
    this.w = rect.width;
    this.h = rect.height;
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    for (const c of [this.backCanvas, this.frontCanvas]) {
      c.width = Math.round(this.w * this.dpr);
      c.height = Math.round(this.h * this.dpr);
    }
  }

  setActive(active: boolean) {
    if (this.destroyed || active === this.running) return;
    this.running = active;
    if (active) {
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.frame);
    } else {
      cancelAnimationFrame(this.raf);
    }
  }

  /** Switch the drifting petals to another mood without a storm (e.g. ?mood= on load). */
  setAmbient(mood: SceneId) {
    this.ambientMood = mood;
    void this.load(mood);
  }

  /**
   * Sweep the next mood's petals across the screen. dir 1 = next (gust from the
   * right, like the new mood arriving), -1 = previous.
   */
  storm(mood: SceneId, dir: 1 | -1) {
    this.ambientMood = mood;
    // The old mood's petals get caught in the gust and leave with it.
    for (const p of this.petals) {
      if (p.storm) continue;
      p.storm = true;
      p.targetVx = -dir * this.w * rand(0.8, 1.2) * (0.6 + p.z * 0.45);
    }
    const sheet = this.sheets.get(mood);
    if (!sheet) {
      void this.load(mood);
      return;
    }
    const count = Math.round(Math.min(140, Math.max(55, (this.w * this.h) / 9500)));
    for (let i = 0; i < count; i++) {
      // A third of the gust is near petals, so the bouquet swap is veiled.
      const z = Math.random() < 0.34 ? rand(NEAR, 1.45) : rand(0.4, NEAR);
      const speed = this.w * rand(1.05, 1.6) * (0.6 + z * 0.45);
      const lead = rand(0, this.w * 0.75);
      const p = this.make(sheet, z, true);
      p.x = dir === 1 ? this.w + p.size + lead : -p.size - lead;
      p.y = rand(-0.1, 1.05) * this.h;
      p.vx = -dir * speed;
      p.vy = rand(-0.18, 0.32) * this.h;
      p.spin = rand(-6, 6);
      p.tumbleSpeed = rand(3, 9);
      p.alpha = z >= NEAR ? rand(0.75, 0.95) : rand(0.8, 1);
      p.fadeIn = 1;
      this.petals.push(p);
    }
  }

  /** Stop for good and wipe both canvases (a late image load cannot restart it). */
  destroy() {
    this.setActive(false);
    this.destroyed = true;
    this.petals = [];
    for (const c of [this.backCanvas, this.frontCanvas]) c.getContext("2d")?.clearRect(0, 0, c.width, c.height);
  }

  private make(sheet: Sheet, z: number, storm: boolean): Petal {
    const base = Math.min(Math.max(Math.min(this.w, this.h) * 0.05, 22), 50);
    return {
      sheet,
      rect: sheet.rects[(Math.random() * sheet.rects.length) | 0],
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rot: rand(0, Math.PI * 2),
      spin: rand(-0.8, 0.8),
      tumble: rand(0, Math.PI * 2),
      tumbleSpeed: rand(0.6, 1.8),
      sway: rand(0, Math.PI * 2),
      swaySpeed: rand(0.5, 1.3),
      size: base * z * rand(0.8, 1.2),
      z,
      alpha: 1,
      fadeIn: 0,
      storm,
    };
  }

  /**
   * Keep a steady rain of the current mood's petals falling through: about one
   * petal per 16,000 px² (≈80 on a laptop, ≈20 on a phone), refilled from the
   * top at the rate they fall out of view. Fall speed scales with the screen:
   * a near petal crosses it in ≈3s, a far one in ≈6s, so the rain renews well
   * within one 5-second mood.
   */
  private topUpAmbient(dt: number) {
    const sheet = this.sheets.get(this.ambientMood);
    if (!sheet) return;
    const target = Math.round(Math.min(80, Math.max(18, (this.w * this.h) / 16000)));
    const ambient = this.petals.reduce((n, p) => n + (p.storm ? 0 : 1), 0);
    // First fill scatters petals across the screen; later ones fall in.
    const firstFill = ambient === 0 && this.petals.length === 0;
    const missing = target - ambient;
    if (missing <= 0) return;
    // Petals average ≈0.2 screen-heights a second, so ≈ target/5 per second holds
    // the count steady; refill three times faster while sparse (just after a storm).
    const rate = target * 0.2 * (ambient < target / 2 ? 3 : 1);
    const expected = rate * dt;
    const spawn = firstFill ? missing : Math.min(missing, Math.floor(expected) + (Math.random() < expected % 1 ? 1 : 0));
    for (let i = 0; i < spawn; i++) {
      const z = Math.random() < 0.15 ? rand(NEAR, 1.35) : rand(0.35, 1);
      const p = this.make(sheet, z, false);
      if (firstFill) {
        p.x = rand(0, this.w);
        p.y = rand(0, this.h);
      } else if (Math.random() < 0.85) {
        p.x = rand(-0.15, 0.95) * this.w;
        p.y = -p.size;
      } else {
        p.x = -p.size;
        p.y = rand(0, 0.5) * this.h;
      }
      p.vx = rand(20, 60) * z;
      p.vy = this.h * rand(0.22, 0.36) * z;
      p.spin = rand(-1.8, 1.8);
      p.tumbleSpeed = rand(1.2, 3);
      p.alpha = z >= NEAR ? rand(0.45, 0.7) : rand(0.5, 0.88) * (0.55 + z * 0.45);
      this.petals.push(p);
    }
  }

  private frame = (now: number) => {
    if (!this.running) return;
    const dt = Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    this.step(dt);
    this.draw();
    this.raf = requestAnimationFrame(this.frame);
  };

  private step(dt: number) {
    this.topUpAmbient(dt);

    const margin = 160;
    this.petals = this.petals.filter((p) => {
      p.sway += p.swaySpeed * dt;
      p.tumble += p.tumbleSpeed * dt;
      p.rot += p.spin * dt;
      p.fadeIn = Math.min(1, p.fadeIn + dt * 1.2);
      if (p.targetVx !== undefined) p.vx += (p.targetVx - p.vx) * Math.min(1, dt * 3);
      p.x += (p.vx + Math.sin(p.sway) * 18 * p.z) * dt;
      p.y += (p.vy + Math.cos(p.sway * 1.3) * 10 * p.z) * dt;
      // Storm petals start off-screen on the windward side; drop them once past the far side.
      if (p.storm) return p.vx < 0 ? p.x > -margin : p.x < this.w + margin;
      return p.x > -margin * 2 && p.x < this.w + margin * 2 && p.y < this.h + margin;
    });
  }

  private draw() {
    const { back, front, dpr } = this;
    back.setTransform(1, 0, 0, 1, 0, 0);
    front.setTransform(1, 0, 0, 1, 0, 0);
    back.clearRect(0, 0, this.backCanvas.width, this.backCanvas.height);
    front.clearRect(0, 0, this.frontCanvas.width, this.frontCanvas.height);
    for (const p of this.petals) {
      const near = p.z >= NEAR;
      const ctx = near ? front : back;
      const [sx, sy, sw, sh] = p.rect;
      const scale = p.size / Math.max(sw, sh);
      const flip = Math.cos(p.tumble);
      const sxScale = (Math.abs(flip) < 0.18 ? 0.18 * Math.sign(flip || 1) : flip) * scale;
      const cos = Math.cos(p.rot);
      const sin = Math.sin(p.rot);
      ctx.globalAlpha = p.alpha * p.fadeIn;
      ctx.setTransform(cos * sxScale * dpr, sin * sxScale * dpr, -sin * scale * dpr, cos * scale * dpr, p.x * dpr, p.y * dpr);
      const src = near && p.sheet.blurred ? p.sheet.blurred : p.sheet.img;
      ctx.drawImage(src, sx, sy, sw, sh, -sw / 2, -sh / 2, sw, sh);
    }
    back.globalAlpha = 1;
    front.globalAlpha = 1;
  }
}

/** Blurred copy of an atlas for near-camera petals (depth of field). */
function blurCopy(img: HTMLImageElement): HTMLCanvasElement | null {
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx || !("filter" in ctx)) return null;
  ctx.filter = "blur(3px)";
  if (ctx.filter !== "blur(3px)") return null;
  ctx.drawImage(img, 0, 0);
  return canvas;
}
