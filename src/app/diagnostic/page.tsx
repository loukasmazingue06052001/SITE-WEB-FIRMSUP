import type { Metadata } from "next"
import { Check } from "lucide-react"
import { Formulaire } from "@/components/site/Formulaire"

export const metadata: Metadata = {
  title: "Réserver un diagnostic de vos process commerciaux",
  alternates: { canonical: "/diagnostic" },
  description:
    "Un premier échange gratuit de 30 minutes pour vérifier que le diagnostic « Devis perdus » vous sera utile. Sans engagement.",
}

const ETAPES = [
  ["Un premier échange de 30 minutes", "Gratuit et sans engagement. Nous vérifions ensemble que votre volume de devis justifie un diagnostic. Si ce n'est pas le cas, nous vous le disons."],
  ["Le diagnostic « Devis perdus »", "2 heures d'entretien et l'analyse de vos exports. 2 000 € HT, déduits de la mise en place si vous signez sous 15 jours."],
  ["Votre rapport sous 5 jours ouvrés", "Cinq pages chiffrées : ce que vos devis sans suite, vos clients dormants et vos retards de paiement vous coûtent. Il vous appartient."],
]

export default function PageDiagnostic() {
  return (
    <main>
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 pb-24 pt-14 md:px-8 md:pt-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="entree">
          <p className="surtitre">Diagnostic</p>
          <h1 className="mt-3 text-[clamp(34px,4.4vw,50px)] font-semibold">Combien de vos devis dorment en ce moment ?</h1>
          <p className="mt-5 text-[18px] leading-relaxed text-doux">
            Commencez par un échange de 30 minutes. Vous saurez si le diagnostic vaut la peine pour votre entreprise, avant de dépenser un euro.
          </p>
          <ol className="mt-10 space-y-7">
            {ETAPES.map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="chiffres flex size-8 shrink-0 items-center justify-center rounded-full border border-trait font-titre text-[15px] font-semibold">{i + 1}</span>
                <div>
                  <h2 className="text-[18px] font-semibold">{t}</h2>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-doux">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 flex gap-2.5 border-t border-trait pt-6 text-[15px] text-doux">
            <Check className="mt-0.5 size-4 shrink-0 text-succes" aria-hidden="true" />
            Le diagnostic s&apos;adresse aux PME qui vendent sur devis, quel que soit leur métier.
          </p>
        </div>
        <div className="entree entree-2">
          <Formulaire type="diagnostic" />
        </div>
      </div>
    </main>
  )
}
