"use client";

import { useCart } from "@/store/cart-store";
import { getRecommendations } from "@/lib/recommendations";
import { products } from "@/data/products";

export default function ProductClient({ product }: any) {
  const addToCart = useCart((s) => s.addToCart);

  const related = getRecommendations(products, product);

  return (
    <div className="bg-white min-h-screen">

      {/* MAIN LAYOUT */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-16">

        {/* IMAGE */}
        <div>
          <img
            src={product.image}
            className="w-full h-[520px] object-cover rounded-3xl"
          />
        </div>

        {/* INFO */}
        <div>
          <p className="text-gray-500">{product.brand}</p>

          <h1 className="text-4xl font-semibold mt-2">
            {product.name}
          </h1>

          <div className="flex items-center gap-3 mt-3">
            <span className="text-yellow-500">
              ★ {product.rating}
            </span>
            <span className="text-gray-400">
              {product.reviews} reviews
            </span>
          </div>

          <p className="text-3xl font-medium mt-6">
            €{product.price}
          </p>

          <p className="text-gray-600 mt-6">
            Premium curated product designed for modern lifestyle.
          </p>

          {/* BUTTON */}
          <button
            onClick={() => addToCart(product)}
            className="mt-8 bg-black text-white px-6 py-3 rounded-xl"
          >
            Add to Bag
          </button>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-2xl font-semibold mb-6">
          You may also like
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {related.map((p: any) => (
            <a
              key={p.id}
              href={`/products/${p.slug}`}
              className="border rounded-xl overflow-hidden"
            >
              <img
                src={p.image}
                className="h-40 w-full object-cover"
              />
              <div className="p-3">
                <p className="font-medium">{p.name}</p>
                <p className="text-gray-500">€{p.price}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}