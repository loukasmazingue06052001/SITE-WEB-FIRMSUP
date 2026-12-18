"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, Minus, Plus } from "lucide-react"
import { motion, useReducedMotion, useSpring, useTransform } from "framer-motion"
import { MINIMUM_UTILISATEURS, PACKS } from "@/content/packs"
import { POSTES, SEMAINES_PAR_AN } from "@/content/postes"
import { Compteur } from "./Compteur"

const PACK = PACKS.find((p) => p.recommande) ?? PACKS[0]!
const ECHELLE = 6 // la jauge va de 0 à 6 fois le prix
const SEUIL = 3 // notre règle : au moins trois fois le prix

// Jauge en demi-cercle : le temps rendu rapporté au prix de la première année, avec le repère des trois fois.
function Jauge({ ratio }: { ratio: number }) {
  const reduit = useReducedMotion()
  const part = Math.max(0, Math.min(1, ratio / ECHELLE))
  const lisse = useSpring(0, { damping: 26, stiffness: 120 })
  useEffect(() => {
    if (reduit) lisse.jump(part)
    else lisse.set(part)
  }, [part, lisse, reduit])
  const R = 84
  const LONGUEUR = Math.PI * R
  const decalage = useTransform(lisse, (v) => LONGUEUR * (1 - v))
  // Position du repère « 3 fois » sur l'arc
  const angle = Math.PI * (1 - SEUIL / ECHELLE)
  const rx = 100 + Math.cos(angle) * R
  const ry = 100 - Math.sin(angle) * R
  return (
    <div className="relative mx-auto w-full max-w-[260px]">
      <svg viewBox="0 -20 200 132" className="block w-full" aria-hidden="true">
        <defs>
          <linearGradient id="jauge-degrade" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#8C66F2" />
            <stop offset="1" stopColor="#2ECC8A" />
          </linearGradient>
        </defs>
        <path d={`M ${100 - R} 100 A ${R} ${R} 0 0 1 ${100 + R} 100`} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="12" strokeLinecap="round" />
        <motion.path
          d={`M ${100 - R} 100 A ${R} ${R} 0 0 1 ${100 + R} 100`}
          fill="none"
          stroke="url(#jauge-degrade)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={LONGUEUR}
          style={{ strokeDashoffset: decalage }}
        />
        <line x1={rx} y1={ry - 11} x2={rx} y2={ry + 11} stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        <text x={rx} y={ry - 16} textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="9.5" fontWeight="600">
          notre règle : 3 fois
        </text>
      </svg>
      <p className="absolute inset-x-0 bottom-0 text-center font-titre text-[34px] font-semibold leading-none">
        <Compteur valeur={ratio} decimales={1} suffixe=" fois" />
      </p>
    </div>
  )
}

// Calculateur : combien de personnes à chaque poste, et ce que représentent les heures rendues.
// Avec `suite`, la page passe en deux colonnes : le contenu à gauche, l'encart de résultat qui reste à l'écran à droite.
export function Calculateur({ suite }: { suite?: React.ReactNode }) {
  const [effectifs, setEffectifs] = useState<Record<string, number>>(() =>
    Object.fromEntries(POSTES.map((p) => [p.slug, p.effectifType])),
  )

  const changer = (slug: string, delta: number) =>
    setEffectifs((e) => ({ ...e, [slug]: Math.max(0, Math.min(50, (e[slug] ?? 0) + delta)) }))

  const personnes = POSTES.reduce((t, p) => t + (effectifs[p.slug] ?? 0), 0)
  const heuresAn = POSTES.reduce((t, p) => t + p.parSemaine * SEMAINES_PAR_AN * (effectifs[p.slug] ?? 0), 0)
  const valeur = POSTES.reduce((t, p) => t + p.parSemaine * SEMAINES_PAR_AN * p.coutHoraire * (effectifs[p.slug] ?? 0), 0)
  const etp = heuresAn / (35 * SEMAINES_PAR_AN)
  const prixAn1 = Math.max(personnes, MINIMUM_UTILISATEURS) * PACK.annuel * 12 + PACK.miseEnPlace
  const ratio = personnes > 0 ? valeur / prixAn1 : 0
  const maxValeur = Math.max(1, ...POSTES.map((p) => p.parSemaine * SEMAINES_PAR_AN * p.coutHoraire * (effectifs[p.slug] ?? 0)))

  const saisie = (
    <div className={suite ? "rounded-2xl border border-trait bg-surface p-7 md:p-8" : "p-7 md:p-8"}>
      <h3 className="text-[20px] font-semibold">Combien de personnes à chaque poste ?</h3>
      <ul className="mt-6 divide-y divide-trait">
        {POSTES.map((p) => {
          const v = p.parSemaine * SEMAINES_PAR_AN * p.coutHoraire * (effectifs[p.slug] ?? 0)
          return (
            <li key={p.slug} className="py-3">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[16px]">
                  {p.nom}
                  <span className="block text-[13px] text-doux">coût horaire retenu : {p.coutHoraire} €</span>
                </span>
                <span className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => changer(p.slug, -1)}
                    className="inline-flex size-9 items-center justify-center rounded-lg border border-trait transition-transform hover:bg-surface-2 active:scale-90"
                    aria-label={`Une personne de moins au poste ${p.nom}`}
                  >
                    <Minus className="size-4" aria-hidden="true" />
                  </button>
                  <output className="chiffres w-8 text-center font-titre text-[20px] font-semibold" aria-live="polite">
                    {effectifs[p.slug]}
                  </output>
                  <button
                    type="button"
                    onClick={() => changer(p.slug, 1)}
                    className="inline-flex size-9 items-center justify-center rounded-lg border border-trait transition-transform hover:bg-surface-2 active:scale-90"
                    aria-label={`Une personne de plus au poste ${p.nom}`}
                  >
                    <Plus className="size-4" aria-hidden="true" />
                  </button>
                </span>
              </div>
              {/* Part de ce poste dans le résultat : la barre suit les boutons */}
              <span className="mt-2.5 block h-1 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
                <span className="block h-full rounded-full bg-accent transition-[width] duration-500 ease-out" style={{ width: `${(v / maxValeur) * 100}%` }} />
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )

  const resultat = (
    <div
      className={`encart-lumiere flex flex-col justify-between bg-nuit p-7 text-white md:p-8 ${suite ? "rounded-2xl shadow-[0_30px_60px_-30px_rgba(22,17,58,0.6)]" : ""}`}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
      }}
    >
      <div>
        <p className="text-[15px] font-semibold text-vert">Votre résultat</p>
        <p className="mt-4 font-titre text-[clamp(44px,5vw,60px)] font-semibold leading-none">
          <Compteur valeur={Math.round(heuresAn)} suffixe=" h" />
        </p>
        <p className="mt-2 text-[16px] text-white/75">rendues à votre équipe chaque année</p>
        <p className={`${suite ? "mt-5" : "mt-7"} font-titre text-[32px] font-semibold leading-none`}>
          <Compteur valeur={Math.round(valeur)} suffixe=" €" />
        </p>
        <p className="mt-2 text-[16px] text-white/75">de temps de travail, au coût horaire chargé de chaque poste</p>
        <p className={`${suite ? "mt-4" : "mt-6"} text-[15px] text-white/75`}>
          Soit l&apos;équivalent de <Compteur valeur={etp} decimales={1} className="font-semibold text-white" /> poste{etp >= 2 ? "s" : ""} à temps
          plein, sans embauche.
        </p>

        <div className={`border-t border-white/12 ${suite ? "mt-6 pt-5" : "mt-8 pt-7"}`}>
          <Jauge ratio={ratio} />
          <p className="mt-4 text-center text-[14.5px] leading-relaxed text-white/75">
            le prix de votre première année avec {PACK.nom}, mise en place comprise{PACK.aPartirDe ? ` (à partir de ${new Intl.NumberFormat("fr-FR").format(PACK.miseEnPlace)} €)` : ""}.
            {personnes > 0 && ratio < SEUIL && " Un pack plus léger sera plus adapté, nous le vérifions ensemble au diagnostic."}
          </p>
        </div>

        <div className={`${suite ? "mt-5" : "mt-7"} flex flex-col gap-3`}>
          <Link href="/diagnostic" className="bouton-verre bouton-verre-plein w-full">
            Refaire ce calcul avec mes chiffres
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          {!suite && (
            <Link href="/rentabilite" className="inline-flex items-center justify-center gap-1.5 text-[14px] font-semibold text-vert hover:underline">
              Voir le détail du calcul <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
      <p className={`${suite ? "mt-5" : "mt-7"} text-[12.5px] leading-relaxed text-white/50`}>
        Scénario moyen, {SEMAINES_PAR_AN} semaines par an. Heures et coûts horaires issus de notre modèle de calcul, ajustés à vos
        chiffres au diagnostic. Prix : {PACK.annuel} € HT par utilisateur et par mois à l&apos;année, plus la mise en place. Ce calcul ne
        compte pas les devis signés en plus ni la trésorerie encaissée plus tôt.
      </p>
    </div>
  )

  if (suite) {
    return (
      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start">
        <div className="min-w-0">{saisie}</div>
        {/* Sur téléphone, le résultat suit la saisie ; sur grand écran, il reste à l'écran pendant la lecture */}
        <aside aria-label="Votre résultat" className="lg:sticky lg:top-[88px] lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {resultat}
        </aside>
        <div className="min-w-0">{suite}</div>
      </div>
    )
  }

  return (
    <div className="grid overflow-hidden rounded-2xl border border-trait bg-surface lg:grid-cols-[1.1fr_0.9fr]">
      {saisie}
      {resultat}
    </div>
  )
}
