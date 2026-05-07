import { create } from "zustand";

export const useWishlist = create<any>((set, get) => ({
  items: [],

  toggle: (product: any) => {
    const items = get().items;
    const exists = items.find((i: any) => i.id === product.id);

    if (exists) {
      set({
        items: items.filter((i: any) => i.id !== product.id),
      });
    } else {
      set({ items: [...items, product] });
    }
  },
}));