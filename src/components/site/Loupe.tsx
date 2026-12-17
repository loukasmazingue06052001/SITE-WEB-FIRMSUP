"use client"

import { useRef, useState } from "react"

// Loupe sur une capture du logiciel : un disque agrandi suit la souris. Adapté de « Lens » (Magic UI, licence MIT).
// Le contenu est rendu deux fois ; la copie agrandie est masquée aux lecteurs d'écran.
export function Loupe({ children, zoom = 1.9, rayon = 92, className = "" }: { children: React.ReactNode; zoom?: number; rayon?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)
  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return
        const r = ref.current!.getBoundingClientRect()
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top })
      }}
      onPointerLeave={() => setPos(null)}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: pos ? 1 : 0,
          clipPath: `circle(${rayon}px at ${pos?.x ?? 0}px ${pos?.y ?? 0}px)`,
          filter: "drop-shadow(0 0 0 rgba(0,0,0,0))",
        }}
      >
        <div style={{ transform: `scale(${zoom})`, transformOrigin: `${pos?.x ?? 0}px ${pos?.y ?? 0}px` }}>{children}</div>
        <span
          className="absolute rounded-full ring-2 ring-white/80 shadow-[0_8px_30px_rgba(22,17,58,0.45)]"
          style={{ left: (pos?.x ?? 0) - rayon, top: (pos?.y ?? 0) - rayon, width: rayon * 2, height: rayon * 2 }}
        />
      </div>
    </div>
  )
}
