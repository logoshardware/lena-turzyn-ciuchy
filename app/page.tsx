"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, ArrowRight } from "lucide-react";

export default function LuxuryClothingCatalogue() {
  const products = [
    {
      id: 1,
      name: "Obsidian Oversized Hoodie",
      slug: "obsidian-oversized-hoodie",
      category: "Hoodies",
      price: "$129",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop",
      description:
        "Luxury heavyweight oversized hoodie crafted for modern streetwear aesthetics.",
      specs: {
        material: "100% Organic Cotton",
        weight: "480 GSM",
        fit: "Oversized",
        collection: "Midnight Collection",
      },
      variations: [
        {
          color: "Black",
          sizes: ["S", "M", "L", "XL"],
          stock: 14,
        },
        {
          color: "Stone",
          sizes: ["M", "L", "XL"],
          stock: 8,
        },
      ],
    },
    {
      id: 2,
      name: "Titan Utility Jacket",
      slug: "titan-utility-jacket",
      category: "Jackets",
      price: "$249",
      image:
        "https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1200&auto=format&fit=crop",
      description:
        "Premium water-resistant utility jacket with elevated tailoring.",
      specs: {
        material: "Technical Nylon",
        waterproof: "Yes",
        fit: "Relaxed",
        lining: "Thermal Mesh",
      },
      variations: [
        {
          color: "Graphite",
          sizes: ["M", "L", "XL"],
          stock: 10,
        },
        {
          color: "Olive",
          sizes: ["S", "M", "L"],
          stock: 7,
        },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      <section className="relative px-6 pt-32 pb-20 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent_45%)]" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 mx-auto max-w-5xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm backdrop-blur-xl">
            <ShoppingBag className="h-4 w-4" />
            NEW LUXURY STREETWEAR COLLECTION
          </div>

          <h1 className="text-5xl font-black tracking-tight sm:text-7xl lg:text-8xl">
            Extraordinary
            <span className="block bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
              Fashion Catalogue
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg text-zinc-400 sm:text-xl">
            Premium silhouettes. Technical fabrics. Futuristic design.
            Crafted for the next generation of luxury fashion.
          </p>
        </motion.div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-zinc-950"
            >
              {/* CLICKABLE IMAGE */}
              <Link href={`/products/${product.slug}`}>
                <div className="relative h-[500px] overflow-hidden cursor-pointer">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                  <div className="absolute left-6 top-6 rounded-full border border-white/10 bg-black/50 px-4 py-2 text-xs uppercase tracking-[0.25em] backdrop-blur-xl">
                    {product.category}
                  </div>

                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-3xl font-bold">
                          {product.name}
                        </h2>

                        <p className="mt-2 text-zinc-300">
                          {product.description}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-3 text-xl font-semibold backdrop-blur-xl">
                        {product.price}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>

              <div className="grid gap-6 p-8 lg:grid-cols-2">
                <div>
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500">
                    Specifications
                  </h3>

                  <div className="space-y-3 text-sm text-zinc-300">
                    {Object.entries(product.specs).map(([key, value]) => (
                      <div
                        key={key}
                        className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 px-4 py-3"
                      >
                        <span className="capitalize text-zinc-500">
                          {key}
                        </span>

                        <span>{value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500">
                    Variations
                  </h3>

                  <div className="space-y-4">
                    {product.variations.map((variation) => (
                      <div
                        key={variation.color}
                        className="rounded-2xl border border-white/5 bg-white/5 p-4"
                      >
                        <div className="mb-3 flex items-center justify-between">
                          <span className="font-medium">
                            {variation.color}
                          </span>

                          <span className="text-sm text-zinc-500">
                            {variation.stock} in stock
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {variation.sizes.map((size) => (
                            <div
                              key={size}
                              className="rounded-xl border border-white/10 bg-black px-3 py-1 text-xs"
                            >
                              {size}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/5 p-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                    Product Slug
                  </p>

                  <p className="mt-2 font-mono text-sm text-zinc-300">
                    /products/{product.slug}
                  </p>
                </div>

                {/* BUTTON LINK */}
                <Link href={`/products/${product.slug}`}>
                  <button className="group/button flex items-center gap-2 rounded-2xl bg-white px-6 py-4 font-semibold text-black transition hover:scale-105">
                    View Product

                    <ArrowRight className="h-4 w-4 transition group-hover/button:translate-x-1" />
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}