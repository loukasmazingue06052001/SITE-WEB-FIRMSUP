"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { ASSISTANTS } from "@/content/assistants"
import { POSTES, SEMAINES_PAR_AN, formatHeures } from "@/content/postes"

// Les heures rendues par poste, et ce que les assistants reprennent à chacun (onglets, comme « Vos Workers en action »).
export function HeuresParPoste() {
  const [actif, setActif] = useState(POSTES[0]!.slug)
  const poste = POSTES.find((p) => p.slug === actif)!
  const max = Math.max(...POSTES.map((p) => p.parSemaine))

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div role="tablist" aria-label="Postes" className="flex flex-col gap-2">
        {POSTES.map((p) => {
          const choisi = p.slug === actif
          return (
            <button
              key={p.slug}
              role="tab"
              type="button"
              id={`onglet-${p.slug}`}
              aria-selected={choisi}
              aria-controls="panneau-poste"
              onClick={() => setActif(p.slug)}
              className={`rounded-xl border px-5 py-4 text-left transition-colors ${
                choisi ? "border-accent bg-surface" : "border-trait bg-transparent hover:bg-surface"
              }`}
            >
              <span className="flex items-baseline justify-between gap-4">
                <span className="text-[16px] font-semibold">{p.nom}</span>
                <span className="chiffres font-titre text-[22px] font-semibold text-accent">
                  {formatHeures(p.parSemaine)} h<span className="text-[14px] font-medium text-doux"> / semaine</span>
                </span>
              </span>
              <span className="mt-3 block h-1.5 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
                <span
                  className="block h-full rounded-full bg-accent transition-[width] duration-500"
                  style={{ width: `${(p.parSemaine / max) * 100}%`, opacity: choisi ? 1 : 0.45 }}
                />
              </span>
            </button>
          )
        })}
        <p className="mt-2 text-[13px] leading-relaxed text-doux">
          Heures rendues par personne, scénario moyen d&apos;une PME de 20 à 50 salariés. Ce sont des estimations, pas des
          statistiques : nous les mesurons sur vos chiffres pendant les 90 premiers jours. Le temps de validation par votre équipe est déjà déduit.
        </p>
      </div>

      <div id="panneau-poste" role="tabpanel" aria-labelledby={`onglet-${poste.slug}`} className="rounded-2xl border border-trait bg-surface p-7 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="surtitre">{poste.nom}</p>
            <p className="chiffres mt-2 font-titre text-[clamp(40px,5vw,56px)] font-semibold leading-none">
              {Math.round(poste.parSemaine * SEMAINES_PAR_AN)} h
            </p>
            <p className="mt-2 text-[15px] text-doux">rendues par personne et par an, entre {poste.fourchette} par semaine selon l&apos;activité</p>
          </div>
          <div className="flex -space-x-2">
            {poste.assistants.map((slug) => {
              const a = ASSISTANTS.find((x) => x.slug === slug)!
              return <Image key={slug} src={`/assistants/${slug}.webp`} alt={a.prenom} width={40} height={40} className="rounded-full ring-2 ring-surface" />
            })}
          </div>
        </div>

        <p className="mt-7 text-[14px] font-semibold">Ce que les assistants préparent, votre équipe valide :</p>
        <ul key={poste.slug} className="mt-3 space-y-2.5">
          {poste.taches.map((t, i) => (
            <li key={t} className="flex gap-3 text-[16px] leading-snug">
              <span
                className="coche mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-succes/15"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <Check className="size-3.5 text-succes" aria-hidden="true" />
              </span>
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-6 border-t border-trait pt-5 text-[14px] text-doux">
          Avec{" "}
          {poste.assistants
            .map((s) => ASSISTANTS.find((a) => a.slug === s)!.prenom)
            .join(", ")
            .replace(/, ([^,]*)$/, " et $1")}
          .{" "}
          <Link href={`/assistants/${poste.assistants[0]}`} className="inline-flex items-center gap-1 font-semibold text-accent-encre hover:underline">
            Voir leurs fiches de poste <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </p>
      </div>
    </div>
  )
}
