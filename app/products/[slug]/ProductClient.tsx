"use client";

import { useState } from "react";

// Define the shape of your product (add more fields if needed)
interface Product {
  name: string;
  sku?: string;
  price: number;
  description: string;
  image?: string;
  images?: string[];
  variants?: Array<{
    name: string;
    price?: number;
  }>;
  specs?: string;
}

export default function ProductClient({ product }: { product: Product }) {
  const [image, setImage] = useState(
    product.images?.[0] || product.image || ""
  );

  const [variant, setVariant] = useState(
    product.variants?.[0] || null
  );

  const price = variant?.price ?? product.price;

  // Safe images array for thumbnails
  const thumbnailImages = product.images?.length
    ? product.images
    : product.image
    ? [product.image]
    : [];

  return (
    <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">
      {/* ================= */}
      {/* GALLERY */}
      {/* ================= */}
      <div className="space-y-4">
        <div className="rounded-2xl overflow-hidden bg-zinc-900">
          <img
            src={image}
            alt={product.name}
            className="w-full h-[500px] object-cover"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {thumbnailImages.map((img: string, i: number) => (
            <img
              key={i}
              src={img}
              alt={`${product.name} thumbnail ${i + 1}`}
              onClick={() => setImage(img)}
              className="w-16 h-16 object-cover rounded-lg cursor-pointer border border-zinc-700 hover:scale-105 transition"
            />
          ))}
        </div>
      </div>

      {/* ================= */}
      {/* INFO */}
      {/* ================= */}
      <div className="space-y-6">
        <h1 className="text-4xl font-semibold">{product.name}</h1>

        <p className="text-zinc-500">
          SKU: {product.sku || "N/A"}
        </p>

        <div className="text-2xl font-medium">€{price}</div>

        <p className="text-zinc-600">{product.description}</p>

        {/* ================= */}
        {/* VARIANTS */}
        {/* ================= */}
        {product.variants && product.variants.length > 0 && (
          <div>
            <h3 className="text-sm text-zinc-500 mb-2">Variants</h3>
            <div className="flex gap-2 flex-wrap">
              {product.variants.map((v) => (
                <button
                  key={v.name}
                  onClick={() => setVariant(v)}
                  className={`px-4 py-2 rounded-xl border transition ${
                    variant?.name === v.name
                      ? "bg-black text-white border-black"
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
          <div className="bg-zinc-900 p-4 rounded-xl">
            <h3 className="text-sm text-zinc-400 mb-2">Specs</h3>
            <p className="text-zinc-300 whitespace-pre-line">{product.specs}</p>
          </div>
        )}

        {/* ================= */}
        {/* ACTIONS */}
        {/* ================= */}
        <div className="flex gap-3 pt-4">
          <button className="flex-1 bg-black text-white py-3 rounded-xl font-medium hover:bg-zinc-800 transition">
            Add to cart
          </button>
          <button className="flex-1 border border-zinc-700 py-3 rounded-xl font-medium hover:bg-zinc-100 transition">
            Buy now
          </button>
        </div>
      </div>
    </div>
  );
}