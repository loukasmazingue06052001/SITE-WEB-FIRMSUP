"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { POSTES, formatHeures } from "@/content/postes"
import { TexteQuiTourne } from "./TexteQuiTourne"
import { Compteur } from "./Compteur"

// Haut de l'accueil : un très grand titre centré qui dit le résultat (les heures rendues, poste par poste).
// Le fil et son nœud passent derrière (voir LigneTracee).
const A_QUI: Record<string, string> = {
  adv: "à votre ADV",
  commercial: "à chaque commercial",
  chiffreur: "à votre chiffreur",
  comptabilite: "à votre comptabilité",
  direction: "à la direction",
}
const HEURES = POSTES.map((p) => formatHeures(p.parSemaine))
const POUR = POSTES.map((p) => A_QUI[p.slug] ?? p.nom)
const TOTAL = Math.round(POSTES.reduce((s, p) => s + p.parSemaine, 0) * 10) / 10

export function HeroResultat() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % POSTES.length), 3200)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="mx-auto max-w-[1200px] px-5 pt-14 md:px-8 md:pt-24">
      <div className="text-center">
        <h1
          data-ligne="titre"
          className="entree mx-auto text-[clamp(34px,7.4vw,104px)] font-medium leading-[1.02] tracking-[-0.045em]"
          aria-label="Des heures rendues chaque semaine à chaque poste, sans embaucher"
        >
          <TexteQuiTourne textes={HEURES} indice={i} className="flex justify-center font-semibold text-accent" />
          <span className="block whitespace-nowrap" aria-hidden="true">rendues chaque semaine</span>
          <TexteQuiTourne textes={POUR} indice={i} className="flex justify-center" />
        </h1>
        <p className="entree entree-1 mx-auto mt-8 max-w-[600px] text-[18px] leading-relaxed text-encre/80 md:text-[19px]">
          Firms&apos;up réunit onze assistants spécialisés et un logiciel pour les PME qui vendent sur devis. Votre équipe valide, d&apos;un geste.
        </p>
        <div className="entree entree-2 mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="#calculateur" className="bouton-verre bouton-verre-plein group">
            Calculer mon gain
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <Link href="/diagnostic" className="bouton-verre">
            Réserver mon diagnostic
          </Link>
        </div>
        <p className="entree entree-3 mt-5 text-[13.5px] text-doux">
          Heures par personne et par semaine, calcul issu de notre modèle.{" "}
          <Link href="/rentabilite" className="underline underline-offset-4 hover:text-encre">
            Voir la base de calcul
          </Link>
        </p>
      </div>

      <dl data-ligne="chiffres" className="mt-24 grid gap-px overflow-hidden rounded-2xl border border-trait bg-trait sm:grid-cols-3 md:mt-36">
        {[
          { v: TOTAL, d: 0, s: "", h: true, t: "rendues chaque semaine à une équipe de cinq postes" },
          { v: 90, d: 0, s: " jours", h: false, t: "pour mesurer le résultat sur vos chiffres" },
          { v: 0, d: 0, s: " envoi", h: false, t: "sans l'accord d'une personne de votre équipe" },
        ].map((c) => (
          <div key={c.t} className="bg-surface px-6 py-6">
            <dd className="font-titre text-[clamp(30px,3.4vw,42px)] font-semibold leading-none">
              <Compteur valeur={c.v} decimales={c.d} suffixe={c.s} heures={c.h} />
            </dd>
            <dt className="mt-2 text-[15px] leading-snug text-doux">{c.t}</dt>
          </div>
        ))}
      </dl>
    </div>
  )
}
