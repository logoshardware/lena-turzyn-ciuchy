"use client";

import { useState } from "react";
import { products } from "@/data/products";
import Link from "next/link";

export default function ProductsPage() {
  const [query, setQuery] = useState("");

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.sku.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">

      <h1 className="text-4xl font-semibold">
        Product Catalogue
      </h1>

      {/* SEARCH */}
      <input
        placeholder="Search by name or SKU..."
        className="border p-3 w-full mt-6 rounded-lg"
        onChange={(e) => setQuery(e.target.value)}
      />

      {/* GRID */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">

        {filtered.map((p) => (
          <Link
            key={p.id}
            href={`/product/${p.slug}`}
            className="border p-4 rounded-xl hover:shadow"
          >
            <img
              src={p.image}
              className="h-40 w-full object-cover rounded-lg"
            />

            <p className="mt-2 font-semibold">{p.name}</p>

            <p className="text-sm text-gray-500">
              SKU: {p.sku}
            </p>

            <p className="mt-1">€{p.price}</p>
          </Link>
        ))}

      </div>
    </div>
  );
}