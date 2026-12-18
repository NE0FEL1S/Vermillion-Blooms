"use client";

import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { INTRO_START, shouldPlayIntro } from "@/lib/intro";
import { DEFAULT_SCENE, SCENES, type Scene, type SceneId } from "@/lib/moods";

interface MoodContextValue {
  /** The hero scene showing now: Signature or one of the six moods. */
  scene: Scene;
  index: number;
  total: number;
  setScene: (id: SceneId) => void;
}

const MoodContext = createContext<MoodContextValue | null>(null);

/**
 * Holds the hero's current scene and mirrors it to <html data-mood>. The page
 * below the hero keeps its own blush palette (body.brand-blush); only the hero
 * changes colour.
 */
export function MoodProvider({ children }: { children: React.ReactNode }) {
  const [sceneId, setScene] = useState<SceneId>(DEFAULT_SCENE);
  const index = SCENES.findIndex((s) => s.id === sceneId);

  // Before paint, so <html data-mood> never shows a stale scene for a frame.
  useLayoutEffect(() => {
    document.documentElement.dataset.mood = sceneId;
  }, [sceneId]);

  // First visit: the flip-through opens on Pink Peonies. The <head> script has
  // already painted Peony's backdrop; this brings React in line before paint
  // (and re-applies the pending flag after React's dev-mode remount clears it).
  useLayoutEffect(() => {
    if (!shouldPlayIntro()) return;
    document.documentElement.dataset.intro ??= "pending";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync with the pre-paint script
    setScene(INTRO_START);
  }, []);

  // Preview aid: /?mood=midnight-anemone opens the page on that scene (and
  // skips the first-visit flip-through). Read once after hydration: the page
  // is prerendered, so reading the URL during render would mismatch the HTML.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("mood");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL
    if (SCENES.some((s) => s.id === requested)) setScene(requested as SceneId);
  }, []);

  const value = useMemo<MoodContextValue>(
    () => ({ scene: SCENES[index], index, total: SCENES.length, setScene }),
    [index],
  );

  return <MoodContext.Provider value={value}>{children}</MoodContext.Provider>;
}

export function useMood() {
  const ctx = useContext(MoodContext);
  if (!ctx) throw new Error("useMood must be used inside <MoodProvider>");
  return ctx;
}
