"use client";

import { motion } from "framer-motion";

export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      <motion.div
        animate={{ x: [0, 40, -10, 0], y: [0, 20, -20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-accent/14 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -30, 25, 0], y: [0, 40, 10, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-0 top-40 h-80 w-80 rounded-full bg-accent-warm/12 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, -24, 12, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-accent-strong/10 blur-3xl"
      />
    </div>
  );
}
