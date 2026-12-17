"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion"

// Fil fin, vert puis violet, qui forme un nœud derrière le titre, puis suit la page au défilement jusque sous le carrousel.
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
  let epaisseur = 3.5
  let yVert = 0
  let yViolet = 1
  if (geo) {
    const { l, h, titre, haut, bas } = geo
    const large = l >= 1024
    epaisseur = large ? 3.5 : 2.5
    const R = large ? Math.min(240, l * 0.17) : l * 0.26
    const n = noeud(large ? l * 0.72 : l * 0.74, titre + (large ? 10 : -10), R)
    traceNoeud = lisser(n)
    // Dégradé le long de la page : vert sur le nœud, violet à partir des chiffres
    yVert = titre + R * 0.4
    yViolet = haut + 40

    const fin = n[n.length - 1]!
    const avant = n[n.length - 2]!
    // Le fil contourne les blocs : il passe dans les couloirs vides et dans les marges, jamais derrière un composant
    const yA = haut - (large ? 62 : 34) // couloir au-dessus des chiffres
    const yB = bas + (large ? 64 : 34) // couloir sous les chiffres
    const yFin = h - (large ? 56 : 26)
    if (large) {
      const cg = (l - Math.min(l, 1200)) / 2 + 32 // bord gauche du contenu
      const cd = l - cg
      // Dans les marges quand l'écran est assez large, sinon le fil sort de l'écran et revient plus bas
      const xMin = l >= 1320 ? 46 : -36
      const xMax = l - xMin
      const kG = (cg + 60 - xMin) / 0.75
      const kD = (xMax - (cd - 60)) / 0.75
      const entree = lisser([avant, fin, [xMax - 10, (fin[1] + yA) / 2 + 10], [cd - 80, yA], [cd - 260, yA]]).replace(
        /^M [\d.-]+ [\d.-]+ C [^C]+/,
        `M ${fin[0]} ${fin[1]} `,
      )
      traceSuite = [
        entree,
        `L ${cg + 60} ${yA}`,
        `C ${cg + 60 - kG} ${yA}, ${cg + 60 - kG} ${yB}, ${cg + 60} ${yB}`, // contourne les chiffres par la gauche
        `L ${cd - 60} ${yB}`,
        `C ${cd - 60 + kD} ${yB}, ${cd - 60 + kD} ${yFin}, ${cd - 60} ${yFin}`, // contourne le carrousel par la droite
        `L ${l / 2} ${yFin}`,
      ].join(" ")
    } else {
      // Sur téléphone, pas de marge libre : le fil s'arrête dans le couloir, avant les chiffres
      traceSuite = lisser([avant, fin, [l * 0.8, (fin[1] + yA) / 2], [l * 0.5, yA]]).replace(
        /^M [\d.-]+ [\d.-]+ C [^C]+/,
        `M ${fin[0]} ${fin[1]} `,
      )
    }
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
          <defs>
            <linearGradient id="fil-degrade" gradientUnits="userSpaceOnUse" x1="0" y1={yVert} x2="0" y2={yViolet}>
              <stop offset="0" stopColor="#2ECC8A" />
              <stop offset="1" stopColor="var(--accent)" />
            </linearGradient>
          </defs>
          <motion.path
            d={traceNoeud}
            stroke="url(#fil-degrade)"
            strokeWidth={epaisseur}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduit ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2, ease: [0.3, 0.1, 0.2, 1] }}
          />
          <motion.path
            d={traceSuite}
            stroke="url(#fil-degrade)"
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
