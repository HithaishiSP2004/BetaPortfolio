import { create } from "zustand";

export type CursorMode = "default" | "hover" | "primary" | "press";

type CursorInteractionState = {
  mode: CursorMode;
  setMode: (mode: CursorMode) => void;
};

export const useCursorInteraction = create<CursorInteractionState>((set) => ({
  mode: "default",
  setMode: (mode) => set({ mode }),
}));
