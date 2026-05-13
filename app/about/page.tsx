"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Sparkles,
  ShieldCheck,
  Truck,
  Star,
  ArrowRight,
} from "lucide-react";

const stats = [
  {
    number: "50K+",
    label: "Happy Customers",
  },
  {
    number: "120+",
    label: "Premium Products",
  },
  {
    number: "24/7",
    label: "Customer Support",
  },
];

const values = [
  {
    icon: Sparkles,
    title: "Premium Quality",
    text: "Every piece is crafted with attention to detail, luxury fabrics, and modern aesthetics.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Brand",
    text: "Thousands of customers trust our products for quality, comfort, and timeless style.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    text: "Worldwide shipping with fast and secure delivery directly to your door.",
  },
];

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <div className="absolute left-[-10%] top-[-10%] h-[500px] w-[500px] rounded-full bg-white/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-zinc-700/30 blur-[140px]" />
      </div>

      {/* HERO */}
      <section className="relative z-10 mx-auto grid max-w-7xl gap-16 px-6 pb-24 pt-36 lg:grid-cols-2 lg:items-center">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-5 text-sm uppercase tracking-[0.4em] text-white/40">
            About Our Brand
          </p>

          <h1 className="text-5xl font-black leading-[0.95] md:text-7xl">
            Redefining
            <span className="block text-white/40">
              Modern Fashion
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/60">
            We create premium fashion for people who value confidence,
            elegance, and individuality. Every collection is designed to blend
            luxury aesthetics with everyday comfort.
          </p>

          <div className="mt-10 flex flex-wrap gap-6">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="rounded-3xl border border-white/10 bg-white/5 px-8 py-6 backdrop-blur-xl"
              >
                <h3 className="text-3xl font-black">
                  {stat.number}
                </h3>

                <p className="mt-2 text-sm uppercase tracking-[0.2em] text-white/40">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[40px] bg-white/10 blur-3xl" />

          <div className="relative overflow-hidden rounded-[40px] border border-white/10">
            <Image
              src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1400&auto=format&fit=crop"
              alt="Fashion"
              width={900}
              height={1200}
              className="h-[700px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            <div className="absolute bottom-0 left-0 p-10">
              <div className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-white/70">
                <Star className="h-4 w-4 fill-white text-white" />
                Luxury Fashion
              </div>

              <h3 className="mt-4 text-4xl font-black">
                Designed To
                <span className="block">
                  Inspire Confidence
                </span>
              </h3>
            </div>
          </div>
        </motion.div>
      </section>

      {/* STORY */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <p className="mb-4 text-sm uppercase tracking-[0.4em] text-white/40">
              Our Story
            </p>

            <h2 className="text-4xl font-black md:text-5xl">
              Fashion Built
              <span className="block text-white/40">
                Around Identity
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-6 text-lg leading-relaxed text-white/60"
          >
            <p>
              Our brand started with a simple mission: create clothing that
              feels luxurious, timeless, and expressive. We believe fashion is
              more than appearance — it’s identity.
            </p>

            <p>
              From premium streetwear to elegant essentials, every collection
              is designed with a balance of modern minimalism and bold
              confidence.
            </p>

            <button className="group mt-6 flex items-center gap-3 rounded-2xl bg-white px-8 py-4 font-semibold text-black transition-all duration-300 hover:gap-5">
              Explore Collections
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* VALUES */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-32">
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-white/40">
            Why Choose Us
          </p>

          <h2 className="text-4xl font-black md:text-6xl">
            Crafted For
            <span className="block text-white/40">
              Modern Lifestyle
            </span>
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {values.map((value, i) => {
            const Icon = value.icon;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-white/20"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white text-black transition-transform duration-500 group-hover:scale-110">
                  <Icon className="h-8 w-8" />
                </div>

                <h3 className="mt-8 text-2xl font-bold">
                  {value.title}
                </h3>

                <p className="mt-4 leading-relaxed text-white/60">
                  {value.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>
    </main>
  );
}