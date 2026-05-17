import { create } from "zustand";

type EducationPanelState = {
  openId: string | null;
  open: (id: string) => void;
  close: () => void;
};

export const useEducationPanel = create<EducationPanelState>((set) => ({
  openId: null,
  open: (id) => set({ openId: id }),
  close: () => set({ openId: null }),
}));
