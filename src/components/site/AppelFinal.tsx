import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Bouton } from "./Bouton"

export function AppelFinal({
  titre = "Combien de vos devis dorment en ce moment ?",
  texte = "Le diagnostic vous le dit, chiffres à l'appui, avec ce qu'ils vous coûtent chaque mois. Le premier échange dure 30 minutes. Il est gratuit et sans engagement.",
  liens = false,
}: { titre?: string; texte?: string; liens?: boolean }) {
  return (
    <section className="bg-nuit text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-5 py-16 md:flex-row md:items-center md:justify-between md:px-8 md:py-20">
        <div className="max-w-[640px]">
          <h2 className="text-[clamp(26px,3.2vw,38px)] font-semibold">{titre}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-white/70">{texte}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-4">
          <Bouton href="/diagnostic" variante="clair" fleche>
            Réserver un diagnostic
          </Bouton>
          {liens && (
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold text-white/85">
              <Link href="/rentabilite" className="inline-flex items-center gap-1.5 hover:text-white hover:underline">
                Calculer mon gain <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/#demo" className="inline-flex items-center gap-1.5 hover:text-white hover:underline">
                Essayer la démo <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
