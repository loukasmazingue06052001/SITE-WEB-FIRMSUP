"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Check, Paperclip } from "lucide-react"
import { ASSISTANTS } from "@/content/assistants"

// L'écran « Valider » du logiciel, dans un cadre de navigateur : les propositions des assistants arrivent une à une.
// Cadre inspiré de « Safari » et arrivée des cartes de « Animated List » (Magic UI, licence MIT). Données de démonstration.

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
    slug: "max",
    heure: "9:05",
    texte: "Lemoine SAS ne commande plus depuis 94 jours, contre une commande par mois avant. Je propose un appel cette semaine, voici les points à aborder.",
    piece: "Reprise de contact",
    detail: "Historique et 3 points",
    envoi: "Appel ajouté à Ma journée",
  },
  {
    slug: "jules",
    heure: "17:00",
    texte: "Votre rendez-vous de demain chez Matra Usinage : 3 devis ouverts, un retard de livraison en mai, nouvel acheteur depuis mars.",
    piece: "Note de rendez-vous",
    detail: "1 page · à lire en 3 minutes",
    envoi: "Note envoyée sur votre téléphone",
  },
]

const DUREE_APPUI = 1000
const ONGLETS = ["Ma journée", "Valider", "Affaires", "Apport de valeur"]

function BoutonMaintenir({ onValide }: { onValide: () => void }) {
  const [progres, setProgres] = useState(0)
  const debut = useRef<number | null>(null)
  const anim = useRef<number | null>(null)

  const arreter = useCallback(() => {
    if (anim.current) cancelAnimationFrame(anim.current)
    anim.current = null
    debut.current = null
    setProgres((p) => (p >= 1 ? p : 0))
  }, [])

  // La boucle est créée dans le gestionnaire d'appui, pour pouvoir se rappeler elle-même
  const commencer = () => {
    if (anim.current) return
    const avancer = (t: number) => {
      if (debut.current === null) debut.current = t
      const p = Math.min((t - debut.current) / DUREE_APPUI, 1)
      setProgres(p)
      if (p >= 1) {
        anim.current = null
        onValide()
        return
      }
      anim.current = requestAnimationFrame(avancer)
    }
    anim.current = requestAnimationFrame(avancer)
  }

  useEffect(() => () => { if (anim.current) cancelAnimationFrame(anim.current) }, [])

  return (
    <button
      type="button"
      onPointerDown={commencer}
      onPointerUp={arreter}
      onPointerLeave={arreter}
      onKeyDown={(e) => (e.key === " " || e.key === "Enter") && !e.repeat && commencer()}
      onKeyUp={arreter}
      className="relative inline-flex h-10 select-none items-center overflow-hidden rounded-[10px] bg-violet px-4 text-[13.5px] font-semibold text-white"
    >
      <span className="absolute inset-y-0 left-0 bg-violet-deep" style={{ width: `${progres * 100}%` }} aria-hidden="true" />
      <span className="relative">Maintenir pour valider</span>
    </button>
  )
}

export function ApercuValider() {
  // n = nombre de propositions déjà arrivées ; la plus récente est en haut
  const [n, setN] = useState(3)
  const [valides, setValides] = useState<number[]>([0])
  const [pause, setPause] = useState(false)
  const reduit = useReducedMotion()

  useEffect(() => {
    if (pause || reduit) return
    const t = setTimeout(() => setN((v) => v + 1), 6500)
    return () => clearTimeout(t)
  }, [n, pause, reduit])

  const valider = useCallback((id: number) => {
    setValides((v) => [...v, id])
    setTimeout(() => setN((v) => (v === id + 1 ? v + 1 : v)), 1400)
  }, [])

  const visibles = [n - 1, n - 2, n - 3].filter((i) => i >= 0)
  const restant = 3 + ((n * 2) % 4)

  return (
    <div
      className="ombre overflow-hidden rounded-2xl border border-trait bg-surface text-left"
      onMouseEnter={() => setPause(true)}
      onMouseLeave={() => setPause(false)}
    >
      {/* Barre du navigateur */}
      <div className="flex items-center gap-3 border-b border-trait bg-surface-2 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#FF5F57]" />
          <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="size-2.5 rounded-full bg-[#28C840]" />
        </span>
        <span className="mx-auto rounded-md bg-fond px-10 py-1 text-[12px] text-doux">app.firmsup.fr</span>
        <span className="w-10" aria-hidden="true" />
      </div>

      {/* Onglets du logiciel */}
      <div className="flex items-center gap-1 border-b border-trait px-3 pt-2 text-[13px]" aria-hidden="true">
        {ONGLETS.map((o) => (
          <span
            key={o}
            className={`-mb-px inline-flex items-center gap-1.5 whitespace-nowrap border-b-2 px-2.5 pb-2 ${
              o === "Valider" ? "border-accent font-semibold text-encre" : "border-transparent text-doux max-sm:hidden"
            }`}
          >
            {o}
            {o === "Valider" && (
              <span className="chiffres rounded-full bg-accent px-1.5 text-[11px] font-semibold leading-[18px] text-white">{restant}</span>
            )}
          </span>
        ))}
      </div>

      <ul className="relative h-[392px] space-y-2.5 overflow-hidden bg-fond/60 p-3.5">
        <AnimatePresence initial={false} mode="popLayout">
          {visibles.map((id) => {
            const m = MESSAGES[id % MESSAGES.length]!
            const a = ASSISTANTS.find((x) => x.slug === m.slug)!
            const ouvert = id === n - 1
            const valide = valides.includes(id)
            return (
              <motion.li
                key={id}
                layout={!reduit}
                initial={reduit ? { opacity: 0 } : { opacity: 0, y: -28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ type: "spring", damping: 30, stiffness: 320 }}
                className="rounded-xl border border-trait bg-surface p-3.5"
              >
                <div className="flex items-center gap-2.5">
                  <Image src={`/assistants/${a.slug}.webp`} alt="" width={34} height={34} className="rounded-full" />
                  <p className="min-w-0 flex-1 text-[13.5px] leading-tight">
                    <span className="font-semibold" style={{ color: a.couleur }}>{a.prenom}</span>
                    <span className="ml-2 text-[12px] text-doux">{a.poste}</span>
                  </p>
                  {valide ? (
                    <span className="coche inline-flex items-center gap-1 rounded-full bg-succes/12 px-2 py-0.5 text-[11.5px] font-semibold text-succes">
                      <Check className="size-3.5" aria-hidden="true" /> Validé
                    </span>
                  ) : (
                    <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[11.5px] font-semibold text-accent-encre">À valider</span>
                  )}
                  <span className="chiffres text-[12px] text-doux">{m.heure}</span>
                </div>
                {ouvert ? (
                  <>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed">{m.texte}</p>
                    <div className="mt-3 flex items-center gap-3 rounded-lg border border-trait px-3 py-2">
                      <Paperclip className="size-4 shrink-0 text-accent" aria-hidden="true" />
                      <span className="leading-tight">
                        <span className="block text-[13.5px] font-semibold">{m.piece}</span>
                        <span className="block text-[12px] text-doux">{m.detail}</span>
                      </span>
                    </div>
                    <div className="mt-3 flex min-h-10 flex-wrap items-center gap-3">
                      {valide ? (
                        <p className="valide-pouls text-[13.5px] font-semibold text-succes">{m.envoi}</p>
                      ) : (
                        <>
                          <BoutonMaintenir onValide={() => valider(id)} />
                          <span className="text-[12px] text-doux">Rien ne part sans votre accord.</span>
                        </>
                      )}
                    </div>
                  </>
                ) : (
                  <p className="mt-1.5 truncate text-[13px] text-doux">{valide ? m.envoi : m.piece + " · " + m.detail}</p>
                )}
              </motion.li>
            )
          })}
        </AnimatePresence>
      </ul>
    </div>
  )
}
