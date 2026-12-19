"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, Gauge, UserCheck, X } from "lucide-react"
import { ASSISTANTS, type Assistant } from "@/content/assistants"
import { MODELES_3D } from "@/content/modeles3d"
import { POSTES, formatHeures } from "@/content/postes"
import { Personnage3D } from "./Personnage3D"

// Scène des onze assistants : carrousel en profondeur, puis fiche sur la même page.
// Construction originale, mise en scène inspirée de « Depth Carousel » (React Bits) : pas de 3D en direct,
// les personnages sont des images détourées placées dans un espace en perspective.

const N = ASSISTANTS.length

// Personnages en pied déjà livrés. Les autres gardent leur portrait en attendant leur visuel.
// x, y, l : position et largeur de la retouche « yeux fermés », en pourcentage de l'image.
const PIED: Record<string, { x: number; y: number; l: number }> = {
  paul: { x: 39.688, y: 6.583, l: 14.688 },
  camille: { x: 43.281, y: 6.75, l: 16.406 },
  hugo: { x: 38.594, y: 6.583, l: 16.25 },
  nina: { x: 40.312, y: 7.833, l: 17.969 },
  lea: { x: 40.625, y: 6.917, l: 17.969 },
}

const ecart = (i: number, p: number) => {
  let d = (i - p) % N
  if (d > N / 2) d -= N
  if (d < -N / 2) d += N
  return d
}

function Personnage({ a, vivant = false, className = "" }: { a: Assistant; vivant?: boolean; className?: string }) {
  const clin = PIED[a.slug]
  if (!clin) {
    // Visuel en pied à venir : portrait actuel dans un cadre debout
    return (
      <span className={`flex items-end justify-center ${className}`}>
        <span className="mb-[4%] block aspect-[3/4] w-[70%] overflow-hidden rounded-t-[999px] rounded-b-[28px] ring-1 ring-trait" style={{ background: `${a.couleur}22` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/assistants/${a.slug}.webp`} alt="" draggable={false} loading="lazy" className="size-full object-cover" />
        </span>
      </span>
    )
  }
  return (
    <span className={`perso ${vivant ? "perso-vivant" : ""} ${className}`}>
      <span className="perso-corps">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/assistants/pied/${a.slug}.webp`} alt="" draggable={false} loading="lazy" className="block size-full object-contain" />
        {vivant && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/assistants/pied/${a.slug}-clin.webp`}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="perso-clin"
            style={{ left: `${clin.x}%`, top: `${clin.y}%`, width: `${clin.l}%` }}
          />
        )}
      </span>
    </span>
  )
}

function Tuile({ icone, valeur, libelle, teinte }: { icone: React.ReactNode; valeur: string; libelle: string; teinte?: string }) {
  return (
    <div className="rounded-[18px] border border-trait bg-fond px-4 py-4">
      <div className="flex items-center gap-2 text-[13px] font-medium text-doux">
        <span style={teinte ? { color: teinte } : undefined}>{icone}</span>
        {libelle}
      </div>
      <p className="chiffres mt-2 font-titre text-[28px] font-semibold leading-none">{valeur}</p>
    </div>
  )
}

function Liste({ titre, items, icone }: { titre: string; items: string[]; icone: React.ReactNode }) {
  return (
    <div className="rounded-[22px] border border-trait bg-surface p-5 md:p-6">
      <h3 className="text-[16px] font-semibold">{titre}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((t) => (
          <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-encre">
            <span className="mt-[3px] shrink-0">{icone}</span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Fiche({ a, fermer, choisir }: { a: Assistant; fermer: () => void; choisir: (slug: string) => void }) {
  const postes = POSTES.filter((p) => p.assistants.includes(a.slug))
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <button type="button" onClick={fermer} className="inline-flex items-center gap-2 rounded-full border border-trait bg-surface px-4 py-2 text-[14px] font-semibold transition-colors hover:bg-surface-2">
          <ArrowLeft className="size-4" aria-hidden="true" /> Toute l&apos;équipe
        </button>

        <div className="mt-8 grid items-end gap-8 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.5fr)] lg:gap-12">
          {/* Le personnage, à gauche */}
          <div className="relative mx-auto w-full max-w-[300px] lg:max-w-none">
            <span aria-hidden="true" className="grand-mot pointer-events-none absolute inset-x-[-8%] top-[8%] select-none overflow-hidden" style={{ color: a.couleur }}>
              <span className="grand-mot-piste font-titre text-[clamp(64px,10vw,140px)] font-bold uppercase leading-none tracking-tight">
                {[0, 1].map((k) => (
                  <span key={k} className="pr-[0.5em]">
                    {a.prenom} · {a.poste} ·
                  </span>
                ))}
              </span>
            </span>
            <motion.div layoutId={`perso-${a.slug}`} className={`relative mx-auto aspect-[640/1200] ${PIED[a.slug] ? "h-[340px] sm:h-[420px] lg:h-[540px]" : "h-[230px] sm:h-[280px] lg:h-[420px]"}`} transition={{ type: "spring", stiffness: 170, damping: 24 }}>
              {MODELES_3D[a.slug] ? (
                <Personnage3D
                  src={MODELES_3D[a.slug]!}
                  libelle={`${a.prenom} en 3D, à faire tourner en glissant`}
                  repli={<Personnage a={a} vivant className="size-full" />}
                  className="absolute inset-y-0 left-1/2 w-[150%] -translate-x-1/2"
                />
              ) : (
                <Personnage a={a} vivant className="size-full" />
              )}
            </motion.div>
            <span aria-hidden="true" className="socle mx-auto -mt-5 block h-9 w-[78%]" style={{ "--teinte": a.couleur } as React.CSSProperties} />
          </div>

          {/* Sa carte de poste, en tableau de bord */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="ombre rounded-[28px] border border-trait bg-surface p-5 md:p-8"
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <h2 className="font-titre text-[clamp(32px,4vw,46px)] font-semibold leading-none">{a.prenom}</h2>
              <span className="rounded-full px-3.5 py-1.5 text-[13.5px] font-semibold text-white" style={{ background: a.couleur }}>
                {a.poste}
              </span>
            </div>
            <p className="mt-4 text-[clamp(18px,1.9vw,21px)] font-medium leading-snug">« {a.phrase} »</p>
            <p className="mt-3 max-w-[640px] text-[16px] leading-relaxed text-doux">
              <span className="font-semibold text-encre">Sa mission.</span> {a.mission}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
              <Tuile icone={<Check className="size-4" aria-hidden="true" />} teinte="var(--succes)" valeur={String(a.autonome.length)} libelle="Tâches menées seul" />
              <Tuile icone={<UserCheck className="size-4" aria-hidden="true" />} teinte="var(--accent)" valeur={String(a.valide.length)} libelle="Soumises à validation" />
              <Tuile icone={<X className="size-4" aria-hidden="true" />} teinte="#D63B3B" valeur={String(a.jamais.length)} libelle={a.jamais.length > 1 ? "Limites fixes" : "Limite fixe"} />
              <Tuile icone={<Gauge className="size-4" aria-hidden="true" />} teinte={a.couleur} valeur={a.gain === "argent" ? "Du chiffre" : "Du temps"} libelle="Il vous rend" />
            </div>

            <div className="mt-5 rounded-[18px] border border-trait bg-fond px-4 py-4">
              <p className="text-[13px] font-medium text-doux">Mesuré dans l&apos;onglet Apport de valeur</p>
              <p className="mt-1 text-[15.5px] leading-relaxed">{a.mesure}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/assistants/${a.slug}`} className="group bouton-verre bouton-verre-plein">
                Sa fiche de poste complète
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <Link href="/diagnostic" className="group bouton-verre">
                Réserver mon diagnostic
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Le reste des informations */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Liste titre={`Ce que ${a.prenom} mène seul`} items={a.autonome} icone={<Check className="size-4 text-succes" aria-hidden="true" />} />
          <Liste titre="Ce qui attend votre validation" items={a.valide} icone={<UserCheck className="size-4 text-accent" aria-hidden="true" />} />
          <Liste titre="Ce qui reste interdit" items={a.jamais} icone={<X className="size-4 text-[#D63B3B]" aria-hidden="true" />} />
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-[1.3fr_1fr]">
          <div className="rounded-[22px] border border-trait bg-surface p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[16px] font-semibold">Un exemple de ce que {a.prenom} prépare</h3>
              <span className="rounded-full border border-trait px-3 py-1 text-[12px] font-medium text-doux">Données de démonstration</span>
            </div>
            <p className="mt-4 rounded-[16px] bg-fond px-4 py-4 text-[15.5px] leading-relaxed">{a.exemple}</p>
          </div>
          {postes.length > 0 && (
            <div className="rounded-[22px] border border-trait bg-surface p-5 md:p-6">
              <h3 className="text-[16px] font-semibold">{postes.length > 1 ? "Les postes soulagés" : "Le poste soulagé"}</h3>
              <ul className="mt-4 space-y-2.5">
                {postes.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/postes/${p.slug}`} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-[14px] bg-fond px-4 py-3 text-[15px] transition-colors hover:bg-surface-2">
                      <span className="font-medium">{p.nom}</span>
                      <span className="text-[13.5px] text-doux">environ {formatHeures(p.parSemaine)} par semaine</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[13px] leading-relaxed text-doux">Temps rendu avec toute l&apos;équipe, calcul issu de notre modèle.</p>
            </div>
          )}
        </div>

        {/* Passer à un autre assistant sans quitter la page */}
        <div className="mt-10">
          <p className="text-center text-[14px] font-semibold text-doux">Voir un autre assistant</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-3 gap-y-4">
            {ASSISTANTS.map((b) => (
              <li key={b.slug}>
                <button
                  type="button"
                  onClick={() => choisir(b.slug)}
                  aria-current={b.slug === a.slug}
                  className="group flex w-[76px] flex-col items-center gap-1.5 text-[13px] font-medium"
                >
                  <span
                    className="block size-[56px] overflow-hidden rounded-full ring-2 transition-transform duration-200 group-hover:-translate-y-1 group-hover:scale-110"
                    style={{ ["--tw-ring-color" as string]: b.slug === a.slug ? b.couleur : "var(--trait)", background: `${b.couleur}26` }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={PIED[b.slug] ? `/assistants/pied/${b.slug}.webp` : `/assistants/${b.slug}.webp`}
                      alt=""
                      loading="lazy"
                      className={PIED[b.slug] ? "w-full origin-top scale-[2.6] object-cover object-top" : "size-full object-cover"}
                    />
                  </span>
                  <span className={b.slug === a.slug ? "text-encre" : "text-doux"}>{b.prenom}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  )
}

export function ScenePersonnages() {
  const reduit = useReducedMotion()
  const [pos, setPos] = useState(3) // Léa au centre
  const [choisi, setChoisi] = useState<string | null>(null)
  const [pas, setPas] = useState(210)
  const [glisse, setGlisse] = useState(0)
  const scene = useRef<HTMLDivElement>(null)
  const haut = useRef<HTMLDivElement>(null)
  const depart = useRef<number | null>(null)
  const aGlisse = useRef(false)

  const a = ASSISTANTS[((pos % N) + N) % N]!
  const fiche = choisi ? ASSISTANTS.find((x) => x.slug === choisi) ?? null : null
  const teinte = (fiche ?? a).couleur

  useEffect(() => {
    const el = scene.current
    if (!el) return
    const ro = new ResizeObserver((es) => setPas(Math.max(112, Math.min(230, (es[0]?.contentRect.width ?? 1100) / 5.4))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Adresse partageable : /assistants#lea ouvre directement la fiche de Léa
  useEffect(() => {
    const lire = () => {
      const s = window.location.hash.slice(1)
      const i = ASSISTANTS.findIndex((x) => x.slug === s)
      if (i >= 0) {
        setPos(i)
        setChoisi(s)
      } else setChoisi(null)
    }
    lire()
    window.addEventListener("hashchange", lire)
    return () => window.removeEventListener("hashchange", lire)
  }, [])

  const choisir = useCallback((slug: string | null) => {
    if (slug) setPos(ASSISTANTS.findIndex((x) => x.slug === slug))
    setChoisi(slug)
    window.history.replaceState(null, "", slug ? `#${slug}` : window.location.pathname)
    haut.current?.scrollIntoView({ block: "start", behavior: "auto" })
  }, [])

  const aller = (d: number) => setPos((p) => (((p + d) % N) + N) % N)

  return (
    <section
      ref={haut}
      aria-label="Les onze assistants"
      className="scene-assistants relative scroll-mt-20 overflow-hidden border-b border-trait pb-16 pt-10 md:pb-20 md:pt-14"
      style={{ "--teinte": teinte } as React.CSSProperties}
    >
      <span aria-hidden="true" className="scene-halo" />
      <div className="relative">
        <AnimatePresence mode="wait" initial={false}>
          {fiche ? (
            <Fiche key={`fiche-${fiche.slug}`} a={fiche} fermer={() => choisir(null)} choisir={choisir} />
          ) : (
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
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[4%] select-none text-center font-titre text-[clamp(72px,17vw,250px)] font-bold uppercase leading-none tracking-tight opacity-[0.07]" style={{ color: a.couleur }}>
                  {a.prenom}
                </span>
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
                          layoutId={centre ? `perso-${b.slug}` : undefined}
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
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
