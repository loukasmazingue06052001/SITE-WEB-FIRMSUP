"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { ASSISTANTS } from "@/content/assistants"
import { Personnage } from "./Personnage"

// Scène des onze assistants : carrousel en profondeur. Un clic sur le personnage du centre ouvre sa fiche.
// Construction originale, mise en scène inspirée de « Depth Carousel » (React Bits) : pas de 3D en direct,
// les personnages sont des images détourées placées dans un espace en perspective.

const N = ASSISTANTS.length

const ecart = (i: number, p: number) => {
  let d = (i - p) % N
  if (d > N / 2) d -= N
  if (d < -N / 2) d += N
  return d
}

export function ScenePersonnages() {
  const reduit = useReducedMotion()
  const [pos, setPos] = useState(3) // Léa au centre
  const [pas, setPas] = useState(210)
  const [glisse, setGlisse] = useState(0)
  const scene = useRef<HTMLDivElement>(null)
  const depart = useRef<number | null>(null)
  const aGlisse = useRef(false)

  const a = ASSISTANTS[((pos % N) + N) % N]!
  const teinte = a.couleur
  const router = useRouter()

  // Écart entre deux personnages, d'après la largeur réelle de la scène. Une mesure nulle (page encore
  // masquée au retour d'une fiche) est ignorée, sinon les personnages se resserrent.
  useEffect(() => {
    const el = scene.current
    if (!el) return
    const mesurer = () => {
      const l = el.getBoundingClientRect().width
      if (l > 200) setPas(Math.max(112, Math.min(230, l / 5.4)))
    }
    mesurer()
    const image = requestAnimationFrame(mesurer)
    const ro = new ResizeObserver(mesurer)
    ro.observe(el)
    window.addEventListener("resize", mesurer)
    window.addEventListener("pageshow", mesurer)
    return () => {
      cancelAnimationFrame(image)
      ro.disconnect()
      window.removeEventListener("resize", mesurer)
      window.removeEventListener("pageshow", mesurer)
    }
  }, [])

  // Au retour d'une fiche, l'assistant que l'on vient de consulter est au centre
  useEffect(() => {
    const image = requestAnimationFrame(() => {
      try {
        sessionStorage.removeItem("venu-de-equipe")
        const i = ASSISTANTS.findIndex((x) => x.slug === sessionStorage.getItem("assistant-vu"))
        if (i >= 0) setPos(i)
      } catch {}
    })
    return () => cancelAnimationFrame(image)
  }, [])

  // Anciennes adresses /assistants#lea : elles mènent à la fiche de Léa
  useEffect(() => {
    const h = window.location.hash.slice(1)
    if (ASSISTANTS.some((x) => x.slug === h)) router.replace(`/assistants/${h}`)
  }, [router])

  // La fiche de chaque assistant a sa propre adresse : on y va au clic sur le personnage du centre
  const choisir = useCallback(
    (slug: string) => {
      try {
        // La fiche saura que « Toute l'équipe » doit simplement revenir en arrière
        sessionStorage.setItem("venu-de-equipe", "1")
      } catch {}
      router.push(`/assistants/${slug}`)
    },
    [router],
  )

  const aller = (d: number) => setPos((p) => (((p + d) % N) + N) % N)

  return (
    <section
      id="equipe"
      aria-label="Les onze assistants"
      className="scene-assistants relative scroll-mt-20 overflow-hidden border-b border-trait pb-16 pt-10 md:pb-20 md:pt-14"
      style={{ "--teinte": teinte } as React.CSSProperties}
    >
      <span aria-hidden="true" className="scene-halo" />
      <div className="relative">
            <motion.div key="carrousel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <div
                ref={scene}
                role="group"
                aria-roledescription="carrousel"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") aller(1)
                  if (e.key === "ArrowLeft") aller(-1)
                  if (e.key === "Enter") choisir(a.slug)
                }}
                onPointerDown={(e) => {
                  depart.current = e.clientX
                  aGlisse.current = false
                }}
                onPointerMove={(e) => {
                  if (depart.current === null) return
                  const dx = e.clientX - depart.current
                  if (Math.abs(dx) > 6) aGlisse.current = true
                  setGlisse(dx)
                }}
                onPointerUp={() => {
                  if (depart.current === null) return
                  depart.current = null
                  const n = Math.round(-glisse / pas)
                  setGlisse(0)
                  if (n) aller(n)
                }}
                onPointerLeave={() => {
                  if (depart.current === null) return
                  depart.current = null
                  setGlisse(0)
                }}
                className="relative mx-auto h-[360px] max-w-[1400px] cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing sm:h-[440px] lg:h-[520px]"
                style={{ perspective: 1300 }}
              >
                <span aria-hidden="true" className="aureole left-1/2 top-[40%] h-[86%]" />
                <ul className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
                  {ASSISTANTS.map((b, i) => {
                    const d = ecart(i, pos)
                    const dg = d - glisse / pas
                    const abs = Math.abs(dg)
                    const centre = d === 0
                    return (
                      <motion.li
                        key={b.slug}
                        className="absolute bottom-0 left-1/2 h-[88%] w-0"
                        style={{ zIndex: 50 - Math.round(abs * 5), pointerEvents: abs > 3.4 ? "none" : "auto" }}
                        initial={false}
                        animate={{
                          x: dg * pas * (1 + Math.min(abs, 4) * 0.12),
                          z: -Math.min(abs, 4) * 150,
                          rotateY: Math.max(-3, Math.min(3, dg)) * -9,
                          scale: centre ? 1.12 : 0.92,
                          opacity: abs > 3.4 ? 0 : 1,
                          filter: centre ? "grayscale(0) brightness(1)" : `grayscale(0.75) brightness(${Math.max(0.38, 0.7 - abs * 0.1)})`,
                        }}
                        transition={reduit || glisse ? { duration: 0 } : { type: "spring", stiffness: 150, damping: 22 }}
                      >
                        <span className="absolute bottom-0 left-0 block h-full -translate-x-1/2" style={{ aspectRatio: "640 / 1200" }}>
                        <motion.button
                          type="button"
                          aria-label={centre ? `Ouvrir la fiche de ${b.prenom}, ${b.poste}` : `Amener ${b.prenom} au centre`}
                          tabIndex={centre ? 0 : -1}
                          onClick={() => {
                            if (aGlisse.current) return
                            if (centre) choisir(b.slug)
                            else setPos(i)
                          }}
                          className="block size-full origin-bottom"
                        >
                          <Personnage a={b} vivant={centre && !reduit} className="size-full" />
                        </motion.button>
                        </span>
                      </motion.li>
                    )
                  })}
                </ul>
              </div>

              {/* Socle lumineux, prénom et poste : sous la scène, jamais recouverts */}
              <div className="relative mx-auto -mt-3 max-w-[1200px] px-5 text-center md:px-8">
                <span aria-hidden="true" className="socle mx-auto block h-10 w-[min(360px,70%)]" />
                <div className="mt-5 flex items-center justify-center gap-3 sm:gap-6">
                  <button type="button" onClick={() => aller(-1)} aria-label="Assistant précédent" className="grid size-11 shrink-0 place-items-center rounded-full border border-trait bg-surface transition-colors hover:bg-surface-2">
                    <ChevronLeft className="size-5" aria-hidden="true" />
                  </button>
                  <div className="min-w-0 sm:w-[340px]" aria-live="polite">
                    <p className="font-titre text-[clamp(30px,4.4vw,44px)] font-semibold leading-none">{a.prenom}</p>
                    <p className="mt-2 text-[16px] font-semibold" style={{ color: a.couleur }}>
                      <span className="texte-teinte">{a.poste}</span>
                    </p>
                  </div>
                  <button type="button" onClick={() => aller(1)} aria-label="Assistant suivant" className="grid size-11 shrink-0 place-items-center rounded-full border border-trait bg-surface transition-colors hover:bg-surface-2">
                    <ChevronRight className="size-5" aria-hidden="true" />
                  </button>
                </div>
                <p className="mx-auto mt-4 min-h-[3.2em] max-w-[520px] text-[16.5px] leading-relaxed text-doux">« {a.phrase} »</p>
                <button type="button" onClick={() => choisir(a.slug)} className="group bouton-verre bouton-verre-plein mt-5">
                  Découvrir {a.prenom}
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
                <div className="mx-auto mt-7 flex max-w-[260px] items-center gap-1.5" aria-hidden="true">
                  {ASSISTANTS.map((b, i) => (
                    <span key={b.slug} className="h-[3px] flex-1 rounded-full transition-colors duration-300" style={{ background: i === pos ? a.couleur : "var(--trait)" }} />
                  ))}
                </div>
                <p className="mt-3 text-[13px] text-doux">Faites glisser, ou utilisez les flèches</p>
              </div>
            </motion.div>
      </div>
    </section>
  )
}
