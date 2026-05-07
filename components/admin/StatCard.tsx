"use client";

import { motion } from "framer-motion";

export default function StatCard({
  title,
  value,
  delay = 0,
}: {
  title: string;
  value: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay,
        ease: "easeOut",
      }}
      className="bg-white rounded-2xl p-6 shadow-sm"
    >
      <p className="text-sm text-gray-400">
        {title}
      </p>

      <p className="text-2xl font-semibold mt-2">
        {value}
      </p>
    </motion.div>
  );
}