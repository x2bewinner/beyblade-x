import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavState {
  ids: string[];
  ownedBits: string[];
  ownedRatchets: string[];
  toggle: (id: string) => void;
  toggleBit: (id: string) => void;
  toggleRatchet: (id: string) => void;
}

export const useFavorites = create<FavState>()(
  persist(
    (set, get) => ({
      ids: [],
      ownedBits: [],
      ownedRatchets: [],
      toggle: (id) =>
        set({
          ids: get().ids.includes(id) ? get().ids.filter((x) => x !== id) : [...get().ids, id],
        }),
      toggleBit: (id) =>
        set({
          ownedBits: get().ownedBits.includes(id)
            ? get().ownedBits.filter((x) => x !== id)
            : [...get().ownedBits, id],
        }),
      toggleRatchet: (id) =>
        set({
          ownedRatchets: get().ownedRatchets.includes(id)
            ? get().ownedRatchets.filter((x) => x !== id)
            : [...get().ownedRatchets, id],
        }),
    }),
    { name: "bey-mod-lab" },
  ),
);
