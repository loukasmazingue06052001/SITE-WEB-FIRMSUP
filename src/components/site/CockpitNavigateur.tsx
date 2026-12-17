"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion"
import { Check, Lock, MousePointerClick } from "lucide-react"
import { Compteur } from "./Compteur"

// Le cockpit dans un cadre de navigateur : les quatre onglets se cliquent et l'écran change.
// Cadre adapté de « Safari » (Magic UI, licence MIT), refait en HTML pour suivre le thème clair ou sombre.
// Écrans refaits à partir des captures de la démonstration Forgeval Industrie, données de démonstration.

const ONGLETS = [
  { cle: "journee", nom: "Ma journée" },
  { cle: "valider", nom: "Valider", pastille: 3 },
  { cle: "affaires", nom: "Affaires" },
  { cle: "valeur", nom: "Apport de valeur" },
] as const
type Cle = (typeof ONGLETS)[number]["cle"]

const JOURNEE = [
  { qui: "lea", texte: "4 relances de devis à valider", detail: "dont D-1187, Hydrau Concept, 23 600 €" },
  { qui: "max", texte: "2 clients dormants à rappeler", detail: "Plastinord, 14 mois sans commande" },
  { qui: "victor", texte: "1 facture en retard", detail: "F-3302, Dupont Usinage, 8 400 €" },
  { qui: "jules", texte: "Brief prêt pour demain 10 h", detail: "Rendez-vous Hydrau Concept" },
]

const A_VALIDER = [
  { qui: "lea", nom: "Léa", titre: "Relancer le devis D-1187", detail: "Hydrau Concept · relance J+7", montant: "23 600 €" },
  { qui: "max", nom: "Max", titre: "Reprendre contact avec Plastinord", detail: "14 mois sans commande", montant: "" },
  { qui: "victor", nom: "Victor", titre: "Rappeler la facture F-3302", detail: "Dupont Usinage · échue depuis 6 jours", montant: "8 400 €" },
]

const ETAPES_AFFAIRE = ["Demande", "Devis", "Commande", "Fabrication", "Facture"]
const AFFAIRES = [
  { ref: "D-1187", client: "Hydrau Concept", objet: "400 corps de vérin", etape: 1, qui: "lea", montant: "23 600 €" },
  { ref: "A-0412", client: "Dupont Usinage", objet: "Série de brides inox", etape: 4, qui: "victor", montant: "8 400 €" },
  { ref: "A-0398", client: "Plastinord", objet: "Outillage de moule", etape: 3, qui: "paul", montant: "12 900 €" },
  { ref: "D-1203", client: "Mécanique Duval", objet: "Demande reçue ce matin", etape: 0, qui: "hugo", montant: "" },
]

function Avatar({ id, taille = 30 }: { id: string; taille?: number }) {
  return <Image src={`/assistants/${id}.webp`} alt="" width={taille} height={taille} className="shrink-0 rounded-full" />
}

function EcranJournee() {
  return (
    <div>
      <div className="flex items-center gap-3">
        <Avatar id="alex" taille={40} />
        <div className="leading-tight">
          <p className="font-semibold">Bonjour Marc.</p>
          <p className="text-[13px] text-doux">Mardi 8 décembre, préparé par Alex à 7 h 30</p>
        </div>
      </div>
      <ul className="mt-4 divide-y divide-trait border-t border-trait">
        {JOURNEE.map((l) => (
          <li key={l.texte} className="flex items-center gap-3 py-3">
            <Avatar id={l.qui} />
            <div className="min-w-0 flex-1 leading-tight">
              <p className="text-[15px] font-medium">{l.texte}</p>
              <p className="truncate text-[13px] text-doux">{l.detail}</p>
            </div>
            <span className="shrink-0 text-[13px] font-semibold text-accent-encre">Ouvrir</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function EcranValider() {
  return (
    <div>
      <p className="text-[15px] font-semibold">Trois propositions attendent votre accord.</p>
      <ul className="mt-4 space-y-2.5">
        {A_VALIDER.map((p, i) => (
          <li key={p.titre} className="rounded-2xl border border-trait bg-fond p-3.5">
            <div className="flex items-center gap-3">
              <Avatar id={p.qui} taille={36} />
              <div className="min-w-0 flex-1 leading-tight">
                <p className="text-[12.5px] font-semibold text-doux">{p.nom}</p>
                <p className="text-[15px] font-medium">{p.titre}</p>
                <p className="truncate text-[13px] text-doux">{p.detail}</p>
              </div>
              {p.montant && <span className="chiffres shrink-0 text-[14px] font-semibold max-sm:hidden">{p.montant}</span>}
            </div>
            {i === 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-trait pt-3">
                <p className="min-w-0 flex-1 basis-[240px] text-[13px] leading-relaxed text-doux">
                  « Bonjour Monsieur Lefebvre, je reviens vers vous au sujet de notre offre pour les 400 corps de vérin… »
                </p>
                <span className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-vert px-3 text-[13px] font-semibold text-nuit">
                  <Check className="size-3.5" aria-hidden="true" /> Valider
                </span>
                <span className="inline-flex h-8 items-center rounded-lg border border-trait px-3 text-[13px] font-semibold">Modifier</span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

function EcranAffaires() {
  return (
    <div>
      <p className="text-[15px] font-semibold">Chaque affaire, du premier contact à la facture.</p>
      <ul className="mt-4 space-y-2.5">
        {AFFAIRES.map((a) => (
          <li key={a.ref} className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-trait bg-fond p-3.5">
            <Avatar id={a.qui} />
            <div className="min-w-0 flex-1 basis-[150px] leading-tight">
              <p className="text-[15px] font-medium">
                {a.client} <span className="text-[13px] font-normal text-doux">· {a.ref}</span>
              </p>
              <p className="truncate text-[13px] text-doux">{a.objet}</p>
            </div>
            <ol className="flex items-center gap-1" aria-label={`Étape : ${ETAPES_AFFAIRE[a.etape]}`}>
              {ETAPES_AFFAIRE.map((e, i) => (
                <li key={e} className={`h-1.5 w-6 rounded-full ${i <= a.etape ? "bg-accent" : "bg-trait"}`} />
              ))}
            </ol>
            <span className="w-[92px] text-[13px] font-semibold text-accent-encre">{ETAPES_AFFAIRE[a.etape]}</span>
            <span className="chiffres w-[70px] text-right text-[14px] font-semibold max-md:hidden">{a.montant}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function EcranValeur() {
  const cases = [
    { nom: "Marge récupérée", v: 32200, s: " €", detail: "Léa, Max et Victor" },
    { nom: "Temps gagné", v: 248, s: " h", detail: "1 800 actions des assistants" },
    { nom: "Trésorerie libérée", v: 41000, s: " €", detail: "Affichée à part, non additionnée" },
  ]
  return (
    <div className="grid gap-3 md:grid-cols-[1.1fr_1fr]">
      <div className="flex flex-col justify-between rounded-2xl bg-nuit p-5 text-white">
        <div>
          <p className="text-[12px] font-semibold tracking-wide text-white/60">TOUTE L&apos;ÉQUIPE</p>
          <p className="font-titre mt-2 text-[clamp(34px,5vw,48px)] font-bold leading-none">
            <Compteur valeur={37270} suffixe=" €" />
          </p>
          <p className="mt-3 text-[14px] leading-relaxed text-white/75">gagnés, et 248 heures libérées pour l&apos;équipe.</p>
        </div>
        <div className="mt-5 flex -space-x-2">
          {["alex", "hugo", "paul", "lea", "max", "nina", "jules", "sarah", "victor", "ines", "camille"].map((a) => (
            <Image key={a} src={`/assistants/${a}.webp`} alt="" width={26} height={26} className="rounded-full ring-2 ring-nuit" />
          ))}
        </div>
      </div>
      <ul className="grid gap-3">
        {cases.map((c) => (
          <li key={c.nom} className="rounded-2xl border border-trait bg-fond px-4 py-3">
            <p className="text-[12px] font-semibold tracking-wide text-doux">{c.nom.toUpperCase()}</p>
            <p className="font-titre mt-0.5 text-[24px] font-bold leading-tight">
              <Compteur valeur={c.v} suffixe={c.s} />
            </p>
            <p className="text-[13px] text-doux">{c.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

const ECRANS: Record<Cle, () => React.ReactNode> = { journee: EcranJournee, valider: EcranValider, affaires: EcranAffaires, valeur: EcranValeur }

export function CockpitNavigateur({ className = "" }: { className?: string }) {
  const [actif, setActif] = useState<Cle>("journee")
  const [touche, setTouche] = useState(false) // le visiteur a pris la main : le défilement automatique s'arrête
  const reduit = useReducedMotion()
  const zone = useRef<HTMLDivElement>(null)
  const visible = useInView(zone, { amount: 0.5 })
  const survol = useRef(false)

  // Tant que le visiteur n'a rien cliqué, les onglets défilent seuls pour montrer qu'ils se cliquent.
  useEffect(() => {
    if (touche || reduit || !visible) return
    const id = setInterval(() => {
      if (survol.current) return
      setActif((a) => ONGLETS[(ONGLETS.findIndex((o) => o.cle === a) + 1) % ONGLETS.length]?.cle ?? "journee")
    }, 4200)
    return () => clearInterval(id)
  }, [touche, reduit, visible])

  const choisir = (c: Cle) => {
    setTouche(true)
    setActif(c)
  }
  const Ecran = ECRANS[actif]

  return (
    <figure className={className}>
      <div
        ref={zone}
        onPointerEnter={() => (survol.current = true)}
        onPointerLeave={() => (survol.current = false)}
        className="overflow-hidden rounded-[22px] border border-trait bg-surface shadow-[0_40px_90px_-50px_rgba(22,17,58,0.55)]"
      >
        {/* Barre du navigateur */}
        <div className="flex items-center gap-3 border-b border-trait bg-surface-2 px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <i className="size-2.5 rounded-full bg-[#ff5f57]" />
            <i className="size-2.5 rounded-full bg-[#febc2e]" />
            <i className="size-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="mx-auto inline-flex min-w-0 max-w-[420px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-surface px-3 py-1 text-[12.5px] text-doux">
            <Lock className="size-3 shrink-0" aria-hidden="true" />
            <span className="truncate">Cockpit Firms&apos;up · Forgeval Industrie</span>
          </span>
          <span className="w-[42px] max-sm:hidden" aria-hidden="true" />
        </div>

        {/* Barre du logiciel */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-trait px-3 py-2.5 md:px-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/firmsup-icone.webp" alt="" width={30} height={30} className="size-[30px] rounded-lg max-sm:hidden" />
          <div role="tablist" aria-label="Onglets du cockpit" className="grid flex-1 grid-cols-2 gap-1 sm:flex sm:flex-none">
            {ONGLETS.map((o, i) => {
              const choisi = o.cle === actif
              return (
                <button
                  key={o.cle}
                  type="button"
                  role="tab"
                  id={`onglet-${o.cle}`}
                  aria-selected={choisi}
                  aria-controls="ecran-cockpit"
                  tabIndex={choisi ? 0 : -1}
                  onClick={() => choisir(o.cle)}
                  onKeyDown={(e) => {
                    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
                    e.preventDefault()
                    const suivant = ONGLETS[(i + (e.key === "ArrowRight" ? 1 : ONGLETS.length - 1)) % ONGLETS.length]
                    if (!suivant) return
                    choisir(suivant.cle)
                    document.getElementById(`onglet-${suivant.cle}`)?.focus()
                  }}
                  className={`relative inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-[14px] font-medium transition-colors duration-200 ${
                    choisi ? "text-encre" : "text-doux hover:text-encre"
                  }`}
                >
                  {choisi && <motion.span layoutId="onglet-actif" className="absolute inset-0 rounded-lg bg-surface-2" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                  <span className="relative">{o.nom}</span>
                  {"pastille" in o && <span className="relative rounded-full bg-accent px-1.5 py-0.5 text-[11px] leading-none text-white">{o.pastille}</span>}
                </button>
              )
            })}
          </div>
          <span className="ml-auto text-[12.5px] text-doux max-lg:hidden">Marc Dupont · Direction</span>
        </div>

        {/* Écran */}
        <div id="ecran-cockpit" role="tabpanel" aria-labelledby={`onglet-${actif}`} className="min-h-[470px] bg-surface p-4 sm:min-h-[380px] md:p-7">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={actif}
              initial={reduit ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduit ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <Ecran />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-doux">
        <span className="inline-flex items-center gap-1.5 font-medium text-accent-encre">
          <MousePointerClick className="size-4" aria-hidden="true" /> Cliquez sur les onglets
        </span>
        <span>Démonstration Forgeval Industrie, données de démonstration.</span>
      </figcaption>
    </figure>
  )
}
