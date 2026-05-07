"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function VisionPage() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.4, 1], [1, 1, 0]);

  return (
    <div ref={ref} className="bg-black text-white">

      {/* HERO SCENE */}
      <section className="h-screen flex items-center justify-center relative overflow-hidden">
        
        {/* BACKGROUND LAYER */}
        <motion.div
          style={{ y: y2 }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#222,_#000)]"
        />

        {/* MAIN CONTENT */}
        <motion.div
          style={{ y: y1, opacity }}
          className="text-center z-10 max-w-4xl px-6"
        >
          <p className="text-sm tracking-widest text-gray-400 uppercase">
            Introducing
          </p>

          <h1 className="text-5xl md:text-7xl font-semibold mt-4 leading-tight">
            The Future of Experience
          </h1>

          <p className="text-gray-400 mt-6 text-lg">
            A spatial computing experience designed to feel invisible, yet powerful.
          </p>
        </motion.div>
      </section>

      {/* SCENE 2 - PRODUCT REVEAL */}
      <section className="h-screen flex items-center justify-center relative overflow-hidden bg-black">
        
        <motion.div
          initial={{ opacity: 0, scale: 1.2 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="absolute inset-0 bg-gradient-to-b from-black via-zinc-900 to-black"
        />

        <div className="relative text-center max-w-3xl px-6">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-semibold"
          >
            Immersive. Intuitive. Infinite.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 mt-6"
          >
            Every detail responds to you — not the other way around.
          </motion.p>
        </div>
      </section>

      {/* SCENE 3 - FLOATING PRODUCT VISUAL */}
      <section className="h-screen flex items-center justify-center relative bg-black overflow-hidden">
        
        {/* FLOATING IMAGE EFFECT */}
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.8 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="w-[400px] h-[500px] rounded-3xl bg-gradient-to-tr from-zinc-800 to-zinc-900 shadow-2xl"
        />

        {/* GLOW EFFECT */}
        <div className="absolute w-[600px] h-[600px] bg-blue-500/10 blur-3xl rounded-full" />
      </section>

      {/* SCENE 4 - FINAL CTA */}
      <section className="h-screen flex items-center justify-center text-center bg-black">
        <div className="max-w-2xl px-6">

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl font-semibold"
          >
            Experience the next era
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-400 mt-6"
          >
            Designed for creators, builders, and visionaries.
          </motion.p>

          <motion.a
            href="/products"
            whileHover={{ scale: 1.05 }}
            className="inline-block mt-10 bg-white text-black px-6 py-3 rounded-full"
          >
            Explore Products
          </motion.a>

        </div>
      </section>

    </div>
  );
}