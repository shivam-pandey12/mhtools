"use client";

import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute left-[8%] top-10 h-56 w-56 rounded-full bg-primary/20 blur-3xl"
        animate={{ y: [0, 18, 0], opacity: [0.45, 0.68, 0.45] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[6%] top-32 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
        animate={{ y: [0, -18, 0], opacity: [0.32, 0.52, 0.32] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
