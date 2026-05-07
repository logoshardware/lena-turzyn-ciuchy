"use client";

import { useState } from "react";

export default function ProductClient({ product }: any) {
  const [image, setImage] = useState(
    product.images?.[0] || product.image
  );

  const [variant, setVariant] = useState(
    product.variants?.[0] || null
  );

  const price = variant?.price ?? product.price;

  return (
    <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">

      {/* ================= */}
      {/* GALLERY */}
      {/* ================= */}
      <div className="space-y-4">

        <div className="rounded-2xl overflow-hidden bg-zinc-900">
          <img
            src={image}
            className="w-full h-[500px] object-cover"
          />
        </div>

        <div className="flex gap-2 flex-wrap">

          {(product.images || [product.image]).map(
            (img: string, i: number) => (
              <img
                key={i}
                src={img}
                onClick={() => setImage(img)}
                className="w-16 h-16 object-cover rounded-lg cursor-pointer border border-zinc-700 hover:scale-105 transition"
              />
            )
          )}

        </div>

      </div>

      {/* ================= */}
      {/* INFO */}
      {/* ================= */}
      <div className="space-y-6">

        <h1 className="text-4xl font-semibold">
          {product.name}
        </h1>

        <p className="text-zinc-500">
          SKU: {product.sku || "N/A"}
        </p>

        <div className="text-2xl font-medium">
          €{price}
        </div>

        <p className="text-zinc-600">
          {product.description}
        </p>

        {/* ================= */}
        {/* VARIANTS */}
        {/* ================= */}
        {product.variants?.length > 0 && (
          <div>
            <h3 className="text-sm text-zinc-500 mb-2">
              Variants
            </h3>

            <div className="flex gap-2 flex-wrap">

              {product.variants.map((v: any) => (
                <button
                  key={v.name}
                  onClick={() => setVariant(v)}
                  className={`px-4 py-2 rounded-xl border ${
                    variant?.name === v.name
                      ? "bg-black text-white"
                      : "border-zinc-700"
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
          <div className="bg-zinc-900 p-4 rounded-xl">
            <h3 className="text-sm text-zinc-400 mb-2">
              Specs
            </h3>

            <p className="text-zinc-300 whitespace-pre-line">
              {product.specs}
            </p>
          </div>
        )}

        {/* ================= */}
        {/* ACTIONS */}
        {/* ================= */}
        <div className="flex gap-3 pt-4">

          <button className="flex-1 bg-black text-white py-3 rounded-xl">
            Add to cart
          </button>

          <button className="flex-1 border border-zinc-700 py-3 rounded-xl">
            Buy now
          </button>

        </div>

      </div>

    </div>
  );
}