"use client"

import Link from "next/link"
import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Check, Users } from "lucide-react"
import { MINIMUM_UTILISATEURS, PACKS, type Pack } from "@/content/packs"
import { ASSISTANTS } from "@/content/assistants"
import { AvatarsBulle } from "./AvatarsBulle"
import { Compteur } from "./Compteur"
import { Reglette } from "./Reglette"

const MAXIMUM_UTILISATEURS = 50

// Prix qui roule : l'ancien chiffre sort d'un côté, le nouveau entre de l'autre, selon que le prix monte ou baisse.
function PrixQuiRoule({ valeur, monte }: { valeur: number; monte: boolean }) {
  const reduit = useReducedMotion()
  if (reduit) return <span>{valeur}</span>
  return (
    <span className="relative inline-flex overflow-hidden" aria-hidden="true">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={valeur}
          className="inline-block"
          initial={{ y: monte ? 14 : -14, opacity: 0, filter: "blur(4px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: monte ? -14 : 14, opacity: 0, filter: "blur(4px)" }}
          transition={{ duration: 0.32, ease: [0.2, 0.7, 0.2, 1] }}
        >
          {valeur}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

// Choix de la facturation : un seul curseur qui glisse d'une option à l'autre.
function ChoixFacturation({ annuel, setAnnuel }: { annuel: boolean; setAnnuel: (v: boolean) => void }) {
  const options = [
    { v: true, label: "Annuel", note: "2 mois offerts" },
    { v: false, label: "Sans engagement", note: "" },
  ]
  return (
    <div
      role="radiogroup"
      aria-label="Facturation"
      className="inline-flex rounded-full border border-trait bg-surface p-1"
      onKeyDown={(e) => {
        if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
          e.preventDefault()
          setAnnuel(!annuel)
        }
      }}
    >
      {options.map((o) => {
        const choisi = annuel === o.v
        return (
          <button
            key={o.label}
            type="button"
            role="radio"
            aria-checked={choisi}
            tabIndex={choisi ? 0 : -1}
            onClick={() => setAnnuel(o.v)}
            className={`relative inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full px-3.5 text-[14px] font-semibold transition-colors duration-200 sm:px-5 ${
              choisi ? "text-white" : "text-doux hover:text-encre"
            }`}
          >
            {choisi && (
              <motion.span
                layoutId="facturation-curseur"
                className="absolute inset-0 rounded-full bg-violet shadow-[0_6px_18px_-6px_rgba(108,60,225,0.7)]"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative">{o.label}</span>
            {o.note && (
              <span className={`relative rounded-full px-2 py-0.5 text-[11.5px] ${choisi ? "bg-white/20" : "bg-surface-2 text-succes"}`}>{o.note}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}

function CartePack({ p, annuel, utilisateurs, rang }: { p: Pack; annuel: boolean; utilisateurs: number; rang: number }) {
  const prix = annuel ? p.annuel : p.mensuel
  const economie = (p.mensuel - p.annuel) * utilisateurs * 12
  const sombre = !!p.recommande
  const doux = sombre ? "text-white/65" : "text-doux"
  const personnes = p.assistants.map((slug) => {
    const a = ASSISTANTS.find((x) => x.slug === slug)
    return { slug, nom: a?.prenom ?? slug, role: a?.poste ?? "" }
  })
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, delay: rang * 0.06, ease: [0.2, 0.7, 0.2, 1] }}
      className={`relative flex flex-col rounded-[28px] border p-1.5 ${p.recommande ? "md:col-span-2 xl:col-span-1" : ""} ${
        sombre
          ? "border-violet/60 bg-nuit text-white shadow-[0_30px_70px_-30px_rgba(108,60,225,0.6)] dark:bg-[#1B1548]"
          : "border-trait bg-surface"
      }`}
    >
      {/* Panneau d'en-tête, posé dans la coque */}
      <div className={`rounded-[22px] p-5 md:p-6 ${sombre ? "bg-white/[0.07]" : "bg-surface-2"}`}>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[23px] font-semibold">{p.nom}</h3>
          {p.recommande && (
            <span className="shrink-0 rounded-full bg-vert px-2.5 py-1 text-[11.5px] font-semibold text-nuit">Recommandé</span>
          )}
        </div>
        <p className={`mt-1 text-[14.5px] xl:min-h-[44px] ${doux}`}>{p.pourQui}</p>
        <div className="mt-4">
          <AvatarsBulle personnes={personnes} sombre={sombre} />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-6 md:px-6 md:pb-6">
        <p className="chiffres">
          <span className="sr-only">{prix} € </span>
          <span className="flex items-baseline gap-1.5 whitespace-nowrap font-titre text-[50px] font-semibold leading-none" aria-hidden="true">
            <PrixQuiRoule valeur={prix} monte={!annuel} />
            <span className="text-[30px]">€</span>
          </span>
          <span className={`mt-2 block text-[14px] ${doux}`}>HT par utilisateur et par mois</span>
        </p>
        <p className={`mt-1.5 min-h-[40px] text-[13.5px] leading-snug ${doux}`}>
          {annuel ? <>Facturé à l&apos;année. Sans engagement : {p.mensuel} €.</> : <>Résiliable chaque mois. À l&apos;année : {p.annuel} €.</>}
        </p>

        <Link
          href={`/diagnostic?pack=${p.slug}`}
          className={`group bouton-verre mt-5 w-full justify-center whitespace-nowrap !rounded-full ${sombre ? "bouton-verre-plein" : ""}`}
        >
          Réserver mon diagnostic
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>

        <dl className={`chiffres mt-5 space-y-2 rounded-2xl p-4 text-[14.5px] ${sombre ? "bg-white/[0.07]" : "bg-surface-2"}`}>
          <div className="flex justify-between gap-3">
            <dt className={doux}>Pour {utilisateurs} utilisateurs</dt>
            <dd className="whitespace-nowrap font-semibold">
              <Compteur valeur={prix * utilisateurs} suffixe=" €" /> / mois
            </dd>
          </div>
          <div className={`flex justify-between gap-3 transition-opacity duration-300 ${annuel ? "" : "opacity-35"}`}>
            <dt className={doux}>Économie sur l&apos;année</dt>
            <dd className={`font-semibold ${sombre ? "text-vert" : "text-succes"}`}>
              <Compteur valeur={annuel ? economie : 0} suffixe=" €" />
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className={doux}>
              Mise en place, une fois
              {p.aPartirDe && <span className="mt-0.5 block text-[12.5px] leading-snug">Selon les outils et les postes à brancher</span>}
            </dt>
            <dd className="whitespace-nowrap font-semibold">
              {p.aPartirDe && <span className="font-normal">à partir de </span>}
              <Compteur valeur={p.miseEnPlace} suffixe=" €" />
            </dd>
          </div>
        </dl>

        <div className={`my-6 border-t border-dashed ${sombre ? "border-white/20" : "border-trait"}`} />
        <p className={`font-mono text-[11.5px] font-medium uppercase tracking-[0.12em] ${doux}`}>Ce pack comprend</p>
        <ul className="mt-4 space-y-2.5 text-[15px] leading-snug">
          {p.essentiel.map((t) => (
            <li key={t} className="flex gap-2.5">
              <Check className={`mt-0.5 size-4 shrink-0 ${sombre ? "text-vert" : "text-succes"}`} aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
        <p className={`mt-auto pt-6 text-[13.5px] leading-relaxed ${doux}`}>Temps rendu : {p.heures.charAt(0).toLowerCase() + p.heures.slice(1)}.</p>
      </div>
    </motion.article>
  )
}

// Grille par pack : prix par utilisateur et par mois, avec une économie en paiement annuel.
// Mise en page adaptée de « Pricing Tiers » (Vengeance UI, licence MIT) : coque et panneau d'en-tête, prix qui roule, bouton en pilule.
export function PacksTarifs() {
  const [annuel, setAnnuel] = useState(true)
  const [utilisateurs, setUtilisateurs] = useState(5)

  return (
    <div>
      {/* Réglages : facturation et nombre d'utilisateurs */}
      <div className="mx-auto flex max-w-[860px] flex-col items-center gap-6 rounded-[26px] border border-trait bg-surface p-4 md:flex-row md:gap-8 md:px-6">
        <ChoixFacturation annuel={annuel} setAnnuel={setAnnuel} />
        <div className="flex w-full flex-1 items-center gap-4">
          <Users className="size-5 shrink-0 text-doux" aria-hidden="true" />
          <div className="flex-1">
            <Reglette
              valeur={utilisateurs}
              min={MINIMUM_UTILISATEURS}
              max={MAXIMUM_UTILISATEURS}
              onChange={setUtilisateurs}
              label="Nombre d'utilisateurs"
              texte={(n) => `${n} utilisateurs`}
            />
          </div>
          <output className="chiffres w-[128px] shrink-0 text-right text-[14px] text-doux" aria-live="polite">
            <span className="font-titre text-[22px] font-semibold text-encre">{utilisateurs}</span> utilisateurs
          </output>
        </div>
      </div>

      {/* Les trois packs, le plus complet en premier */}
      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-[1.18fr_1fr_1fr] xl:items-stretch">
        {PACKS.map((p, i) => (
          <CartePack key={p.slug} p={p} annuel={annuel} utilisateurs={utilisateurs} rang={i} />
        ))}
      </div>

      <ul className="mx-auto mt-8 max-w-[860px] space-y-1.5 text-center text-[13.5px] leading-relaxed text-doux">
        <li>
          Prix hors taxes. Minimum {MINIMUM_UTILISATEURS} utilisateurs. Un utilisateur est un membre de votre équipe qui valide dans le cockpit.
        </li>
        <li>Le diagnostic (2 000 € HT) est déduit de la mise en place si vous signez sous 15 jours.</li>
      </ul>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        <Link href="/rentabilite" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent-encre hover:underline">
          Calculer mon gain <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <Link href="/#demo" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent-encre hover:underline">
          Essayer la démo <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
