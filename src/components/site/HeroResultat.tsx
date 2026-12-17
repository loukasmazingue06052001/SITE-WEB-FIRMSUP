"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { POSTES } from "@/content/postes"
import { TexteQuiTourne } from "./TexteQuiTourne"
import { ApercuValider } from "./ApercuValider"
import { Compteur } from "./Compteur"

// Haut de l'accueil : le résultat à gauche (les heures rendues, poste par poste), le logiciel à droite.
const A_QUI: Record<string, string> = {
  adv: "à votre ADV",
  commercial: "à chaque commercial",
  chiffreur: "à votre chiffreur",
  comptabilite: "à votre comptabilité",
  direction: "à la direction",
}
const HEURES = POSTES.map((p) => `${String(p.parSemaine).replace(".", ",")} h`)
const POUR = POSTES.map((p) => A_QUI[p.slug] ?? p.nom)
const TOTAL = Math.round(POSTES.reduce((s, p) => s + p.parSemaine, 0) * 10) / 10

export function HeroResultat() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % POSTES.length), 3200)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="mx-auto max-w-[1200px] px-5 pt-12 md:px-8 md:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-14">
        <div>
          <h1
            className="entree text-[clamp(30px,4.2vw,52px)] font-semibold leading-[1.08]"
            aria-label="Des heures rendues chaque semaine à chaque poste, sans embaucher"
          >
            <TexteQuiTourne textes={HEURES} indice={i} className="mb-1 flex text-[1.75em] leading-none text-accent" />
            <span className="block whitespace-nowrap" aria-hidden="true">rendues chaque semaine</span>
            <TexteQuiTourne textes={POUR} indice={i} className="flex" />
          </h1>
          <p className="entree entree-1 mt-7 max-w-[540px] text-[19px] leading-relaxed text-doux">
            Firms&apos;up réunit onze assistants spécialisés et un logiciel pour les PME qui vendent sur devis. Ils relancent vos devis,
            saisissent vos documents et suivent vos factures. Votre équipe valide, d&apos;un geste.
          </p>
          <div className="entree entree-2 mt-9 flex flex-col gap-3 sm:flex-row">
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

        <figure className="entree entree-2">
          <ApercuValider />
          <figcaption className="mt-3 text-center text-[13px] text-doux">L&apos;écran Valider du logiciel, données de démonstration</figcaption>
        </figure>
      </div>

      <dl data-ligne="chiffres" className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-trait bg-trait sm:grid-cols-3 md:mt-20">
        {[
          { v: TOTAL, d: 1, s: " h", t: "rendues chaque semaine à une équipe de cinq postes" },
          { v: 90, d: 0, s: " jours", t: "pour mesurer le résultat sur vos chiffres" },
          { v: 0, d: 0, s: " envoi", t: "sans l'accord d'une personne de votre équipe" },
        ].map((c) => (
          <div key={c.t} className="bg-surface px-6 py-6 backdrop-blur">
            <dd className="font-titre text-[clamp(30px,3.4vw,42px)] font-semibold leading-none">
              <Compteur valeur={c.v} decimales={c.d} suffixe={c.s} />
            </dd>
            <dt className="mt-2 text-[15px] leading-snug text-doux">{c.t}</dt>
          </div>
        ))}
      </dl>
    </div>
  )
}
