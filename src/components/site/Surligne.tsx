"use client"

import { motion, useReducedMotion } from "framer-motion"

// Mots surlignés comme au feutre quand ils arrivent à l'écran. Adapté de « Highlighter » (Magic UI, licence MIT), en CSS.
export function Surligne({ children }: { children: React.ReactNode }) {
  const reduit = useReducedMotion()
  return (
    <motion.span
      className="surligne"
      initial={{ backgroundSize: reduit ? "100% 100%" : "0% 100%" }}
      whileInView={{ backgroundSize: "100% 100%" }}
      viewport={{ once: true, margin: "0px 0px -18% 0px" }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.span>
  )
}
