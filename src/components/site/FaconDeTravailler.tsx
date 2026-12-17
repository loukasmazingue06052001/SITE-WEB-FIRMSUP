"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Ear, Scissors, SlidersHorizontal, Gauge } from "lucide-react"
import { Section, TitreSection } from "./Section"
import { Compteur } from "./Compteur"

// « Votre façon de travailler » en schéma animé : quatre étapes dans une grille, puis le parcours en une ligne.
// Adapté de « Why Us Bento » (Vengeance UI, licence MIT) : titres qui roulent au survol, cartes empilées, parcours animé.

function TitreRoule({ texte }: { texte: string }) {
  const lettres = Array.from(texte)
  const ligne = (couleur: string, de: string, vers: string, cache = false) => (
    <span className={`flex flex-wrap ${cache ? "pointer-events-none absolute inset-0" : ""} ${couleur}`} aria-hidden={cache || undefined}>
      {lettres.map((l, i) => (
        <motion.span
          key={i}
          className="inline-block"
          variants={{ repos: { y: de }, survol: { y: vers } }}
          transition={{ duration: 0.3, delay: i * 0.012, ease: [0.33, 1, 0.68, 1] }}
        >
          {l === " " ? "\u00A0" : l}
        </motion.span>
      ))}
    </span>
  )
  return (
    <h3 className="relative overflow-hidden text-[21px] font-semibold leading-snug md:text-[23px]">
      {ligne("", "0%", "-110%")}
      {ligne("text-accent", "110%", "0%", true)}
    </h3>
  )
}

const carte =
  "relative overflow-hidden rounded-[22px] border border-trait bg-fond p-6 md:p-7 transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-[var(--ombre)]"

const PARCOURS = [
  { nom: "Écouter", Icone: Ear },
  { nom: "Simplifier", Icone: Scissors },
  { nom: "Régler", Icone: SlidersHorizontal },
  { nom: "Mesurer", Icone: Gauge },
]

export function FaconDeTravailler() {
  return (
    <Section className="border-t border-trait bg-surface">
      <TitreSection
        surtitre="Sur mesure"
        titre="Votre façon de travailler, pas la nôtre."
        intro="Chaque PME a ses habitudes, ses outils et ses exceptions. Nous échangeons longuement sur vos process avant de régler la moindre automatisation."
      />

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {/* 01 : écouter (large) */}
        <motion.article initial="repos" whileHover="survol" className={`${carte} md:col-span-2`}>
          <div className="relative z-10 max-w-[420px]">
            <p className="chiffres font-titre text-[14px] font-semibold text-accent">01</p>
            <TitreRoule texte="Nous écoutons vos process" />
            <p className="mt-3 text-[15.5px] leading-relaxed text-doux">
              Nous passons du temps avec chaque poste : comment un devis part, qui relance, où se perdent les informations. Nous cartographions
              votre façon de travailler, telle qu&apos;elle est.
            </p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2 md:absolute md:right-6 md:top-1/2 md:mt-0 md:w-[210px] md:-translate-y-1/2 md:flex-col md:items-end" aria-hidden="true">
            {["Qui relance les devis ?", "Où se perd l'information ?", "Quel outil fait foi ?", "Qui valide quoi ?"].map((q, i) => (
              <motion.li
                key={q}
                className="rounded-full border border-trait bg-surface px-3.5 py-1.5 text-[13px] font-medium"
                variants={{ repos: { x: 0 }, survol: { x: i % 2 ? -14 : -4 } }}
                transition={{ type: "spring", damping: 16, stiffness: 220, delay: i * 0.03 }}
              >
                {q}
              </motion.li>
            ))}
          </ul>
        </motion.article>

        {/* 03 : régler (haute, sombre) */}
        <motion.article
          initial="repos"
          whileHover="survol"
          className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[22px] bg-nuit p-6 text-white md:row-span-2 md:p-7"
        >
          <div className="relative mx-auto mt-4 h-[150px] w-[210px]" aria-hidden="true">
            {[
              { t: "Validation au-dessus de 5 000 €", r: -12, x: -14, y: 14, c: "bg-[#2A2466]" },
              { t: "Ton : vouvoiement, direct", r: -6, x: -7, y: 7, c: "bg-[#3A3190]" },
              { t: "Relance à J+3, J+7, J+14", r: 0, x: 0, y: 0, c: "bg-violet" },
            ].map((f, i) => (
              <motion.div
                key={f.t}
                className={`absolute inset-0 flex items-end rounded-2xl border border-white/10 p-4 text-[14px] font-semibold leading-snug shadow-xl ${f.c}`}
                variants={{
                  repos: { rotate: f.r, x: f.x, y: f.y },
                  survol: { rotate: f.r * 1.9, x: f.x * 2.6, y: f.y * 1.6 - (i === 2 ? 8 : 0) },
                }}
                transition={{ type: "spring", damping: 18, stiffness: 200 }}
              >
                {f.t}
              </motion.div>
            ))}
          </div>
          <div>
            <p className="chiffres font-titre text-[14px] font-semibold text-vert">03</p>
            <h3 className="text-[21px] font-semibold leading-snug md:text-[23px]">Nous réglons les assistants sur vos règles</h3>
            <p className="mt-3 text-[15.5px] leading-relaxed text-white/70">
              Vos délais de relance, votre ton, vos seuils de validation, vos outils. Les assistants s&apos;adaptent à votre entreprise, pas
              l&apos;inverse.
            </p>
          </div>
        </motion.article>

        {/* 02 : simplifier */}
        <motion.article initial="repos" whileHover="survol" className={carte}>
          <p className="chiffres font-titre text-[14px] font-semibold text-accent">02</p>
          <TitreRoule texte="Nous simplifions d'abord" />
          <p className="mt-3 text-[15.5px] leading-relaxed text-doux">
            Avant d&apos;automatiser, nous retirons les étapes inutiles et les doubles saisies. On n&apos;automatise jamais un mauvais process.
          </p>
          <ul className="mt-5 space-y-1.5 text-[13.5px]" aria-hidden="true">
            {["Ressaisie du bon de commande", "Tableau de suivi en double"].map((t) => (
              <li key={t} className="relative w-fit text-doux">
                {t}
                <motion.span
                  className="absolute left-0 top-1/2 h-[2px] w-full origin-left bg-accent"
                  variants={{ repos: { scaleX: 0.25 }, survol: { scaleX: 1 } }}
                  transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                />
              </li>
            ))}
          </ul>
        </motion.article>

        {/* 04 : mesurer */}
        <motion.article initial="repos" whileHover="survol" className={carte}>
          <p className="chiffres font-titre text-[14px] font-semibold text-accent">04</p>
          <TitreRoule texte="Nous mesurons, puis ajustons" />
          <p className="mt-3 text-[15.5px] leading-relaxed text-doux">
            Les <Compteur valeur={90} /> premiers jours sont mesurés face à un groupe témoin, puis une revue de valeur chaque trimestre ajuste
            les règles.
          </p>
          <div className="mt-5 space-y-2 text-[12.5px] text-doux" aria-hidden="true">
            {[
              { n: "Groupe témoin", l: 0.42, c: "bg-encre/25" },
              { n: "Avec Firms'up", l: 0.86, c: "bg-accent" },
            ].map((b) => (
              <div key={b.n} className="flex items-center gap-3">
                <span className="w-[96px] shrink-0">{b.n}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2">
                  <motion.span
                    className={`block h-full origin-left rounded-full ${b.c}`}
                    variants={{ repos: { scaleX: b.l * 0.7 }, survol: { scaleX: b.l } }}
                    transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
                  />
                </span>
              </div>
            ))}
            <p className="pt-1 text-[11.5px]">Schéma de principe, mesuré sur vos chiffres</p>
          </div>
        </motion.article>

        {/* Le parcours en une ligne */}
        <div className={`${carte} md:col-span-3`}>
          <ol className="parcours relative grid grid-cols-4 gap-2">
            <span className="parcours-rail" aria-hidden="true">
              <span className="parcours-impulsion" />
            </span>
            {PARCOURS.map((p, i) => (
              <li key={p.nom} className="relative z-10 flex flex-col items-center text-center">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-trait bg-surface text-accent shadow-[var(--ombre)]">
                  <p.Icone className="size-5" aria-hidden="true" />
                </span>
                <span className="mt-3 text-[11px] font-semibold tracking-[0.08em] text-doux">0{i + 1}</span>
                <span className="text-[15px] font-semibold">{p.nom}</span>
              </li>
            ))}
          </ol>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-trait pt-6">
            <Link href="/methode" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent-encre hover:underline">
              Notre méthode en détail <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="#calculateur" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent-encre hover:underline">
              Calculer mon gain <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </Section>
  )
}
