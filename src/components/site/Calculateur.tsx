"use client"

import { useState } from "react"
import { Minus, Plus } from "lucide-react"
import { POSTES, SEMAINES_PAR_AN, formatEuros } from "@/content/postes"

// Calculateur : combien de personnes à chaque poste, et ce que représentent les heures rendues.
export function Calculateur() {
  const [effectifs, setEffectifs] = useState<Record<string, number>>(() =>
    Object.fromEntries(POSTES.map((p) => [p.slug, p.effectifType])),
  )

  const changer = (slug: string, delta: number) =>
    setEffectifs((e) => ({ ...e, [slug]: Math.max(0, Math.min(50, (e[slug] ?? 0) + delta)) }))

  const heuresAn = POSTES.reduce((t, p) => t + p.parSemaine * SEMAINES_PAR_AN * (effectifs[p.slug] ?? 0), 0)
  const valeur = POSTES.reduce((t, p) => t + p.parSemaine * SEMAINES_PAR_AN * p.coutHoraire * (effectifs[p.slug] ?? 0), 0)
  const etp = heuresAn / (35 * SEMAINES_PAR_AN)

  return (
    <div className="grid overflow-hidden rounded-2xl border border-trait bg-surface lg:grid-cols-[1.1fr_0.9fr]">
      <div className="p-7 md:p-8">
        <h3 className="text-[20px] font-semibold">Combien de personnes à chaque poste ?</h3>
        <ul className="mt-6 divide-y divide-trait">
          {POSTES.map((p) => (
            <li key={p.slug} className="flex items-center justify-between gap-4 py-3">
              <span className="text-[16px]">
                {p.nom}
                <span className="block text-[13px] text-doux">coût horaire retenu : {p.coutHoraire} €</span>
              </span>
              <span className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => changer(p.slug, -1)}
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-trait hover:bg-surface-2"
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
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-trait hover:bg-surface-2"
                  aria-label={`Une personne de plus au poste ${p.nom}`}
                >
                  <Plus className="size-4" aria-hidden="true" />
                </button>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col justify-between bg-nuit p-7 text-white md:p-8">
        <div>
          <p className="text-[15px] font-semibold text-vert">Votre estimation</p>
          <p className="chiffres mt-4 font-titre text-[clamp(44px,5vw,60px)] font-semibold leading-none">
            {Math.round(heuresAn).toLocaleString("fr-FR")} h
          </p>
          <p className="mt-2 text-[16px] text-white/75">rendues à votre équipe chaque année</p>
          <p className="chiffres mt-7 font-titre text-[32px] font-semibold leading-none">{formatEuros(valeur)}</p>
          <p className="mt-2 text-[16px] text-white/75">de temps de travail, au coût horaire chargé de chaque poste</p>
          <p className="mt-7 text-[15px] text-white/75">
            Soit l&apos;équivalent de <span className="chiffres font-semibold text-white">{etp.toLocaleString("fr-FR", { maximumFractionDigits: 1 })}</span>{" "}
            poste{etp >= 2 ? "s" : ""} à temps plein, sans embauche.
          </p>
        </div>
        <p className="mt-8 text-[12.5px] leading-relaxed text-white/50">
          Scénario moyen, {SEMAINES_PAR_AN} semaines par an. Heures et coûts horaires sont des hypothèses de notre modèle, que nous
          remplaçons par vos chiffres au diagnostic. Ce calcul ne compte pas les devis signés en plus ni la trésorerie encaissée plus tôt.
        </p>
      </div>
    </div>
  )
}
