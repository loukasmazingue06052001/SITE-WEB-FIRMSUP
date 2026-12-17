"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Check, ChevronLeft, Clock, FileText, Mail, MousePointerClick, RotateCcw, ShieldCheck } from "lucide-react"
import { Compteur } from "./Compteur"

// Démo guidée : le visiteur valide lui-même une relance dans une reproduction de l'écran Valider.
// Trois gestes : ouvrir la proposition de Léa, lire la relance, maintenir le bouton pour valider. Puis le gain s'ajoute.
// Entreprise et chiffres fictifs (Forgeval Industrie), affichés comme données de démonstration.

type Etape = "liste" | "detail" | "gain"

const PROPOSITIONS = [
  {
    id: "lea",
    assistant: "Léa",
    poste: "Relance des devis",
    titre: "Relancer le devis D-2418",
    detail: "Mécanique Duval · 18 400 € HT · envoyé il y a 7 jours, sans réponse",
    guide: true,
  },
  {
    id: "max",
    assistant: "Max",
    poste: "Clients dormants",
    titre: "Reprendre contact avec Atelier Lemaire",
    detail: "Dernière commande il y a 94 jours, contre 30 en moyenne",
  },
  {
    id: "victor",
    assistant: "Victor",
    poste: "Encaissement",
    titre: "Rappeler la facture F-0932",
    detail: "Tôlerie Baudoin · 6 240 € TTC · échue depuis 5 jours",
  },
] as const

const ETAPES: { cle: Etape; nom: string }[] = [
  { cle: "liste", nom: "Ouvrir" },
  { cle: "detail", nom: "Lire et valider" },
  { cle: "gain", nom: "Voir le résultat" },
]

const DUREE_MAINTIEN = 1100 // millisecondes

// Bouton à maintenir : rien ne part sur un clic involontaire, comme dans le logiciel.
export function BoutonMaintenir({ onValide, libelle = "Maintenir pour valider et envoyer" }: { onValide: () => void; libelle?: string }) {
  const [avance, setAvance] = useState(0)
  const [aide, setAide] = useState(false)
  const depart = useRef<number | null>(null)
  const image = useRef<number | null>(null)

  const arreter = (rappel = true) => {
    if (image.current) cancelAnimationFrame(image.current)
    image.current = null
    if (depart.current !== null && rappel) setAide(true)
    depart.current = null
    setAvance(0)
  }
  const demarrer = () => {
    if (depart.current !== null) return
    depart.current = performance.now()
    setAide(false)
    const pas = (t: number) => {
      if (depart.current === null) return
      const p = Math.min(1, (t - depart.current) / DUREE_MAINTIEN)
      setAvance(p)
      if (p >= 1) {
        depart.current = null
        image.current = null
        onValide()
        return
      }
      image.current = requestAnimationFrame(pas)
    }
    image.current = requestAnimationFrame(pas)
  }
  useEffect(() => () => { if (image.current) cancelAnimationFrame(image.current) }, [])

  return (
    <div>
      <button
        type="button"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          demarrer()
        }}
        onPointerUp={() => arreter()}
        onPointerCancel={() => arreter(false)}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && !e.repeat) {
            e.preventDefault()
            demarrer()
          }
        }}
        onKeyUp={(e) => {
          if (e.key === " " || e.key === "Enter") arreter()
        }}
        onContextMenu={(e) => e.preventDefault()}
        className="relative inline-flex h-12 w-full touch-none select-none items-center justify-center gap-2 overflow-hidden rounded-xl bg-violet px-5 text-[15px] font-semibold text-white shadow-[0_12px_26px_-12px_rgba(108,60,225,0.8)] sm:w-auto"
      >
        <span aria-hidden="true" className="absolute inset-y-0 left-0 bg-vert/90" style={{ width: `${avance * 100}%` }} />
        <span className="relative inline-flex items-center gap-2">
          <ShieldCheck className="size-4" aria-hidden="true" />
          {libelle}
        </span>
      </button>
      <p className={`mt-2 text-[13px] ${aide ? "font-medium text-accent-encre" : "text-doux"}`} aria-live="polite">
        {aide ? "Gardez le bouton appuyé une seconde : c'est ce geste qui évite les envois par erreur." : "Rien ne part sans ce geste."}
      </p>
    </div>
  )
}

function Avatar({ id, taille = 40 }: { id: string; taille?: number }) {
  return <Image src={`/assistants/${id}.webp`} alt="" width={taille} height={taille} className="shrink-0 rounded-full" />
}

export function DemoGuidee() {
  const [etape, setEtape] = useState<Etape>("liste")
  const [indice, setIndice] = useState(false)
  const reduit = useReducedMotion()
  const fenetre = useRef<HTMLDivElement>(null)
  const premier = useRef(true)
  // À chaque geste, la fenêtre revient en haut de l'écran si elle en était sortie (téléphone surtout)
  useEffect(() => {
    if (premier.current) {
      premier.current = false
      return
    }
    const el = fenetre.current
    if (el && el.getBoundingClientRect().top < 72) el.scrollIntoView({ behavior: reduit ? "auto" : "smooth", block: "start" })
  }, [etape, reduit])
  const rang = ETAPES.findIndex((e) => e.cle === etape)
  const glisse = reduit ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -10 } }

  return (
    <div className="mt-12">
      {/* Les trois gestes */}
      <ol className="mx-auto flex max-w-[620px] items-center justify-between gap-2 text-[13.5px] font-semibold">
        {ETAPES.map((e, i) => (
          <li key={e.cle} className={`flex flex-1 items-center gap-2 ${i > 0 ? "before:mr-1 before:h-px before:flex-1 before:bg-trait" : ""}`} aria-current={i === rang ? "step" : undefined}>
            <span
              className={`inline-flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                i < rang ? "border-succes bg-succes text-white" : i === rang ? "border-accent bg-accent text-white" : "border-trait text-doux"
              }`}
            >
              {i < rang ? <Check className="size-3.5" aria-hidden="true" /> : i + 1}
            </span>
            <span className={`whitespace-nowrap ${i === rang ? "" : "text-doux max-sm:sr-only"}`}>{e.nom}</span>
          </li>
        ))}
      </ol>

      {/* La fenêtre du logiciel */}
      <div ref={fenetre} className="mx-auto mt-8 max-w-[980px] scroll-mt-24 overflow-hidden rounded-[22px] border border-trait bg-surface shadow-[0_40px_90px_-50px_rgba(22,17,58,0.55)]">
        <div className="flex items-center gap-3 border-b border-trait bg-surface-2 px-4 py-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <i className="size-2.5 rounded-full bg-[#ff5f57]" />
            <i className="size-2.5 rounded-full bg-[#febc2e]" />
            <i className="size-2.5 rounded-full bg-[#28c840]" />
          </span>
          <ul className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden text-[13px] font-medium text-doux" aria-label="Onglets du logiciel">
            {["Ma journée", "Valider", "Affaires", "Apport de valeur"].map((o) => {
              const actif = (etape === "gain" && o === "Apport de valeur") || (etape !== "gain" && o === "Valider")
              return (
                <li key={o} className={`whitespace-nowrap rounded-lg px-3 py-1.5 transition-colors duration-300 ${actif ? "bg-surface text-encre shadow-sm" : "max-sm:hidden"}`}>
                  {o}
                  {o === "Valider" && etape !== "gain" && <span className="ml-1.5 rounded-full bg-accent px-1.5 py-0.5 text-[11px] text-white">3</span>}
                </li>
              )
            })}
          </ul>
          <span className="shrink-0 text-[11.5px] text-doux max-sm:hidden">Forgeval Industrie · données de démonstration</span>
        </div>

        <div className="relative min-h-[430px] p-5 md:p-8">
          <AnimatePresence mode="wait">
            {etape === "liste" && (
              <motion.div key="liste" {...glisse} transition={{ duration: 0.3 }}>
                <p className="flex items-center gap-2 text-[15px] font-semibold">
                  <MousePointerClick className="size-4 text-accent" aria-hidden="true" />
                  Trois propositions vous attendent ce matin. Ouvrez celle de Léa.
                </p>
                <ul className="mt-5 space-y-3">
                  {PROPOSITIONS.map((p) => {
                    const guide = "guide" in p
                    return (
                      <li key={p.id}>
                        <button
                          type="button"
                          onClick={() => (guide ? setEtape("detail") : setIndice(true))}
                          className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 ${
                            guide ? "demo-pouls border-accent bg-fond" : "border-trait bg-fond opacity-70 hover:opacity-100"
                          }`}
                        >
                          <Avatar id={p.id} taille={44} />
                          <span className="min-w-0 flex-1">
                            <span className="block text-[12.5px] font-semibold text-accent-encre">
                              {p.assistant} · {p.poste}
                            </span>
                            <span className="mt-0.5 block text-[16px] font-semibold">{p.titre}</span>
                            <span className="mt-0.5 block text-[13.5px] text-doux">{p.detail}</span>
                          </span>
                          <ArrowRight className={`size-4 shrink-0 transition-transform group-hover:translate-x-1 ${guide ? "text-accent" : "text-doux"}`} aria-hidden="true" />
                        </button>
                      </li>
                    )
                  })}
                </ul>
                <p className="mt-4 min-h-[20px] text-[13.5px] text-doux" aria-live="polite">
                  {indice && "Dans cette démonstration, seule la proposition de Léa s'ouvre. Les deux autres se traitent de la même façon dans le logiciel."}
                </p>
              </motion.div>
            )}

            {etape === "detail" && (
              <motion.div key="detail" {...glisse} transition={{ duration: 0.3 }} className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
                <div>
                  <button type="button" onClick={() => setEtape("liste")} className="inline-flex items-center gap-1 text-[13px] font-semibold text-doux hover:text-encre">
                    <ChevronLeft className="size-4" aria-hidden="true" /> Toutes les propositions
                  </button>
                  <div className="mt-4 flex items-center gap-3">
                    <Avatar id="lea" />
                    <p className="text-[15px] leading-snug">
                      <span className="font-semibold">Léa a préparé cette relance.</span>
                      <span className="block text-[13.5px] text-doux">Relisez-la. Vous pouvez la corriger avant de l&apos;envoyer.</span>
                    </p>
                  </div>
                  <div className="mt-4 rounded-2xl border border-trait bg-fond p-5 text-[15px] leading-relaxed">
                    <p className="flex items-center gap-2 border-b border-trait pb-3 text-[13.5px] text-doux">
                      <Mail className="size-4" aria-hidden="true" />À : achats@mecanique-duval.example · Objet : votre devis D-2418
                    </p>
                    <p className="mt-4">Bonjour Monsieur Duval,</p>
                    <p className="mt-3">
                      Je reviens vers vous au sujet du devis D-2418 pour les 240 carters usinés. Notre créneau de fabrication de la semaine 4 est encore
                      disponible, ce qui permettrait une livraison avant la fin du mois.
                    </p>
                    <p className="mt-3">Souhaitez-vous que je vous appelle jeudi pour régler les derniers points ?</p>
                    <p className="mt-3 text-doux">Claire Martin, Forgeval Industrie</p>
                  </div>
                </div>
                <div className="flex flex-col">
                  <p className="text-[13px] font-semibold text-doux">Pourquoi maintenant</p>
                  <ul className="mt-3 space-y-3 text-[14.5px]">
                    <li className="flex gap-2.5">
                      <Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                      Devis envoyé il y a 7 jours, ouvert deux fois, sans réponse.
                    </li>
                    <li className="flex gap-2.5">
                      <FileText className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                      18 400 € HT, deuxième relance prévue par votre règle J+3, J+7, J+14.
                    </li>
                    <li className="flex gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-succes" aria-hidden="true" />
                      Ton repris de vos trois derniers échanges avec ce client.
                    </li>
                  </ul>
                  <div className="mt-6 lg:mt-auto lg:pt-6">
                    <BoutonMaintenir onValide={() => setEtape("gain")} />
                  </div>
                </div>
              </motion.div>
            )}

            {etape === "gain" && (
              <motion.div key="gain" {...glisse} transition={{ duration: 0.35 }}>
                <p className="flex items-center gap-2.5 text-[16px] font-semibold">
                  <span className="coche inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-succes text-white">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                  Relance envoyée depuis votre boîte, à votre nom. L&apos;affaire est à jour.
                </p>
                <dl className="mt-6 grid gap-3 sm:grid-cols-3">
                  {[
                    { nom: "Temps rendu aujourd'hui", avant: 96, apres: 108, suffixe: " min", note: "12 minutes de plus : la recherche du devis, la rédaction, le suivi." },
                    { nom: "Relances parties cette semaine", avant: 13, apres: 14, suffixe: "", note: "Aucune oubliée : la suivante est déjà planifiée à J+14." },
                    { nom: "Devis suivis en ce moment", avant: 212, apres: 230.4, suffixe: " k€", decimales: 1, note: "18 400 € de plus sous surveillance, au lieu de dormir." },
                  ].map((c) => (
                    <div key={c.nom} className="rounded-2xl border border-trait bg-fond p-5">
                      <dt className="text-[13px] font-semibold text-doux">{c.nom}</dt>
                      <dd className="mt-2 font-titre text-[34px] font-semibold leading-none text-accent">
                        <Compteur depuis={c.avant} valeur={c.apres} decimales={c.decimales ?? 0} suffixe={c.suffixe} />
                      </dd>
                      <dd className="mt-2.5 text-[13.5px] leading-snug text-doux">{c.note}</dd>
                    </div>
                  ))}
                </dl>

                {/* L'incitation au rendez-vous */}
                <div className="encart-lumiere mt-5 flex flex-col gap-5 rounded-2xl bg-nuit p-6 text-white md:flex-row md:items-center md:justify-between md:p-7">
                  <div className="max-w-[520px]">
                    <p className="text-[19px] font-semibold leading-snug">Vous venez de valider une relance en une minute.</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-white/75">
                      Au diagnostic, nous refaisons ce geste avec vos vrais devis, et nous chiffrons ce qu&apos;ils représentent. Le premier échange dure 30
                      minutes. Il est gratuit et sans engagement.
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-stretch gap-3 sm:flex-row sm:items-center md:flex-col md:items-stretch">
                    <Link href="/diagnostic" className="bouton-verre bouton-verre-clair whitespace-nowrap">
                      Réserver mon diagnostic
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setIndice(false)
                        setEtape("liste")
                      }}
                      className="inline-flex items-center justify-center gap-1.5 text-[14px] font-semibold text-white/70 hover:text-white"
                    >
                      <RotateCcw className="size-3.5" aria-hidden="true" /> Rejouer la démonstration
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <p className="mx-auto mt-4 max-w-[980px] text-center text-[13px] text-doux">
        Reproduction de l&apos;écran Valider. Entreprise fictive et données de démonstration. Dans le logiciel, le message part de votre propre boîte.
      </p>
    </div>
  )
}
