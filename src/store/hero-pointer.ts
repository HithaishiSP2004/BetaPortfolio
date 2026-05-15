import { create } from "zustand";

type HeroPointerState = {
  nx: number;
  ny: number;
  setFromRect: (
    clientX: number,
    clientY: number,
    rect: DOMRectReadOnly
  ) => void;
  reset: () => void;
};

export const useHeroPointerStore = create<HeroPointerState>((set) => ({
  nx: 0,
  ny: 0,
  setFromRect: (clientX, clientY, rect) => {
    const px = (clientX - rect.left) / rect.width;
    const py = (clientY - rect.top) / rect.height;
    set({
      nx: Math.max(-1, Math.min(1, (px - 0.5) * 2)),
      ny: Math.max(-1, Math.min(1, (py - 0.5) * -2)),
    });
  },
  reset: () => set({ nx: 0, ny: 0 }),
}));
