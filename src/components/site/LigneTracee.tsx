"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion"

// Fil épais qui forme un nœud derrière le titre, puis suit la page au défilement jusque sous le carrousel.
// Mise en scène reprise de « SVG follow scroll » (Skiper UI) ; le tracé est le nôtre, calculé à partir de la page.

type Pt = [number, number]

// Courbe lisse passant par tous les points (Catmull-Rom converti en Bézier)
function lisser(pts: Pt[]): string {
  if (pts.length < 2) return ""
  const r = (n: number) => Math.round(n * 10) / 10
  let d = `M ${r(pts[0]![0])} ${r(pts[0]![1])}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]!
    const p1 = pts[i]!
    const p2 = pts[i + 1]!
    const p3 = pts[Math.min(pts.length - 1, i + 2)]!
    d += ` C ${r(p1[0] + (p2[0] - p0[0]) / 6)} ${r(p1[1] + (p2[1] - p0[1]) / 6)}, ${r(p2[0] - (p3[0] - p1[0]) / 6)} ${r(p2[1] - (p3[1] - p1[1]) / 6)}, ${r(p2[0])} ${r(p2[1])}`
  }
  return d
}

// Le nœud : une boucle qui tourne un peu plus de trois fois autour d'un centre qui se déplace
function noeud(cx: number, cy: number, R: number): Pt[] {
  const pts: Pt[] = []
  const N = 110
  for (let i = 0; i <= N; i++) {
    const u = i / N
    const angle = -2.5 + Math.PI * 2 * 3.7 * u
    const rayon = R * (0.56 + 0.44 * Math.sin(Math.PI * 2 * 1.45 * u + 0.4))
    const ox = cx + R * 0.5 * Math.sin(Math.PI * 2 * 0.75 * u + 0.3)
    const oy = cy + R * 0.3 * Math.sin(Math.PI * 2 * 1.35 * u)
    pts.push([ox + rayon * Math.cos(angle), oy + rayon * Math.sin(angle)])
  }
  return pts
}

type Geo = { l: number; h: number; titre: number; haut: number; bas: number }

export function LigneTracee({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [geo, setGeo] = useState<Geo | null>(null)
  const reduit = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end 85%"] })
  const avance = useSpring(scrollYProgress, { damping: 34, stiffness: 110 })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const mesurer = () => {
      const cadre = el.getBoundingClientRect()
      const milieu = (sel: string) => {
        const r = el.querySelector<HTMLElement>(sel)?.getBoundingClientRect()
        return r ? { haut: r.top - cadre.top, bas: r.bottom - cadre.top } : null
      }
      const t = milieu("[data-ligne='titre']")
      const c = milieu("[data-ligne='chiffres']")
      setGeo({
        l: el.offsetWidth,
        h: el.offsetHeight,
        titre: t ? (t.haut + t.bas) / 2 : 260,
        haut: c ? c.haut : el.offsetHeight * 0.55,
        bas: c ? c.bas : el.offsetHeight * 0.65,
      })
    }
    mesurer()
    const obs = new ResizeObserver(mesurer)
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  let traceNoeud = ""
  let traceSuite = ""
  let epaisseur = 14
  if (geo) {
    const { l, h, titre, haut, bas } = geo
    const large = l >= 1024
    epaisseur = large ? Math.min(18, Math.max(13, l * 0.0115)) : 9
    const R = large ? Math.min(240, l * 0.17) : l * 0.26
    const n = noeud(large ? l * 0.72 : l * 0.74, titre + (large ? 10 : -10), R)
    traceNoeud = lisser(n)

    const fin = n[n.length - 1]!
    const avant = n[n.length - 2]!
    const yA = haut - (large ? 44 : 30) // couloir au-dessus des chiffres
    const yB = bas + (large ? 50 : 34) // couloir sous les chiffres
    const yFin = h - (large ? 44 : 26)
    const bord = large ? Math.max(40, (l - 1136) / 2 - 70) : -14
    const suite: Pt[] = [
      avant,
      fin,
      [l - bord + 10, (fin[1] + yA) / 2 + 40],
      [l * 0.72, yA],
      [l * 0.3, yA + 4],
      [bord - 20, (yA + yB) / 2],
      [l * 0.3, yB - 4],
      [l * 0.7, yB + 8],
      [l - bord + 16, yB + (yFin - yB) * 0.48],
      [l * 0.76, yFin - 8],
      [l * 0.5, yFin],
    ]
    // Le premier point ne sert qu'à garder la direction de sortie du nœud
    traceSuite = lisser(suite).replace(/^M [\d.-]+ [\d.-]+ C [^C]+/, `M ${fin[0]} ${fin[1]} `)
  }

  return (
    <div ref={ref} className="relative overflow-hidden">
      {geo && (
        <svg
          className="fil pointer-events-none absolute inset-0 z-0"
          width={geo.l}
          height={geo.h}
          viewBox={`0 0 ${geo.l} ${geo.h}`}
          fill="none"
          aria-hidden="true"
        >
          <motion.path
            d={traceNoeud}
            stroke="var(--fil)"
            strokeWidth={epaisseur}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduit ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2, ease: [0.3, 0.1, 0.2, 1] }}
          />
          <motion.path
            d={traceSuite}
            stroke="var(--fil)"
            strokeWidth={epaisseur}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: reduit ? 1 : avance }}
          />
        </svg>
      )}
      <div className="relative z-10">{children}</div>
    </div>
  )
}
