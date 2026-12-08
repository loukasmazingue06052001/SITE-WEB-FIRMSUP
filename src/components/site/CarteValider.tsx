import Image from "next/image"
import { Check, PenLine } from "lucide-react"

// Reproduction allégée d'une carte de l'onglet Valider du cockpit (données de démonstration).
export function CarteValider({ className = "" }: { className?: string }) {
  return (
    <div className={`ombre rounded-2xl border border-trait bg-surface p-5 ${className}`} role="figure" aria-label="Exemple de relance préparée par Léa, en attente de validation">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Image src="/assistants/lea.webp" alt="" width={40} height={40} className="rounded-full" />
          <div className="leading-tight">
            <p className="text-[15px] font-semibold" style={{ color: "#E8792B" }}>Léa</p>
            <p className="text-[12px] text-doux">Relance des devis</p>
          </div>
        </div>
        <span className="rounded-full bg-[#E8792B]/12 px-2.5 py-1 font-mono text-[11px] font-medium text-[#C2611B] dark:text-[#F3A267]">
          À VALIDER
        </span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-trait pt-4">
        <p className="text-[14px] font-semibold">Devis D-1187 · Hydrau Concept</p>
        <p className="font-titre text-[17px] font-bold">23 600 €</p>
      </div>
      <p className="mt-2 text-[13px] leading-relaxed text-doux">
        « Bonjour Monsieur Lefebvre, je reviens vers vous au sujet de notre offre pour les 400 corps de vérin. Le délai
        de 5 semaines est toujours tenable si nous lançons avant le 15… »
      </p>
      <p className="mt-2 font-mono text-[11px] text-doux">Envoyé il y a 7 jours ouvrés · relance J+7</p>
      <div className="mt-4 flex gap-2">
        <span className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-vert text-[13px] font-semibold text-nuit">
          <Check className="size-4" aria-hidden="true" /> Valider
        </span>
        <span className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full border border-trait text-[13px] font-semibold">
          <PenLine className="size-4" aria-hidden="true" /> Modifier
        </span>
      </div>
    </div>
  )
}
