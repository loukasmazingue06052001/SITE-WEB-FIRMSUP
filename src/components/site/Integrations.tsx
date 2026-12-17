"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { OUTILS_GESTION, OUTILS_QUOTIDIEN, type Outil } from "@/content/outils"

// Les intégrations en deux encarts : un système solaire en 3D (outils de gestion autour de Firms'up)
// et un nuage de logos qui tourne (outils du quotidien). Peu de texte, une seule phrase dessous.
// Adaptés de « Solar System » (Vengeance UI, licence MIT) et « Icon Cloud » (Magic UI, licence MIT), sans dépendance.

function Tuile({ outil, taille = 38 }: { outil: Outil; taille?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-[11px] bg-white shadow-[0_0_0_1px_rgba(22,17,58,0.08),0_6px_14px_-6px_rgba(22,17,58,0.35)]"
      style={{ width: taille, height: taille }}
      title={outil.nom}
    >
      {outil.trace ? (
        <svg viewBox="0 0 24 24" width={taille * 0.56} height={taille * 0.56} fill={outil.couleur} aria-hidden="true">
          <path d={outil.trace} />
        </svg>
      ) : (
        <span className="font-titre font-semibold text-[#16113A]" style={{ fontSize: taille * 0.42 }} aria-hidden="true">
          {outil.nom[0]}
        </span>
      )}
    </span>
  )
}

const COURT: Record<string, string> = { "Microsoft Dynamics 365": "Dynamics 365", "SAP Business One": "SAP" }

const ORBITES = [
  { rayon: 104, duree: 34, outils: OUTILS_GESTION.slice(0, 4) },
  { rayon: 176, duree: 52, outils: OUTILS_GESTION.slice(4, 10) },
  { rayon: 250, duree: 74, outils: OUTILS_GESTION.slice(10) },
]

function SystemeSolaire() {
  const ref = useRef<HTMLDivElement>(null)
  // L'ensemble (orbites, logos et libellés) fait 640 px de large : on le réduit pour qu'il tienne toujours dans l'encart.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const regler = () => el.style.setProperty("--k", String(Math.min(1, el.clientWidth / 640)))
    regler()
    const ro = new ResizeObserver(regler)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={ref} className="solaire" role="img" aria-label={`Outils de gestion compatibles : ${OUTILS_GESTION.map((o) => o.nom).join(", ")}`}>
      <div className="solaire-plan">
        {ORBITES.map((o, n) => (
          <div
            key={o.rayon}
            className="solaire-orbite"
            style={{
              width: o.rayon * 2,
              height: o.rayon * 2,
              margin: -o.rayon,
              ["--t" as string]: `${o.duree}s`,
              animationDirection: n % 2 ? "reverse" : "normal",
            }}
          >
            {o.outils.map((outil, i) => (
              <span
                key={outil.nom}
                className="solaire-planete"
                style={{ ["--a" as string]: `${(360 / o.outils.length) * i + n * 25}deg`, ["--r" as string]: `${o.rayon}px` }}
              >
                <span className="solaire-face" style={{ animationDirection: n % 2 ? "reverse" : "normal" }}>
                  <span className="solaire-contenu">
                    <Tuile outil={outil} />
                    <span className="mt-1 whitespace-nowrap text-[10.5px] font-semibold text-doux">{COURT[outil.nom] ?? outil.nom}</span>
                  </span>
                </span>
              </span>
            ))}
          </div>
        ))}
        <span className="solaire-centre">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/firmsup-icone.webp" alt="" width={72} height={72} className="size-[72px] max-w-none drop-shadow-[0_0_26px_rgba(108,60,225,0.5)]" />
        </span>
      </div>
    </div>
  )
}

// Points répartis régulièrement sur une sphère (spirale de Fibonacci)
const SPHERE = OUTILS_QUOTIDIEN.map((_, i) => {
  const n = OUTILS_QUOTIDIEN.length
  const y = 1 - (i / (n - 1)) * 2
  const r = Math.sqrt(1 - y * y)
  const t = i * Math.PI * (3 - Math.sqrt(5))
  return [Math.cos(t) * r, y, Math.sin(t) * r] as const
})

function NuageLogos() {
  const boite = useRef<HTMLDivElement>(null)
  const elements = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const el = boite.current
    if (!el) return
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let ax = 0.35
    let ay = 0
    let vx = 0
    let vy = 0.0045
    let appui: { x: number; y: number } | null = null
    let visible = true
    let image = 0

    const dessiner = () => {
      const R = Math.min(el.offsetWidth, el.offsetHeight) * 0.4
      const [cx, sx, cy, sy] = [Math.cos(ax), Math.sin(ax), Math.cos(ay), Math.sin(ay)]
      SPHERE.forEach(([x, y, z], i) => {
        const x1 = x * cy + z * sy
        const z1 = -x * sy + z * cy
        const y2 = y * cx - z1 * sx
        const z2 = y * sx + z1 * cx
        const e = elements.current[i]
        if (!e) return
        const p = (z2 + 1) / 2 // 0 au fond, 1 devant
        e.style.transform = `translate(-50%, -50%) translate3d(${(x1 * R).toFixed(1)}px, ${(y2 * R).toFixed(1)}px, 0) scale(${(0.55 + p * 0.6).toFixed(3)})`
        e.style.opacity = (0.25 + p * 0.75).toFixed(2)
        e.style.zIndex = String(Math.round(p * 100))
      })
    }
    const boucle = () => {
      if (visible && !appui) {
        ay += vy
        ax += vx
        vx *= 0.95
        vy = vy * 0.97 + 0.0045 * 0.03
        dessiner()
      }
      image = requestAnimationFrame(boucle)
    }
    dessiner()
    if (!reduit) image = requestAnimationFrame(boucle)

    const obs = new IntersectionObserver(([e]) => (visible = !!e?.isIntersecting))
    obs.observe(el)
    const bas = (e: PointerEvent) => (appui = { x: e.clientX, y: e.clientY })
    const bouge = (e: PointerEvent) => {
      if (!appui) return
      vy = (e.clientX - appui.x) * 0.006
      vx = -(e.clientY - appui.y) * 0.006
      ay += vy
      ax += vx
      appui = { x: e.clientX, y: e.clientY }
      dessiner()
    }
    const haut = () => (appui = null)
    el.addEventListener("pointerdown", bas)
    window.addEventListener("pointermove", bouge)
    window.addEventListener("pointerup", haut)
    return () => {
      cancelAnimationFrame(image)
      obs.disconnect()
      el.removeEventListener("pointerdown", bas)
      window.removeEventListener("pointermove", bouge)
      window.removeEventListener("pointerup", haut)
    }
  }, [])

  return (
    <div
      ref={boite}
      className="relative mx-auto h-[380px] w-full max-w-[420px] cursor-grab touch-pan-y select-none active:cursor-grabbing"
      role="img"
      aria-label={`Outils du quotidien compatibles : ${OUTILS_QUOTIDIEN.map((o) => o.nom).join(", ")}`}
    >
      {OUTILS_QUOTIDIEN.map((o, i) => (
        <span
          key={o.nom}
          ref={(e) => {
            elements.current[i] = e
          }}
          className="absolute left-1/2 top-1/2 will-change-transform"
        >
          <Tuile outil={o} taille={46} />
        </span>
      ))}
    </div>
  )
}

export function Integrations() {
  return (
    <section aria-labelledby="titre-integrations" className="border-y border-trait bg-surface">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
        <h2 id="titre-integrations" className="text-center text-[clamp(28px,3.4vw,40px)] font-semibold">
          Branché sur vos outils
        </h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <div className="overflow-hidden rounded-[28px] border border-trait bg-fond">
            <p className="px-7 pt-6 text-[15px] font-semibold text-doux">Vos outils de gestion</p>
            <SystemeSolaire />
          </div>
          <div className="overflow-hidden rounded-[28px] border border-trait bg-fond">
            <p className="px-7 pt-6 text-[15px] font-semibold text-doux">Vos outils du quotidien</p>
            <NuageLogos />
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-[720px] text-center text-[16px] leading-relaxed text-doux">
          Votre logiciel n&apos;est pas ici ? Nous réalisons aussi des intégrations à des logiciels spécifiques, vérifiées au diagnostic.{" "}
          <Link href="/integrations" className="inline-flex items-center gap-1 font-semibold text-accent-encre hover:underline">
            Voir tous les outils <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </p>
        <p className="mt-3 text-center text-[12.5px] text-doux">Les marques citées appartiennent à leurs propriétaires.</p>
      </div>
    </section>
  )
}
