import type { SceneId } from "./moods";

/**
 * First-visit flip-through of the hero: it opens on Pink Peonies, flips through
 * the six moods and comes to rest on Signature, where it stops for good.
 */

/** localStorage flag, set once the flip-through has played. */
export const INTRO_KEY = "vb-hero-intro-seen";
/** The scene the flip-through opens on. */
export const INTRO_START: SceneId = "peony-dreams";

/**
 * Whether this visit should play the flip-through: not seen before, no
 * ?mood= preview link, and motion allowed. Browser only. INTRO_SCRIPT below
 * makes the same decision before first paint; keep the two in step.
 */
export function shouldPlayIntro(): boolean {
  try {
    return (
      !localStorage.getItem(INTRO_KEY) &&
      !new URLSearchParams(window.location.search).has("mood") &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  } catch {
    return false; // storage blocked: skip the intro rather than replay it every visit
  }
}

/**
 * Runs in <head> before first paint (see app/layout.tsx). On a visit that will
 * play the flip-through it puts the page on Pink Peonies and marks the intro
 * pending, so the prerendered Signature scene never flashes first: CSS shows
 * Peony's backdrop and hides the hero's foreground until the hero is ready.
 */
export const INTRO_SCRIPT = `(function(){try{if(localStorage.getItem(${JSON.stringify(INTRO_KEY)})||new URLSearchParams(location.search).has("mood")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;var d=document.documentElement;d.setAttribute("data-mood",${JSON.stringify(INTRO_START)});d.setAttribute("data-intro","pending")}catch(e){}})()`;
