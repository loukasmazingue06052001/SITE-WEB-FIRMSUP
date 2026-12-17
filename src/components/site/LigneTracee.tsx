"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"

// Ligne qui se trace en suivant le défilement, du haut de page jusque sous le carrousel des assistants.
// Inspirée de « SVG follow scroll » (Skiper UI). Le tracé est calculé en pixels à partir de la taille du bloc.
export function LigneTracee({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [geo, setGeo] = useState<{ l: number; h: number; haut: number; bas: number } | null>(null)
  const reduit = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end 80%"] })
  const avance = useSpring(useTransform(scrollYProgress, [0, 1], [0.06, 1]), { damping: 32, stiffness: 120 })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const mesurer = () => {
      // Le bloc des chiffres sert de repère : la ligne le contourne par les couloirs vides au-dessus et en dessous
      const repere = el.querySelector<HTMLElement>("[data-ligne='chiffres']")
      const cadre = el.getBoundingClientRect()
      const r = repere?.getBoundingClientRect()
      setGeo({
        l: el.offsetWidth,
        h: el.offsetHeight,
        haut: r ? r.top - cadre.top : el.offsetHeight * 0.55,
        bas: r ? r.bottom - cadre.top : el.offsetHeight * 0.65,
      })
    }
    mesurer()
    const obs = new ResizeObserver(mesurer)
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  let trace = ""
  if (geo) {
    const { l, h, haut, bas } = geo
    const contenu = Math.min(l, 1200) - 64
    const marge = Math.max(14, (l - contenu) / 2 - 56) // couloir à gauche et à droite du contenu
    const g = Math.round(marge)
    const d = Math.round(l - marge)
    const yA = Math.round(haut - 40) // couloir entre le haut de page et les chiffres
    const yB = Math.round(bas + 46) // couloir entre les chiffres et le titre du carrousel
    const yFin = h - 34
    trace = [
      `M ${g + 30} 96`,
      `C ${g - 10} 180, ${g} ${yA - 260}, ${g} ${yA - 130}`,
      `C ${g} ${yA - 20}, ${g + 80} ${yA}, ${g + 220} ${yA}`,
      `L ${d - 220} ${yA}`,
      `C ${d - 60} ${yA}, ${d} ${yA + 10}, ${d} ${Math.round((yA + yB) / 2)}`,
      `C ${d} ${yB - 10}, ${d - 60} ${yB}, ${d - 220} ${yB}`,
      `L ${g + 220} ${yB}`,
      `C ${g + 60} ${yB}, ${g} ${yB + 20}, ${g} ${yB + 150}`,
      `L ${g} ${yFin - 150}`,
      `C ${g} ${yFin - 30}, ${g + 80} ${yFin}, ${g + 240} ${yFin}`,
      `L ${Math.round(l / 2)} ${yFin}`,
    ].join(" ")
  }

  return (
    <div ref={ref} className="relative overflow-hidden">
      {geo && (
        <svg
          className="pointer-events-none absolute inset-0 z-0 hidden lg:block"
          width={geo.l}
          height={geo.h}
          viewBox={`0 0 ${geo.l} ${geo.h}`}
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ligne-tracee" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6C3CE1" />
              <stop offset="0.6" stopColor="#8C66F2" />
              <stop offset="1" stopColor="#2ECC8A" />
            </linearGradient>
          </defs>
          <path d={trace} stroke="var(--trait)" strokeWidth="2" strokeLinecap="round" />
          <motion.path
            d={trace}
            stroke="url(#ligne-tracee)"
            strokeWidth="3"
            strokeLinecap="round"
            style={{ pathLength: reduit ? 1 : avance }}
          />
        </svg>
      )}
      <div className="relative z-10">{children}</div>
    </div>
  )
}
