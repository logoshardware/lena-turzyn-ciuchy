"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, ArrowRight } from "lucide-react";

/**
 * SIMPLE NAVBAR (move later to /components/Navbar.tsx in real apps)
 */
function Navbar() {
  return (
    
    <header className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        <Link href="/" className="text-white font-bold tracking-wide">
          LUXE STORE
        </Link>

        <nav className="flex items-center gap-6 text-sm text-zinc-400">
          <Link href="/" className="hover:text-white transition">
            Home
          </Link>
          <Link href="/products" className="hover:text-white transition">
            Products
          </Link>
          <Link href="/cart" className="flex items-center gap-2 hover:text-white transition">
            <ShoppingBag className="h-4 w-4" />
            Cart
          </Link>
          <Link
            href="/admin"
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3"
          >
            admin
          </Link>
        </nav>
      </div>
    </header>
  );
}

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
    <main className="min-h-screen bg-black text-white overflow-hidden pt-24">

      <Navbar />

      {/* HERO */}
      <section className="relative px-6 pt-24 pb-20 text-center">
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

          <h1 className="text-5xl font-black sm:text-7xl lg:text-8xl">
            Extraordinary{" "}
            <span className="block bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
              Fashion Catalogue
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg text-zinc-400">
            Premium silhouettes. Technical fabrics. Futuristic design.
          </p>
        </motion.div>
      </section>

      {/* PRODUCTS */}
      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">

          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group overflow-hidden rounded-[32px] border border-white/10 bg-zinc-950"
            >

              {/* IMAGE LINK */}
              <Link href={`/products/${product.slug}`} className="block">
                <div className="relative h-[500px] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                  <div className="absolute left-6 top-6 rounded-full border border-white/10 bg-black/50 px-4 py-2 text-xs uppercase tracking-[0.25em]">
                    {product.category}
                  </div>

                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                    <div>
                      <h2 className="text-3xl font-bold">
                        {product.name}
                      </h2>
                      <p className="text-zinc-300 text-sm mt-2">
                        {product.description}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white/10 px-4 py-2 font-semibold">
                      {product.price}
                    </div>
                  </div>
                </div>
              </Link>

              {/* DETAILS */}
              <div className="grid gap-6 p-8 lg:grid-cols-2">

                <div>
                  <h3 className="mb-4 text-sm uppercase text-zinc-500">
                    Specs
                  </h3>

                  {Object.entries(product.specs).map(([k, v]) => (
                    <div
                      key={k}
                      className="flex justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-2 mb-2 text-sm"
                    >
                      <span className="text-zinc-500 capitalize">{k}</span>
                      <span>{v}</span>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="mb-4 text-sm uppercase text-zinc-500">
                    Variants
                  </h3>

                  {product.variations.map((v) => (
                    <div
                      key={v.color}
                      className="mb-3 rounded-xl border border-white/5 bg-white/5 p-3"
                    >
                      <div className="flex justify-between">
                        <span>{v.color}</span>
                        <span className="text-zinc-500 text-sm">
                          {v.stock} stock
                        </span>
                      </div>

                      <div className="mt-2 flex gap-2 flex-wrap">
                        {v.sizes.map((s) => (
                          <span
                            key={s}
                            className="text-xs border border-white/10 px-2 py-1 rounded-lg"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

              </div>

              {/* CTA */}
              <div className="flex justify-between items-center border-t border-white/5 p-6">

                <span className="text-xs text-zinc-500 font-mono">
                  /products/{product.slug}
                </span>

                <Link href={`/products/${product.slug}`}>
                  <button className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-black font-semibold hover:scale-105 transition">
                    View Product
                    <ArrowRight className="h-4 w-4" />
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