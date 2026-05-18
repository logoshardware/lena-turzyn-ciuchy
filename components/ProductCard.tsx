"use client";

import Image from "next/image";
import { useCart } from "@/store/cart-store";

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  const addItem = useCart((s) => s.addItem);

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition duration-300">
      <div className="relative w-full h-72">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-5">
        <h2 className="text-xl font-semibold text-black">
          {product.name}
        </h2>

        <p className="text-zinc-500 mt-2">
          ${product.price}
        </p>

        <button
          onClick={() =>
            addItem({
              id: product.id,
              name: product.name,
              price: product.price,
              image: product.image,
              quantity: 1,
            })
          }
          className="mt-4 w-full bg-black text-white py-3 rounded-2xl hover:opacity-90 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}