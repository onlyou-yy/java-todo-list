import { create } from "zustand";

export const useCounter = create((set) => ({
  counter: 0,
  setCounter: (count: number) => set({ counter: count }),
}));
