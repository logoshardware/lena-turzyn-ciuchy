"use client";

import { useCartStore } from "@/store/cart-store";

export default function ProductCard({ product }) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <div>
      <h2>{product.name}</h2>

      <button
        onClick={() => addItem(product)}
      >
        Add to cart
      </button>
    </div>
  );
}