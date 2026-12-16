"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Check, Paperclip } from "lucide-react"
import { ASSISTANTS } from "@/content/assistants"

// Haut de l'accueil : les assistants en cartes, et au centre un vrai livrable à valider.
// Inspiré de la mise en scène de Delos, avec notre différence : rien ne part sans l'accord d'un humain.

type Message = { slug: string; heure: string; texte: string; piece: string; detail: string; envoi: string }

const MESSAGES: Message[] = [
  {
    slug: "lea",
    heure: "8:12",
    texte: "4 devis ont passé 7 jours sans réponse, dont celui de Durand Mécanique à 18 400 €. Les relances sont prêtes, dans votre ton.",
    piece: "Relances du jour",
    detail: "4 messages · J+7",
    envoi: "Relances programmées à 9 h",
  },
  {
    slug: "victor",
    heure: "8:40",
    texte: "La facture de Bréval Industrie (8 400 €) arrive à échéance vendredi. J'ai préparé un rappel courtois pour jeudi matin.",
    piece: "Rappel avant échéance",
    detail: "1 message · J-1",
    envoi: "Rappel programmé jeudi à 9 h",
  },
  {
    slug: "jules",
    heure: "17:00",
    texte: "Votre rendez-vous de demain chez Matra Usinage : 3 devis ouverts, un retard de livraison en mai, nouvel acheteur depuis mars.",
    piece: "Note de rendez-vous",
    detail: "1 page · à lire en 3 minutes",
    envoi: "Note envoyée sur votre téléphone",
  },
  {
    slug: "max",
    heure: "9:05",
    texte: "Lemoine SAS ne commande plus depuis 94 jours, contre une commande par mois avant. Je propose un appel cette semaine, voici les points à aborder.",
    piece: "Reprise de contact",
    detail: "Historique et 3 points",
    envoi: "Appel ajouté à Ma journée",
  },
]

const DUREE_APPUI = 1100

function BoutonMaintenir({ onValide, envoi }: { onValide: () => void; envoi: string }) {
  const [progres, setProgres] = useState(0)
  const [valide, setValide] = useState(false)
  const debut = useRef<number | null>(null)
  const anim = useRef<number | null>(null)

  const arreter = useCallback(() => {
    if (anim.current) cancelAnimationFrame(anim.current)
    anim.current = null
    debut.current = null
    setProgres((p) => (p >= 1 ? p : 0))
  }, [])

  // La boucle d'animation est créée dans le gestionnaire d'appui, pour pouvoir se rappeler elle-même
  const commencer = () => {
    if (valide || anim.current) return
    const avancer = (t: number) => {
      if (debut.current === null) debut.current = t
      const p = Math.min((t - debut.current) / DUREE_APPUI, 1)
      setProgres(p)
      if (p >= 1) {
        anim.current = null
        setValide(true)
        onValide()
        return
      }
      anim.current = requestAnimationFrame(avancer)
    }
    anim.current = requestAnimationFrame(avancer)
  }

  useEffect(() => () => { if (anim.current) cancelAnimationFrame(anim.current) }, [])

  if (valide) {
    return (
      <p className="valide-pouls inline-flex h-11 items-center gap-2 rounded-[10px] bg-succes/12 px-4 text-[14px] font-semibold text-succes">
        <Check className="size-4" aria-hidden="true" />
        Validé. {envoi}
      </p>
    )
  }

  return (
    <button
      type="button"
      onPointerDown={commencer}
      onPointerUp={arreter}
      onPointerLeave={arreter}
      onKeyDown={(e) => (e.key === " " || e.key === "Enter") && !e.repeat && commencer()}
      onKeyUp={arreter}
      className="relative inline-flex h-11 select-none items-center overflow-hidden rounded-[10px] bg-violet px-5 text-[14px] font-semibold text-white"
    >
      <span className="absolute inset-y-0 left-0 bg-violet-deep" style={{ width: `${progres * 100}%` }} aria-hidden="true" />
      <span className="relative">Maintenir pour valider</span>
    </button>
  )
}

export function HeroEquipe() {
  const [indice, setIndice] = useState(0)
  const [pause, setPause] = useState(false)
  const reduit = useReducedMotion()
  const message = MESSAGES[indice]!
  const auteur = ASSISTANTS.find((a) => a.slug === message.slug)!

  useEffect(() => {
    if (pause) return
    const t = setTimeout(() => setIndice((i) => (i + 1) % MESSAGES.length), 7000)
    return () => clearTimeout(t)
  }, [indice, pause])

  const apresValidation = useCallback(() => {
    setPause(true)
    setTimeout(() => {
      setIndice((i) => (i + 1) % MESSAGES.length)
      setPause(false)
    }, 1800)
  }, [])

  const gauche = ["hugo", "alex", "max", "lea"]
  const droite = ["jules", "victor", "ines", "paul"]

  const Carte = ({ slug, i, cote }: { slug: string; i: number; cote: "g" | "d" }) => {
    const a = ASSISTANTS.find((x) => x.slug === slug)!
    const actif = a.slug === message.slug
    const decal = cote === "g" ? 3 - i : i
    return (
      <li
        className={`carte-equipe flex shrink-0 flex-col items-center ${decal === 3 ? "max-xl:hidden" : ""}`}
        style={{ ["--decal" as string]: decal, ["--couleur" as string]: a.couleur }}
        data-actif={actif || undefined}
      >
        <span className="carte-equipe-photo">
          <Image src={`/assistants/${a.slug}.webp`} alt="" width={96} height={96} />
        </span>
        <span className="mt-2 text-[13px] font-semibold leading-tight">{a.prenom}</span>
        <span className="text-[11.5px] leading-tight text-doux">{a.poste}</span>
      </li>
    )
  }

  return (
    <div className="relative mx-auto mt-14 max-w-[1200px] px-5 md:px-8">
      <div className="flex items-end justify-center gap-3 xl:gap-4">
        <ul className="hidden items-end gap-2.5 lg:flex" aria-hidden="true">
          {gauche.map((slug, i) => (
            <Carte key={slug} slug={slug} i={i} cote="g" />
          ))}
        </ul>

        <div className="w-full max-w-[460px] shrink-0">
          <div
            className="ombre overflow-hidden rounded-2xl border border-trait bg-surface text-left"
            onMouseEnter={() => setPause(true)}
            onMouseLeave={() => setPause(false)}
          >
            <div className="flex items-center justify-between border-b border-trait bg-surface-2 px-4 py-2.5 text-[12.5px] text-doux">
              <span className="font-semibold text-encre">Valider</span>
              <span>Données de démonstration</span>
            </div>
            <div className="relative min-h-[232px] p-5" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={indice}
                  initial={reduit ? { opacity: 0 } : { opacity: 0, filter: "blur(6px)", y: 6 }}
                  animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  exit={reduit ? { opacity: 0 } : { opacity: 0, filter: "blur(6px)", y: -6 }}
                  transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  <div className="flex items-center gap-2.5">
                    <Image src={`/assistants/${auteur.slug}.webp`} alt="" width={36} height={36} className="rounded-full" />
                    <p className="text-[14px] leading-tight">
                      <span className="font-semibold">{auteur.prenom}</span>
                      <span className="ml-2 rounded bg-surface-2 px-1.5 py-0.5 text-[11px] font-semibold text-doux">{auteur.poste}</span>
                      <span className="ml-2 text-[12px] text-doux">{message.heure}</span>
                    </p>
                  </div>
                  <p className="mt-3 text-[15.5px] leading-relaxed">{message.texte}</p>
                  <div className="mt-4 flex items-center gap-3 rounded-xl border border-trait px-3 py-2.5">
                    <span className="inline-flex size-9 items-center justify-center rounded-lg bg-surface-2">
                      <Paperclip className="size-4 text-accent" aria-hidden="true" />
                    </span>
                    <span className="leading-tight">
                      <span className="block text-[14px] font-semibold">{message.piece}</span>
                      <span className="block text-[12.5px] text-doux">{message.detail}</span>
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <BoutonMaintenir key={indice} onValide={apresValidation} envoi={message.envoi} />
                    <span className="text-[12.5px] text-doux">Rien ne part sans votre accord.</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="mt-3 flex justify-center gap-0.5">
            {MESSAGES.map((m, i) => (
              <button
                key={m.slug}
                type="button"
                onClick={() => setIndice(i)}
                className="inline-flex h-6 min-w-6 items-center justify-center"
                aria-label={`Voir le message de ${ASSISTANTS.find((a) => a.slug === m.slug)?.prenom}`}
              >
                <span className={`block h-1.5 rounded-full transition-all ${i === indice ? "w-6 bg-accent" : "w-1.5 bg-trait"}`} />
              </button>
            ))}
          </div>
        </div>

        <ul className="hidden items-end gap-2.5 lg:flex" aria-hidden="true">
          {droite.map((slug, i) => (
            <Carte key={slug} slug={slug} i={i} cote="d" />
          ))}
        </ul>
      </div>

      {/* Sur téléphone : les visages en ligne sous le message */}
      <ul className="mt-6 flex justify-center -space-x-2 lg:hidden" aria-label="Les 11 assistants">
        {ASSISTANTS.map((a) => (
          <li key={a.slug}>
            <Image src={`/assistants/${a.slug}.webp`} alt={a.prenom} width={34} height={34} className="rounded-full ring-2 ring-fond" />
          </li>
        ))}
      </ul>
    </div>
  )
}
