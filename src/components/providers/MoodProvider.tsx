"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_MOOD, MOOD_IDS, MOODS, type Mood, type MoodId } from "@/lib/moods";

interface MoodContextValue {
  mood: Mood;
  index: number;
  total: number;
  setMood: (id: MoodId) => void;
  next: () => void;
  prev: () => void;
}

const MoodContext = createContext<MoodContextValue | null>(null);

/**
 * Holds the active mood and mirrors it to <html data-mood>, which recolours
 * every section through CSS variables. The hero drives it; everything else reads it.
 */
export function MoodProvider({ children }: { children: React.ReactNode }) {
  const [moodId, setMood] = useState<MoodId>(DEFAULT_MOOD);
  const index = MOODS.findIndex((m) => m.id === moodId);

  useEffect(() => {
    document.documentElement.dataset.mood = moodId;
  }, [moodId]);

  // Preview aid: /?mood=midnight-anemone opens the page in that mood.
  // Read once after hydration: the page is prerendered, so reading the URL
  // during render would mismatch the static HTML.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("mood");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL
    if (MOOD_IDS.includes(requested as MoodId)) setMood(requested as MoodId);
  }, []);

  const step = useCallback(
    (dir: 1 | -1) =>
      setMood((current) => {
        const i = MOODS.findIndex((m) => m.id === current);
        return MOODS[(i + dir + MOODS.length) % MOODS.length].id;
      }),
    [],
  );

  const value = useMemo<MoodContextValue>(
    () => ({
      mood: MOODS[index],
      index,
      total: MOODS.length,
      setMood,
      next: () => step(1),
      prev: () => step(-1),
    }),
    [index, step],
  );

  return <MoodContext.Provider value={value}>{children}</MoodContext.Provider>;
}

export function useMood() {
  const ctx = useContext(MoodContext);
  if (!ctx) throw new Error("useMood must be used inside <MoodProvider>");
  return ctx;
}
