"use client"

import { useRef } from "react"

// Grille de cartes éclairées par la souris : un halo suit le curseur et fait briller le bord des cartes proches.
// Adapté de « Magic Bento » (React Bits, licence MIT), réduit au halo et au bord lumineux, sans bibliothèque.
export function GrilleLumiere({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={ref}
      className={`grille-lumiere ${className}`}
      onPointerMove={(e) => {
        ref.current?.querySelectorAll<HTMLElement>(".carte-lumiere").forEach((c) => {
          const r = c.getBoundingClientRect()
          c.style.setProperty("--mx", `${e.clientX - r.left}px`)
          c.style.setProperty("--my", `${e.clientY - r.top}px`)
        })
      }}
    >
      {children}
    </div>
  )
}
