"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  ArrowRight,
  Search,
  SlidersHorizontal,
  Star,
  Heart,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  slug: string;
  category: string;
  price: number;
  rating: number;
  featured: boolean;
  image: string;
  description: string;
};

export default function ExtraordinaryCataloguePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");

  const products: Product[] = [
    {
      id: 1,
      name: "Obsidian Oversized Hoodie",
      slug: "obsidian-oversized-hoodie",
      category: "Hoodies",
      price: 129,
      rating: 4.9,
      featured: true,
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1600&auto=format&fit=crop",
      description:
        "Luxury heavyweight oversized hoodie crafted for modern streetwear.",
    },
    {
      id: 2,
      name: "Titan Utility Jacket",
      slug: "titan-utility-jacket",
      category: "Jackets",
      price: 249,
      rating: 4.8,
      featured: true,
      image:
        "https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1600&auto=format&fit=crop",
      description:
        "Premium water-resistant jacket with elevated tailoring.",
    },
    {
      id: 3,
      name: "Nova Essential Tee",
      slug: "nova-essential-tee",
      category: "T-Shirts",
      price: 69,
      rating: 4.7,
      featured: false,
      image:
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1600&auto=format&fit=crop",
      description:
        "Minimal luxury tee with premium heavyweight cotton.",
    },
    {
      id: 4,
      name: "Aether Cargo Pants",
      slug: "aether-cargo-pants",
      category: "Pants",
      price: 179,
      rating: 4.9,
      featured: true,
      image:
        "https://images.unsplash.com/photo-1506629905607-d405b7a2c5f4?q=80&w=1600&auto=format&fit=crop",
      description:
        "Tailored cargo silhouette engineered for futuristic fashion.",
    },
    {
      id: 5,
      name: "Velour Shadow Coat",
      slug: "velour-shadow-coat",
      category: "Coats",
      price: 399,
      rating: 5.0,
      featured: true,
      image:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1600&auto=format&fit=crop",
      description:
        "Ultra-premium statement coat inspired by luxury architecture.",
    },
    {
      id: 6,
      name: "Mono Tech Sneakers",
      slug: "mono-tech-sneakers",
      category: "Shoes",
      price: 219,
      rating: 4.6,
      featured: false,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop",
      description:
        "Technical designer sneakers with futuristic aesthetics.",
    },
  ];

  const categories = [
    "All",
    ...new Set(products.map((p) => p.category)),
  ];

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // SEARCH
    if (search.trim()) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // CATEGORY
    if (category !== "All") {
      filtered = filtered.filter(
        (p) => p.category === category
      );
    }

    // SORTING
    switch (sort) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;

      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;

      case "alphabetical":
        filtered.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        break;

      default:
        filtered.sort(
          (a, b) =>
            Number(b.featured) - Number(a.featured)
        );
    }

    return filtered;
  }, [search, category, sort]);

  return (
    <main className="min-h-screen bg-black text-white">
      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_35%)]" />


      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-20 pt-28">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-4xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm backdrop-blur-xl">
              <Star className="h-4 w-4" />
              EXTRAORDINARY LUXURY COLLECTION
            </div>

            <h1 className="text-6xl font-black leading-none sm:text-7xl lg:text-8xl">
              Future Of
              <span className="block bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
                Fashion
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-zinc-400">
              Curated luxury silhouettes engineered with
              futuristic aesthetics, premium fabrics, and
              extraordinary craftsmanship.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FILTER BAR */}
      <section className="px-6 pb-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 rounded-[32px] border border-white/10 bg-zinc-950/80 p-6 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
          {/* SEARCH */}
          <div className="relative w-full lg:max-w-md">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />

            <input
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search luxury products..."
              className="w-full rounded-2xl border border-white/10 bg-black px-12 py-4 outline-none transition focus:border-white"
            />
          </div>

          {/* FILTERS */}
          <div className="flex flex-col gap-4 lg:flex-row">
            {/* CATEGORY */}
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black px-4 py-3">
              <SlidersHorizontal className="h-5 w-5 text-zinc-500" />

              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
                className="bg-transparent outline-none"
              >
                {categories.map((cat) => (
                  <option
                    key={cat}
                    value={cat}
                    className="bg-black"
                  >
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* SORT */}
            <div className="rounded-2xl border border-white/10 bg-black px-4 py-3">
              <select
                value={sort}
                onChange={(e) =>
                  setSort(e.target.value)
                }
                className="bg-transparent outline-none"
              >
                <option
                  value="featured"
                  className="bg-black"
                >
                  Featured
                </option>

                <option
                  value="price-low"
                  className="bg-black"
                >
                  Price: Low to High
                </option>

                <option
                  value="price-high"
                  className="bg-black"
                >
                  Price: High to Low
                </option>

                <option
                  value="rating"
                  className="bg-black"
                >
                  Highest Rated
                </option>

                <option
                  value="alphabetical"
                  className="bg-black"
                >
                  Alphabetical
                </option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="px-6 pb-28">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
              }}
              className="group overflow-hidden rounded-[36px] border border-white/10 bg-zinc-950"
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-[520px] w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

                <button className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-black/50 backdrop-blur-xl transition hover:scale-110">
                  <Heart className="h-5 w-5" />
                </button>

                <div className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/50 px-4 py-2 text-xs uppercase tracking-[0.25em] backdrop-blur-xl">
                  {product.category}
                </div>

                <div className="absolute bottom-5 left-5 right-5">
                  <div className="flex items-end justify-between">
                    <div>
                      <h2 className="text-3xl font-black">
                        {product.name}
                      </h2>

                      <p className="mt-2 text-zinc-300">
                        {product.description}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-3 text-2xl font-bold backdrop-blur-xl">
                      ${product.price}
                    </div>
                  </div>
                </div>
              </div>

              {/* FOOTER */}
              <div className="flex items-center justify-between p-6">
                <div>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 fill-white text-white" />

                    <span className="font-semibold">
                      {product.rating}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-zinc-500">
                    Premium Luxury Collection
                  </p>
                </div>

                <Link href={`/products/${product.slug}`}>
                  <button className="group/button flex items-center gap-2 rounded-2xl bg-white px-6 py-4 font-bold text-black transition hover:scale-105">
                    View

                    <ArrowRight className="h-4 w-4 transition group-hover/button:translate-x-1" />
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* EMPTY */}
        {filteredProducts.length === 0 && (
          <div className="py-32 text-center">
            <h2 className="text-4xl font-black">
              No Products Found
            </h2>

            <p className="mt-4 text-zinc-500">
              Try changing filters or search query.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}