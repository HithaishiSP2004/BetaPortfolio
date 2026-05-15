"use client";

import { create } from "zustand";

type State = {
  openId: string | null;
  open: (id: string) => void;
  close: () => void;
};

export const useHackathonModal = create<State>((set) => ({
  openId: null,
  open: (id) => set({ openId: id }),
  close: () => set({ openId: null }),
}));
