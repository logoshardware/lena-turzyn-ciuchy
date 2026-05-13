"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Clock3,
  Globe,
  Heart,
} from "lucide-react";

export default function ContactPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-[500px] w-[500px] rounded-full bg-white/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-zinc-700/30 blur-[140px]" />
      </div>

      {/* HERO */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-36">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl"
        >
          <p className="mb-5 text-sm uppercase tracking-[0.4em] text-white/40">
            Contact Us
          </p>

          <h1 className="text-5xl font-black leading-[0.95] md:text-7xl">
            We’d Love
            <span className="block text-white/40">
              To Hear From You
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/60">
            Questions, ideas, partnerships, or support — our team is here to
            help you with anything you need.
          </p>
        </motion.div>

        {/* GRID */}
        <div className="mt-24 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          {/* LEFT FORM */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl md:p-12"
          >
            <div className="mb-10">
              <h2 className="text-3xl font-bold">
                Send a Message
              </h2>

              <p className="mt-3 text-white/50">
                Fill out the form below and our team will respond shortly.
              </p>
            </div>

            <form className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-3 block text-sm text-white/50">
                    First Name
                  </label>

                  <input
                    type="text"
                    placeholder="John"
                    className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition-all duration-300 placeholder:text-white/20 focus:border-white/30 focus:bg-black/60"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-sm text-white/50">
                    Last Name
                  </label>

                  <input
                    type="text"
                    placeholder="Doe"
                    className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition-all duration-300 placeholder:text-white/20 focus:border-white/30 focus:bg-black/60"
                  />
                </div>
              </div>

              <div>
                <label className="mb-3 block text-sm text-white/50">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition-all duration-300 placeholder:text-white/20 focus:border-white/30 focus:bg-black/60"
                />
              </div>

              <div>
                <label className="mb-3 block text-sm text-white/50">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="How can we help?"
                  className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition-all duration-300 placeholder:text-white/20 focus:border-white/30 focus:bg-black/60"
                />
              </div>

              <div>
                <label className="mb-3 block text-sm text-white/50">
                  Message
                </label>

                <textarea
                  rows={6}
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition-all duration-300 placeholder:text-white/20 focus:border-white/30 focus:bg-black/60"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="group flex items-center gap-3 rounded-2xl bg-white px-8 py-4 font-semibold text-black transition-all duration-300 hover:gap-5"
              >
                Send Message
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>
            </form>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            {/* CONTACT CARD */}
            <div className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">
              <h3 className="text-2xl font-bold">
                Contact Information
              </h3>

              <div className="mt-10 space-y-8">
                <div className="flex gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-black">
                    <Mail />
                  </div>

                  <div>
                    <p className="text-sm text-white/40">
                      Email
                    </p>

                    <p className="mt-1 text-lg font-medium">
                      hello@nurofuel.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-black">
                    <Phone />
                  </div>

                  <div>
                    <p className="text-sm text-white/40">
                      Phone
                    </p>

                    <p className="mt-1 text-lg font-medium">
                      +48 555 902 881
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-black">
                    <MapPin />
                  </div>

                  <div>
                    <p className="text-sm text-white/40">
                      Location
                    </p>

                    <p className="mt-1 text-lg font-medium">
                      Warsaw, Poland
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-black">
                    <Clock3 />
                  </div>

                  <div>
                    <p className="text-sm text-white/40">
                      Working Hours
                    </p>

                    <p className="mt-1 text-lg font-medium">
                      Mon – Fri / 9:00 – 18:00
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* SOCIALS */}
            <div className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">
              <h3 className="text-2xl font-bold">
                Follow Us
              </h3>

              <p className="mt-3 text-white/50">
                Stay connected with us on social media.
              </p>

              <div className="mt-8 flex gap-4">
                {[Globe, Heart].map((Icon, i) => (
                  <motion.a
                    key={i}
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    href="#"
                    className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/40 text-white transition-all duration-300 hover:border-white/30 hover:bg-white hover:text-black"
                  >
                    <Icon />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* PREMIUM CARD */}
            <div className="relative overflow-hidden rounded-[36px] bg-white p-8 text-black">
              <div className="absolute right-[-40px] top-[-40px] h-44 w-44 rounded-full bg-black/10 blur-3xl" />

              <div className="relative">
                <p className="text-sm uppercase tracking-[0.3em] text-black/40">
                  Premium Support
                </p>

                <h3 className="mt-4 text-3xl font-black leading-tight">
                  Fast responses.
                  <span className="block">
                    Real human support.
                  </span>
                </h3>

                <p className="mt-4 text-black/60">
                  Our support team is dedicated to helping you quickly and
                  professionally.
                </p>

                <button className="mt-8 rounded-2xl bg-black px-6 py-4 font-semibold text-white transition-all duration-300 hover:scale-105">
                  Contact Support
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}