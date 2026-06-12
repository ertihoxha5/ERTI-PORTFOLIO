"use client";

import { motion } from "framer-motion";

export function SectionDivider() {
  return (
    <div className="section-padding relative py-6" aria-hidden>
      <div className="container-max">
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="section-line origin-center"
        />
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
          className="absolute top-1/2 left-1/2 flex h-2 w-2 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        >
          <span className="absolute h-8 w-8 rounded-full bg-accent/10" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
        </motion.div>
      </div>
    </div>
  );
}