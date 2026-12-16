"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Check, Minus, Plus } from "lucide-react"
import { MINIMUM_UTILISATEURS, PACKS } from "@/content/packs"
import { ASSISTANTS } from "@/content/assistants"

const euros = (n: number) => `${Math.round(n).toLocaleString("fr-FR")} €`

// Grille par pack : prix par utilisateur et par mois, avec une économie en paiement annuel.
export function PacksTarifs() {
  const [annuel, setAnnuel] = useState(true)
  const [utilisateurs, setUtilisateurs] = useState(5)
  const changer = (d: number) => setUtilisateurs((u) => Math.min(50, Math.max(MINIMUM_UTILISATEURS, u + d)))

  return (
    <div>
      {/* Réglages : facturation et nombre d'utilisateurs */}
      <div className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-10">
        <div className="inline-flex rounded-full border border-trait bg-surface p-1" role="group" aria-label="Facturation">
          {[
            { v: true, label: "Annuel", note: "2 mois offerts" },
            { v: false, label: "Sans engagement", note: "" },
          ].map((o) => (
            <button
              key={o.label}
              type="button"
              onClick={() => setAnnuel(o.v)}
              aria-pressed={annuel === o.v}
              className={`inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full px-3.5 text-[14px] font-semibold transition-colors sm:px-5 ${
                annuel === o.v ? "bg-violet text-white" : "text-doux hover:text-encre"
              }`}
            >
              {o.label}
              {o.note && (
                <span className={`rounded-full px-2 py-0.5 text-[11.5px] ${annuel === o.v ? "bg-white/20" : "bg-surface-2 text-succes"}`}>
                  {o.note}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[14px] font-medium text-doux" id="nb-utilisateurs">
            Utilisateurs
          </span>
          <div className="inline-flex items-center rounded-full border border-trait bg-surface" aria-labelledby="nb-utilisateurs">
            <button
              type="button"
              onClick={() => changer(-1)}
              disabled={utilisateurs <= MINIMUM_UTILISATEURS}
              className="inline-flex size-10 items-center justify-center rounded-full text-doux hover:text-encre disabled:opacity-40"
              aria-label="Un utilisateur de moins"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <output className="chiffres w-10 text-center font-titre text-[18px] font-semibold" aria-live="polite">
              {utilisateurs}
            </output>
            <button
              type="button"
              onClick={() => changer(1)}
              disabled={utilisateurs >= 50}
              className="inline-flex size-10 items-center justify-center rounded-full text-doux hover:text-encre disabled:opacity-40"
              aria-label="Un utilisateur de plus"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Les trois packs, le plus complet en premier */}
      <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_1fr_1fr] lg:items-stretch">
        {PACKS.map((p) => {
          const prix = annuel ? p.annuel : p.mensuel
          const parMois = prix * utilisateurs
          const economie = (p.mensuel - p.annuel) * utilisateurs * 12
          return (
            <article
              key={p.slug}
              className={`relative flex flex-col rounded-2xl border p-7 md:p-8 ${
                p.recommande ? "border-violet bg-surface shadow-[0_24px_60px_-30px_rgba(108,60,225,0.45)]" : "border-trait bg-surface"
              }`}
            >
              {p.recommande && (
                <p className="absolute -top-3 left-7 rounded-full bg-violet px-3 py-1 text-[12px] font-semibold text-white">Recommandé</p>
              )}
              <h3 className="text-[24px] font-semibold">{p.nom}</h3>
              <p className="mt-1 text-[15px] text-doux">{p.pourQui}</p>

              <div className="mt-5 flex -space-x-2">
                {p.assistants.map((slug) => {
                  const a = ASSISTANTS.find((x) => x.slug === slug)
                  return (
                    <Image
                      key={slug}
                      src={`/assistants/${slug}.webp`}
                      alt={a?.prenom ?? ""}
                      title={a ? `${a.prenom}, ${a.poste}` : undefined}
                      width={32}
                      height={32}
                      className="rounded-full ring-2 ring-surface"
                    />
                  )
                })}
              </div>

              <div className="mt-6 border-t border-trait pt-6">
                <p className="chiffres">
                  <span className="whitespace-nowrap font-titre text-[44px] font-semibold leading-none">{prix} €</span>
                  <span className="mt-1 block text-[14px] text-doux">HT par utilisateur et par mois</span>
                </p>
                <p className="mt-2 text-[14px] text-doux">
                  {annuel ? (
                    <>
                      Facturé à l&apos;année. Sans engagement : {p.mensuel} €.
                    </>
                  ) : (
                    <>Résiliable chaque mois. À l&apos;année : {p.annuel} €.</>
                  )}
                </p>
                <dl className="chiffres mt-5 space-y-2 rounded-xl bg-surface-2 p-4 text-[14.5px]">
                  <div className="flex justify-between gap-3">
                    <dt className="text-doux">Pour {utilisateurs} utilisateurs</dt>
                    <dd className="font-semibold">{euros(parMois)} / mois</dd>
                  </div>
                  {annuel && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-doux">Économie sur l&apos;année</dt>
                      <dd className="font-semibold text-succes">{euros(economie)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-3">
                    <dt className="text-doux">Mise en place, une fois</dt>
                    <dd className="font-semibold">{euros(p.miseEnPlace)}</dd>
                  </div>
                </dl>
              </div>

              <ul className="mt-6 space-y-2.5 text-[15px] leading-snug">
                {p.essentiel.map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-succes" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[13.5px] leading-relaxed text-doux">Temps rendu : {p.heures.charAt(0).toLowerCase() + p.heures.slice(1)}.</p>

              <div className="mt-auto pt-7">
                <Link
                  href={`/diagnostic?pack=${p.slug}`}
                  className={`inline-flex h-12 w-full items-center justify-center rounded-[10px] text-[15px] font-semibold transition-colors ${
                    p.recommande ? "bg-violet text-white hover:bg-violet-deep" : "border border-trait text-encre hover:border-encre/40"
                  }`}
                >
                  Réserver mon diagnostic
                </Link>
              </div>
            </article>
          )
        })}
      </div>

      <ul className="mx-auto mt-8 max-w-[860px] space-y-1.5 text-center text-[13.5px] leading-relaxed text-doux">
        <li>
          Prix hors taxes. Minimum {MINIMUM_UTILISATEURS} utilisateurs. Un utilisateur est un membre de votre équipe qui valide dans le cockpit.
        </li>
        <li>Le diagnostic (2 000 € HT) est déduit de la mise en place si vous signez sous 15 jours.</li>
      </ul>
    </div>
  )
}
