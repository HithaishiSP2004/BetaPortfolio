"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { MotionPreference, ThemeMode } from "@/types/ui";

type UiState = {
  theme: ThemeMode;
  motion: MotionPreference;
  setTheme: (t: ThemeMode) => void;
  setMotion: (m: MotionPreference) => void;
};

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      theme: "dark",
      motion: "full",
      setTheme: (theme) => set({ theme }),
      setMotion: (motion) => set({ motion }),
    }),
    { name: "hithaishi-ui" }
  )
);
