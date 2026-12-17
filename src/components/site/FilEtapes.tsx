"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion"

// Fil qui se trace en suivant le défilement et relie les étapes : vert au départ, violet ensuite, comme sur l'accueil.
// Inspiré de « SVG follow scroll » (Skiper UI), sans le gribouillis : un trait fin dans la marge, qui ne passe sous aucune carte.
export function FilEtapes({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduit = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.62", "end 0.62"] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })
  return (
    <div ref={ref} className={`relative pl-9 md:pl-16 ${className}`}>
      <span className="absolute bottom-2 left-[9px] top-2 w-[3.5px] rounded-full bg-trait md:left-[22px]" aria-hidden="true" />
      <motion.span
        className="absolute bottom-2 left-[9px] top-2 w-[3.5px] origin-top rounded-full bg-gradient-to-b from-vert via-violet to-violet md:left-[22px]"
        style={{ scaleY: reduit ? 1 : scaleY }}
        aria-hidden="true"
      />
      {children}
    </div>
  )
}

// Nœud posé sur le fil : il s'allume quand le fil l'atteint.
export function NoeudFil({ children }: { children?: React.ReactNode }) {
  return (
    <motion.span
      className="chiffres absolute -left-9 top-0 z-10 inline-flex size-[22px] items-center justify-center rounded-full border-[3px] font-titre text-[12px] font-semibold md:-left-16 md:size-12 md:border-[3.5px] md:text-[17px]"
      initial={{ backgroundColor: "var(--fond)", borderColor: "var(--trait)", color: "var(--doux)", scale: 0.9 }}
      whileInView={{ backgroundColor: "var(--accent)", borderColor: "var(--accent)", color: "#ffffff", scale: 1 }}
      viewport={{ margin: "0px 0px -38% 0px" }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      aria-hidden="true"
    >
      <span className="max-md:hidden">{children}</span>
    </motion.span>
  )
}
