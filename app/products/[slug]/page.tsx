"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { use, useState } from "react";
import { useCart } from "@/store/cart-store";

import {
  ArrowLeft,
  ShoppingBag,
  Heart,
  ShieldCheck,
  Truck,
  Star,
  Check,
} from "lucide-react";


const products = [
  {
    id: 1,
    slug: "obsidian-oversized-hoodie",
    name: "Obsidian Oversized Hoodie",
    category: "Luxury Hoodie",
    price: 129,
    rating: 4.9,
    reviews: 248,

    description:
      "Crafted from ultra-heavyweight organic cotton, the Obsidian Hoodie redefines modern luxury streetwear with oversized silhouettes and premium detailing.",

    story:
      "Inspired by futuristic architecture and minimalist luxury aesthetics, the Obsidian collection merges comfort with elevated fashion.",

    features: [
      "480 GSM heavyweight cotton",
      "Oversized premium fit",
      "Double-layer hood",
      "Luxury brushed interior",
      "Minimalist metallic branding",
      "Made in Portugal",
    ],

    specs: {
      material: "100% Organic Cotton",
      fit: "Oversized",
      weight: "480 GSM",
      country: "Portugal",
      season: "All Season",
      warranty: "2 Years",
    },

    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1600&auto=format&fit=crop",
    ],

    variations: [
      {
        color: "Black",
        hex: "#111111",
        stock: 14,
        sizes: ["S", "M", "L", "XL"],
      },
      {
        color: "Stone",
        hex: "#d6d0c4",
        stock: 8,
        sizes: ["M", "L", "XL"],
      },
    ],
  },

  {
    id: 2,
    slug: "titan-utility-jacket",
    name: "Titan Utility Jacket",
    category: "Luxury Jacket",
    price: 249,
    rating: 4.8,
    reviews: 194,

    description:
      "A premium technical utility jacket engineered with futuristic tailoring and weather-resistant materials.",

    story:
      "The Titan collection was designed for modern explorers who demand luxury, performance, and technical innovation.",

    features: [
      "Water-resistant nylon shell",
      "Luxury thermal mesh lining",
      "Magnetic front closures",
      "Utility sleeve pockets",
      "Minimal reflective branding",
      "Italian craftsmanship",
    ],

    specs: {
      material: "Technical Nylon",
      fit: "Relaxed",
      weight: "Midweight",
      country: "Italy",
      season: "Winter",
      warranty: "3 Years",
    },

    images: [
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1600&auto=format&fit=crop",
    ],

    variations: [
      {
        color: "Graphite",
        hex: "#2d2d2d",
        stock: 10,
        sizes: ["M", "L", "XL"],
      },
      {
        color: "Olive",
        hex: "#556b2f",
        stock: 6,
        sizes: ["S", "M", "L"],
      },
    ],
  },

  {
    id: 3,
    slug: "nova-essential-tee",
    name: "Nova Essential Tee",
    category: "Luxury T-Shirt",
    price: 69,
    rating: 4.7,
    reviews: 312,

    description:
      "A minimalist heavyweight tee crafted from premium organic cotton with an oversized luxury fit.",

    story:
      "Inspired by Scandinavian minimalism and futuristic streetwear culture, Nova elevates everyday essentials.",

    features: [
      "280 GSM heavyweight cotton",
      "Oversized silhouette",
      "Drop shoulder fit",
      "Soft enzyme wash",
      "Luxury neckline finish",
      "Made in Portugal",
    ],

    specs: {
      material: "100% Organic Cotton",
      fit: "Relaxed",
      weight: "280 GSM",
      country: "Portugal",
      season: "Summer",
      warranty: "1 Year",
    },

    images: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1600&auto=format&fit=crop",
    ],

    variations: [
      {
        color: "White",
        hex: "#ffffff",
        stock: 20,
        sizes: ["S", "M", "L", "XL"],
      },
      {
        color: "Charcoal",
        hex: "#333333",
        stock: 12,
        sizes: ["M", "L", "XL"],
      },
    ],
  },

  {
    id: 4,
    slug: "aether-cargo-pants",
    name: "Aether Cargo Pants",
    category: "Luxury Pants",
    price: 179,
    rating: 4.9,
    reviews: 167,

    description:
      "Tailored cargo pants combining futuristic utility aesthetics with premium luxury comfort.",

    story:
      "The Aether collection blends military-inspired utility design with elevated luxury tailoring.",

    features: [
      "Technical stretch fabric",
      "Tailored cargo pockets",
      "Water-resistant coating",
      "Elastic luxury waistband",
      "Premium zippers",
      "Made in Japan",
    ],

    specs: {
      material: "Technical Cotton Blend",
      fit: "Tapered",
      weight: "Midweight",
      country: "Japan",
      season: "All Season",
      warranty: "2 Years",
    },

    images: [
      "https://images.unsplash.com/photo-1506629905607-d405b7a2c5f4?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1600&auto=format&fit=crop",
    ],

    variations: [
      {
        color: "Shadow Black",
        hex: "#0f0f0f",
        stock: 9,
        sizes: ["S", "M", "L", "XL"],
      },
      {
        color: "Sand",
        hex: "#c2b280",
        stock: 5,
        sizes: ["M", "L"],
      },
    ],
  },

  {
    id: 5,
    slug: "velour-shadow-coat",
    name: "Velour Shadow Coat",
    category: "Luxury Coat",
    price: 399,
    rating: 5.0,
    reviews: 88,

    description:
      "A statement luxury coat crafted with ultra-soft velour textures and architectural silhouettes.",

    story:
      "Inspired by luxury European fashion houses and brutalist architecture, the Shadow Coat embodies elegance and dominance.",

    features: [
      "Premium velour exterior",
      "Luxury satin lining",
      "Architectural silhouette",
      "Double-breasted closure",
      "Tailored shoulder structure",
      "Handmade in Italy",
    ],

    specs: {
      material: "Premium Velour",
      fit: "Tailored",
      weight: "Heavyweight",
      country: "Italy",
      season: "Winter",
      warranty: "5 Years",
    },

    images: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1600&auto=format&fit=crop",
    ],

    variations: [
      {
        color: "Midnight Black",
        hex: "#111111",
        stock: 4,
        sizes: ["M", "L", "XL"],
      },
      {
        color: "Ivory",
        hex: "#f5f5f0",
        stock: 2,
        sizes: ["S", "M"],
      },
    ],
  },

  {
    id: 6,
    slug: "mono-tech-sneakers",
    name: "Mono Tech Sneakers",
    category: "Luxury Sneakers",
    price: 219,
    rating: 4.8,
    reviews: 271,

    description:
      "Futuristic luxury sneakers engineered with advanced comfort technology and minimalist aesthetics.",

    story:
      "Mono was designed for creators, innovators, and modern visionaries seeking technical luxury footwear.",

    features: [
      "Ultra-lightweight sole",
      "Technical mesh upper",
      "Luxury memory foam insole",
      "Reflective detailing",
      "Minimal silhouette",
      "Made in Germany",
    ],

    specs: {
      material: "Technical Mesh",
      fit: "True to Size",
      weight: "Ultra Lightweight",
      country: "Germany",
      season: "All Season",
      warranty: "2 Years",
    },

    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=1600&auto=format&fit=crop",
    ],

    variations: [
      {
        color: "White",
        hex: "#ffffff",
        stock: 18,
        sizes: ["40", "41", "42", "43", "44"],
      },
      {
        color: "Black",
        hex: "#000000",
        stock: 11,
        sizes: ["41", "42", "43", "44"],
      },
    ],
  },
];


export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // FIXED SLUG
  const resolvedParams = use(params);

  const slug = decodeURIComponent(
    resolvedParams.slug
  );
  // FIXED PRODUCT FINDER
  const product = products.find(
    (p) =>
      p.slug.trim().toLowerCase() ===
      slug.trim().toLowerCase()
  );

  // PRODUCT NOT FOUND
  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        <div className="text-center">
          <h1 className="text-6xl font-black">
            Product Not Found
          </h1>

          <p className="mt-4 text-zinc-500">
            Missing slug: {slug}
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex rounded-2xl bg-white px-6 py-4 font-semibold text-black"
          >
            Back
          </Link>
        </div>
      </main>
    );
  }

  // STATES
  const [selectedImage, setSelectedImage] = useState(
    product.images[0]
  );

  const [selectedColor, setSelectedColor] = useState(
    product.variations[0]
  );

  const [selectedSize, setSelectedSize] = useState(
    product.variations[0].sizes[0]
  );

  const [images, setsImages] = useState(
    product.images
  );
  const addItem = useCart((state) => state.addItem);
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_35%)]" />
      <Link
        href="/"
        className="mt-8 inline-flex rounded-2xl bg-white px-6 py-4 font-semibold text-black"
      >
        Back
      </Link>

      {/* PRODUCT SECTION */}
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-16 lg:grid-cols-2">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* MAIN IMAGE */}
          <div className="overflow-hidden rounded-[40px] border border-white/10 bg-zinc-950">
            <div className="relative h-[700px]">
              <Image
                src={selectedImage}
                alt={product.name}
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>

          {/* GALLERY */}
          <div className="mt-6 grid grid-cols-3 gap-4">
            {product.images.map((image) => (
              <button
                key={image}
                onClick={() => setSelectedImage(image)}
                className={`relative overflow-hidden rounded-3xl border transition ${selectedImage === image
                  ? "border-white"
                  : "border-white/10"
                  }`}
              >
                <div className="relative h-40">
                  <Image
                    src={image}
                    alt="Preview"
                    fill
                    className="object-cover"
                  />
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm uppercase tracking-[0.25em] text-zinc-400">
            {product.category}
          </div>

          <h1 className="mt-6 text-5xl font-black leading-none lg:text-7xl">
            {product.name}
          </h1>

          {/* REVIEWS */}
          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 fill-white text-white" />

              <span className="font-semibold">
                {product.rating}
              </span>
            </div>

            <div className="text-zinc-500">
              {product.reviews} reviews
            </div>
          </div>

          {/* PRICE */}
          <div className="mt-8 text-5xl font-black">
            ${product.price}
          </div>

          {/* DESCRIPTION */}
          <p className="mt-8 text-lg leading-relaxed text-zinc-400">
            {product.description}
          </p>

          {/* COLORS */}
          <div className="mt-12">
            <h3 className="mb-5 text-sm uppercase tracking-[0.25em] text-zinc-500">
              Select Color
            </h3>

            <div className="flex gap-4">
              {product.variations.map((variation) => (
                <button
                  key={variation.color}
                  onClick={() => {
                    setSelectedColor(variation);
                    setSelectedSize(variation.sizes[0]);
                  }}
                  className={`flex items-center gap-3 rounded-2xl border px-5 py-4 transition ${selectedColor.color === variation.color
                    ? "border-white bg-white text-black"
                    : "border-white/10 bg-white/5"
                    }`}
                >
                  <div
                    className="h-5 w-5 rounded-full border border-black/20"
                    style={{
                      backgroundColor: variation.hex,
                    }}
                  />

                  {variation.color}
                </button>
              ))}
            </div>
          </div>

          {/* SIZES */}
          <div className="mt-12">
            <h3 className="mb-5 text-sm uppercase tracking-[0.25em] text-zinc-500">
              Select Size
            </h3>

            <div className="flex flex-wrap gap-3">
              {selectedColor.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-2xl border px-6 py-4 text-sm font-semibold transition ${selectedSize === size
                    ? "border-white bg-white text-black"
                    : "border-white/10 bg-white/5"
                    }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* STOCK */}
          <div className="mt-8 text-zinc-500">
            {selectedColor.stock} items left in stock
          </div>

          {/* BUTTONS */}
          <div className="mt-12 flex gap-4">
            <button
              onClick={() => {
                addItem({
                  id: String(product.id),
                  name: product.name,
                  price: product.price,
                  image: product.images?.[0] ?? "/placeholder.png",
                  quantity: 1,
                })

                // optional debug
                console.log("Added to cart:", product.name);
              }}
              className="flex flex-1 items-center justify-center gap-3 rounded-3xl bg-white px-8 py-5 text-lg font-bold text-black transition hover:scale-[1.02]"
            >
              <ShoppingBag className="h-5 w-5" />
              Add To Cart
            </button>

            <button className="rounded-3xl border border-white/10 bg-white/5 px-8 py-5 transition hover:bg-white/10">
              <Heart className="h-6 w-6" />
            </button>
          </div>

          {/* BENEFITS */}
          <div className="mt-14 grid gap-4">
            <div className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/5 p-5">
              <Truck className="h-6 w-6 text-zinc-400" />

              <div>
                <p className="font-semibold">
                  Free Worldwide Shipping
                </p>

                <p className="text-sm text-zinc-500">
                  Delivery in 2–5 business days
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/5 p-5">
              <ShieldCheck className="h-6 w-6 text-zinc-400" />

              <div>
                <p className="font-semibold">
                  Premium Warranty
                </p>

                <p className="text-sm text-zinc-500">
                  2 year luxury guarantee
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* STORY */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="rounded-[40px] border border-white/10 bg-zinc-950 p-10 lg:p-16">
          <div className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.25em] text-zinc-400">
              <ShoppingBag className="h-4 w-4" />
              Product Story
            </div>

            <h2 className="text-4xl font-black lg:text-6xl">
              Designed For
              <span className="block text-zinc-500">
                The Future
              </span>
            </h2>

            <p className="mt-8 text-lg leading-relaxed text-zinc-400">
              {product.story}
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-6 lg:grid-cols-3">
          {product.features.map((feature) => (
            <div
              key={feature}
              className="rounded-[32px] border border-white/10 bg-zinc-950 p-8"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-black">
                <Check className="h-5 w-5" />
              </div>

              <h3 className="text-xl font-bold">
                {feature}
              </h3>

              <p className="mt-3 text-zinc-500">
                Precision engineered for premium luxury
                performance and comfort.
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}