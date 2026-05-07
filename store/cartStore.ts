import { create } from "zustand";

type CartItem = any;

export const useCart = create<any>((set, get) => ({
  items: [],

  addToCart: (product: CartItem) => {
    const items = get().items;
    const exists = items.find((i: any) => i.id === product.id);

    if (exists) {
      set({
        items: items.map((i: any) =>
          i.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        ),
      });
    } else {
      set({
        items: [...items, { ...product, quantity: 1 }],
      });
    }

    localStorage.setItem("cart", JSON.stringify(get().items));
  },

  hydrate: () => {
    if (typeof window === "undefined") return;

    const stored = localStorage.getItem("cart");
    if (stored) set({ items: JSON.parse(stored) });
  },
}));