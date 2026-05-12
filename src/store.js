import { create } from "zustand";

const store = create((set) => ({
  num: Number(localStorage.getItem("number")) || 0,

  plusOne: () =>
    set((state) => {
      if (state.num >= 15) return state;

      const newNum = state.num + 1;

      localStorage.setItem("number", newNum);

      return { num: newNum };
    }),

  minusOne: () =>
    set((state) => {
      if (state.num <= 0) return state;

      const newNum = state.num - 1;

      localStorage.setItem("number", newNum);

      return { num: newNum };
    }),

  plusFive: () =>
    set((state) => {
      if (state.num > 10) return state;

      const newNum = state.num + 5;

      localStorage.setItem("number", newNum);

      return { num: newNum };
    }),

  minusFive: () =>
    set((state) => {
      if (state.num < 5) return state;

      const newNum = state.num - 5;

      localStorage.setItem("number", newNum);

      return { num: newNum };
    }),

  reset: () => {
    localStorage.setItem("number", 0);

    set({ num: 0 });
  },
}));

export default store;
