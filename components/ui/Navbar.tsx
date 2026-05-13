"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/cart-store";

export default function Navbar() {
  const items = useCartStore((state) => state.items);

  const count = items.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  return (
    <nav className="flex justify-between p-6 border-b">
      <Link href="/">Store</Link>

      <Link href="/cart" className="relative">
        <ShoppingCart />

        {count > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            {count}
          </span>
        )}
      </Link>
    </nav>
  );
}