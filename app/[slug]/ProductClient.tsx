"use client";

import { useState } from "react";

interface Variant {
  name: string;
  price?: number;
}

interface Product {
  name: string;
  sku?: string;
  price: number;
  description: string;
  image?: string;
  images?: string[];
  variants?: Variant[];
  specs?: string;
}

export default function ProductClient({
  product,
}: {
  product: Product;
}) {
  const thumbnailImages =
    product.images && product.images.length > 0
      ? product.images
      : product.image
      ? [product.image]
      : [];

  const [image, setImage] = useState<string>(
    thumbnailImages[0] || ""
  );

  const [variant, setVariant] = useState<Variant | null>(
    product.variants?.[0] || null
  );

  const price = variant?.price ?? product.price;

  return (
    <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 text-white">
      
      {/* ================= */}
      {/* GALLERY */}
      {/* ================= */}
      <div className="space-y-4">
        
        <div className="rounded-3xl overflow-hidden bg-zinc-900 border border-white/10">
          <img
            src={image}
            alt={product.name}
            className="w-full h-[500px] object-cover"
          />
        </div>

        {thumbnailImages.length > 0 && (
          <div className="flex gap-3 flex-wrap">
            {thumbnailImages.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${product.name}-${i}`}
                onClick={() => setImage(img)}
                className={`w-20 h-20 object-cover rounded-xl cursor-pointer border transition ${
                  image === img
                    ? "border-white scale-105"
                    : "border-zinc-700 hover:border-zinc-400"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* ================= */}
      {/* PRODUCT INFO */}
      {/* ================= */}
      <div className="space-y-8">

        <div>
          <p className="text-zinc-500 text-sm mb-2">
            SKU: {product.sku || "N/A"}
          </p>

          <h1 className="text-5xl font-black tracking-tight">
            {product.name}
          </h1>
        </div>

        <div className="text-3xl font-semibold">
          €{price}
        </div>

        <p className="text-zinc-400 leading-relaxed text-lg">
          {product.description}
        </p>

        {/* ================= */}
        {/* VARIANTS */}
        {/* ================= */}
        {(product.variants?.length ?? 0) > 0 && (
          <div>
            <h3 className="text-sm uppercase tracking-wider text-zinc-500 mb-4">
              Variants
            </h3>

            <div className="flex gap-3 flex-wrap">
              {product.variants?.map((v) => (
                <button
                  key={v.name}
                  onClick={() => setVariant(v)}
                  className={`px-5 py-3 rounded-2xl border transition-all duration-200 ${
                    variant?.name === v.name
                      ? "bg-white text-black border-white"
                      : "border-zinc-700 hover:border-zinc-400"
                  }`}
                >
                  {v.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ================= */}
        {/* SPECS */}
        {/* ================= */}
        {product.specs && (
          <div className="rounded-3xl border border-white/10 bg-zinc-900/70 p-6">
            <h3 className="text-sm uppercase tracking-wider text-zinc-500 mb-4">
              Specifications
            </h3>

            <p className="text-zinc-300 whitespace-pre-line leading-relaxed">
              {product.specs}
            </p>
          </div>
        )}

        {/* ================= */}
        {/* ACTIONS */}
        {/* ================= */}
        <div className="flex gap-4 pt-4">

          <button className="flex-1 rounded-2xl bg-white text-black py-4 font-semibold hover:scale-[1.02] transition">
            Add to Cart
          </button>

          <button className="flex-1 rounded-2xl border border-zinc-700 py-4 font-semibold hover:bg-zinc-900 transition">
            Buy Now
          </button>

        </div>

      </div>
    </div>
  );
}