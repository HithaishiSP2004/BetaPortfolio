"use client";

import { create } from "zustand";

type ProjectModalState = {
  openId: string | null;
  open: (id: string) => void;
  close: () => void;
};

export const useProjectModal = create<ProjectModalState>((set) => ({
  openId: null,
  open: (id) => set({ openId: id }),
  close: () => set({ openId: null }),
}));
