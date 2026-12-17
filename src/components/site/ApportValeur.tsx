import Image from "next/image"
import { ASSISTANTS } from "@/content/assistants"
import { Compteur } from "./Compteur"
import { GrilleLumiere } from "./GrilleLumiere"

// L'onglet Apport de valeur refait en vrai texte : les chiffres se comptent (« Number Ticker », Magic UI)
// et chaque assistant a sa pastille éclairée sous la souris (« Magic Bento », React Bits).
// Mêmes chiffres que la capture de la démonstration Forgeval Industrie, données de démonstration.
type Ligne = { heures: number; euros: number; nature: "marge récupérée" | "temps valorisé"; note?: string }
const VALEURS: Record<string, Ligne | { apart: string }> = {
  alex: { apart: "Coordination de l'équipe, non additionnée au total." },
  hugo: { heures: 22, euros: 660, nature: "temps valorisé" },
  paul: { heures: 58, euros: 1740, nature: "temps valorisé" },
  lea: { heures: 41, euros: 18400, nature: "marge récupérée" },
  max: { heures: 18, euros: 9700, nature: "marge récupérée" },
  nina: { heures: 24, euros: 720, nature: "temps valorisé" },
  jules: { heures: 15, euros: 450, nature: "temps valorisé" },
  sarah: { heures: 12, euros: 360, nature: "temps valorisé" },
  victor: { heures: 20, euros: 4100, nature: "marge récupérée", note: "+ 41 000 € de trésorerie libérée, hors total" },
  ines: { heures: 38, euros: 1140, nature: "temps valorisé" },
  camille: { apart: "Réglage du ton des messages, non additionné au total." },
}
const MAX_EUROS = 18400

export function ApportValeur() {
  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col justify-between gap-8 rounded-[22px] bg-nuit p-7 text-white md:p-9">
          <div>
            <p className="text-[12.5px] font-semibold tracking-wide text-white/60">TOUTE L&apos;ÉQUIPE</p>
            <p className="font-titre mt-3 text-[clamp(44px,6.4vw,72px)] font-bold leading-none">
              <Compteur valeur={37270} suffixe=" €" />
            </p>
            <p className="mt-4 max-w-[420px] text-[16px] leading-relaxed text-white/75">
              gagnés, et 248 heures libérées pour l&apos;équipe, soit environ 35 jours de travail.
            </p>
          </div>
          <div className="flex -space-x-2">
            {ASSISTANTS.map((a) => (
              <Image key={a.slug} src={`/assistants/${a.slug}.webp`} alt="" width={32} height={32} className="rounded-full ring-2 ring-nuit" />
            ))}
          </div>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {[
            { nom: "Marge récupérée", v: 32200, s: " €", d: "Léa, Max et Victor" },
            { nom: "Temps gagné", v: 248, s: " h", d: "1 800 actions des assistants" },
            { nom: "Temps valorisé", v: 5070, s: " €", d: "Au coût horaire de chaque poste" },
            { nom: "Trésorerie libérée", v: 41000, s: " €", d: "Affichée à part, non additionnée" },
          ].map((c) => (
            <li key={c.nom} className="rounded-[22px] border border-trait bg-fond p-5">
              <p className="text-[12px] font-semibold tracking-wide text-doux">{c.nom.toUpperCase()}</p>
              <p className="font-titre mt-1.5 text-[clamp(24px,2.6vw,30px)] font-bold leading-tight">
                <Compteur valeur={c.v} suffixe={c.s} />
              </p>
              <p className="mt-1 text-[13.5px] text-doux">{c.d}</p>
            </li>
          ))}
        </ul>
      </div>

      <GrilleLumiere className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {ASSISTANTS.map((a) => {
          const v = VALEURS[a.slug]
          if (!v) return null
          return (
            <div key={a.slug} className="carte-lumiere p-5">
              <div className="flex items-center gap-3">
                <Image src={`/assistants/${a.slug}.webp`} alt="" width={40} height={40} className="rounded-full" />
                <div className="min-w-0 leading-tight">
                  <p className="text-[15.5px] font-semibold" style={{ color: `color-mix(in srgb, ${a.couleur} 78%, var(--encre))` }}>{a.prenom}</p>
                  <p className="truncate text-[13px] text-doux">{a.poste}</p>
                </div>
              </div>
              {"apart" in v ? (
                <p className="mt-4 text-[13.5px] leading-relaxed text-doux">{v.apart}</p>
              ) : (
                <>
                  <dl className="mt-4 grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-surface-2 px-3 py-2">
                      <dd className="font-titre text-[18px] font-bold leading-tight">
                        <Compteur valeur={v.heures} suffixe=" h" />
                      </dd>
                      <dt className="text-[12px] leading-tight text-doux">temps gagné</dt>
                    </div>
                    <div className="rounded-xl bg-surface-2 px-3 py-2">
                      <dd className="font-titre whitespace-nowrap text-[18px] font-bold leading-tight">
                        <Compteur valeur={v.euros} suffixe=" €" />
                      </dd>
                      <dt className="text-[12px] leading-tight text-doux">{v.nature}</dt>
                    </div>
                  </dl>
                  <div className="mt-3.5 h-1.5 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
                    <span className="barre-poste block h-full rounded-full" style={{ width: `${Math.max(4, (v.euros / MAX_EUROS) * 100)}%`, background: a.couleur }} />
                  </div>
                  {v.note && <p className="mt-2.5 text-[12.5px] leading-snug text-doux">{v.note}</p>}
                </>
              )}
            </div>
          )
        })}
        <div className="carte-lumiere flex flex-col justify-center p-5">
          <p className="text-[15.5px] font-semibold">Un calcul que vous réglez</p>
          <p className="mt-2 text-[13.5px] leading-relaxed text-doux">
            Le temps est valorisé au coût horaire de chaque poste, que vous fixez vous-même dans les paramètres.
          </p>
        </div>
      </GrilleLumiere>
      <p className="mt-4 text-[13px] text-doux">Démonstration Forgeval Industrie, données de démonstration.</p>
    </div>
  )
}
