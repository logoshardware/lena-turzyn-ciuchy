"use client";

import { useCart } from "@/store/cart-store";
import { X, Plus, Minus } from "lucide-react";

export default function CartDrawer({ open, setOpen }: any) {
  const { items, removeFromCart, increase, decrease } = useCart();

  const total = items.reduce(
    (acc: number, item: any) => acc + item.price * item.quantity,
    0
  );

  return (
    <div
      className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl p-6 transform transition ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Cart</h2>
        <button onClick={() => setOpen(false)}>
          <X />
        </button>
      </div>

      {/* ITEMS */}
      {items.length === 0 && <p>Your cart is empty</p>}

      <div className="flex flex-col gap-4">
        {items.map((item: any) => (
          <div key={item.id} className="border-b pb-2">
            <h3 className="font-medium">{item.name}</h3>

            <p className="text-sm text-gray-500">
              €{item.price} × {item.quantity}
            </p>

            <div className="flex items-center gap-2 mt-2">
              <button onClick={() => decrease(item.id)}>
                <Minus size={16} />
              </button>

              <button onClick={() => increase(item.id)}>
                <Plus size={16} />
              </button>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* TOTAL */}
      <div className="mt-6 font-bold">
        Total: €{total.toFixed(2)}
      </div>

      <button className="mt-4 w-full bg-black text-white py-2 rounded-xl">
        Checkout
      </button>
    </div>
  );
}