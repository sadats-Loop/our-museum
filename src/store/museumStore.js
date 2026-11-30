import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PHASES } from "@/types/museum";

/**
 * Shared UI/app state. Per-frame values (positions, velocities) do NOT live here:
 * they stay in refs inside the game systems so React never re-renders 60 times a second.
 */
export const useMuseumStore = create(
  persist(
    (set) => ({
      phase: PHASES.OPENING,
      quality: "balanced",
      setPhase: (phase) => set({ phase }),
      setQuality: (quality) => set({ quality }),
    }),
    {
      name: "our-museum:settings",
      // Only lightweight settings go to localStorage. Photos, video and music go to IndexedDB (Milestone 5+).
      partialize: (state) => ({ quality: state.quality }),
    },
  ),
);
