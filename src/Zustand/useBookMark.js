import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useBookMark = create(
  persist(
    (set) => ({
      bookMark: [],

      addBookmark: (payload) =>
        set((state) => ({
          bookMark: [...state.bookMark, payload],
        })),
    }),
    { name: "bookmark" }
  )
);
