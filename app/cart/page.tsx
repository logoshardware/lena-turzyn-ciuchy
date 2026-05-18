"use client";

import { useCart } from "@/store/cart-store";
import { motion } from "framer-motion";
import Image from "next/image";
import toast from "react-hot-toast";

export default function CartPage() {
  const { items, addItem, removeItem, clearCart } =
    useCart();

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 200 ? 0 : 15;
  const total = subtotal + shipping;

  return (
    <main className="min-h-screen bg-black text-white px-6 py-16">
      <h1 className="text-5xl font-black mb-10">
        Your Cart
      </h1>

      {items.length === 0 ? (
        <div className="text-zinc-500 text-xl">
          Your cart is empty 🛒
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-10">
          {/* ITEMS */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-6 bg-white/5 border border-white/10 p-5 rounded-3xl"
              >
                {/* IMAGE */}
                <div className="relative w-28 h-28 rounded-2xl overflow-hidden">
                  <Image
                    src={item.image ?? "/placeholder.png"}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* INFO */}
                <div className="flex-1">
                  <h2 className="text-xl font-bold">
                    {item.name}
                  </h2>

                  <p className="text-zinc-400">
                    ${item.price}
                  </p>

                  {/* QUANTITY CONTROLS */}
                  <div className="flex items-center gap-3 mt-4">
                    <button
                      onClick={() => {
                        if (item.quantity > 1) {
                          addItem(item);
                        }
                      }}
                      className="px-3 py-1 bg-white/10 rounded-lg"
                    >
                      +
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => {
                        removeItem(item.id);
                        toast("Removed item");
                      }}
                      className="px-3 py-1 bg-white/10 rounded-lg"
                    >
                      🗑
                    </button>
                  </div>
                </div>

                {/* PRICE */}
                <div className="text-right font-bold text-xl">
                  ${item.price * item.quantity}
                </div>
              </motion.div>
            ))}
          </div>

          {/* SUMMARY */}
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl h-fit">
            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="space-y-3 text-zinc-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>${shipping}</span>
              </div>

              <div className="border-t border-white/10 pt-3 flex justify-between text-white font-bold text-xl">
                <span>Total</span>
                <span>${total}</span>
              </div>
            </div>

            {/* CHECKOUT */}
            <button
              onClick={async () => {
                const res = await fetch(
                  "/api/checkout",
                  {
                    method: "POST",
                    headers: {
                      "Content-Type":
                        "application/json",
                    },
                    body: JSON.stringify({
                      items,
                    }),
                  }
                );

                const data = await res.json();
                window.location.href = data.url;
              }}
              className="w-full mt-6 bg-white text-black py-4 rounded-2xl font-bold hover:scale-[1.02] transition"
            >
              Checkout with Stripe 💳
            </button>

            {/* CLEAR */}
            <button
              onClick={() => {
                clearCart();
                toast.success("Cart cleared");
              }}
              className="w-full mt-3 text-sm text-zinc-400"
            >
              Clear cart
            </button>
          </div>
        </div>
      )}
    </main>
  );
}