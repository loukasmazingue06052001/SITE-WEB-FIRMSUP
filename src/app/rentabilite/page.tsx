import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { Calculateur } from "@/components/site/Calculateur"
import { GrilleLumiere } from "@/components/site/GrilleLumiere"
import { EnTetePage, Section, TitreSection } from "@/components/site/Section"
import { POSTES, SEMAINES_PAR_AN, formatEuros, formatHeures } from "@/content/postes"

export const metadata: Metadata = {
  title: "Rentabilité : ce que Firms'up rapporte à une PME",
  description:
    "Temps rendu par poste, marge des devis signés en plus, trésorerie libérée : comment nous calculons ce que Firms'up rapporte, et la règle des trois fois le prix.",
  alternates: { canonical: "/rentabilite" },
}

const SOURCES = [
  {
    titre: "Le temps rendu",
    texte: "Les heures que les assistants reprennent à chaque poste, multipliées par le coût horaire chargé du poste. C'est le gain le plus rapide à constater.",
    mesure: "Mesuré par le journal des actions, poste par poste.",
  },
  {
    titre: "La marge récupérée",
    texte: "La marge des devis signés après une relance et des commandes de clients réactivés, comparée au groupe témoin. Nous comptons la marge, jamais le chiffre d'affaires.",
    mesure: "Mesurée face au groupe témoin pendant 90 jours.",
  },
  {
    titre: "La trésorerie libérée",
    texte: "Les factures payées plus tôt grâce aux rappels avant échéance et aux relances suivies. Elle est affichée à part et jamais additionnée aux deux autres.",
    mesure: "Mesurée sur le délai moyen de paiement, avant et après.",
  },
]

export default function PageRentabilite() {
  return (
    <main>
      <EnTetePage
        surtitre="Rentabilité"
        titre="Ce que Firms'up rapporte, et comment nous le comptons."
        intro="Un logiciel se juge à ce qu'il rend. Nous comptons trois gains, séparément, avec une règle simple : vous devez garder au moins trois fois ce que vous payez. Sinon, nous vous proposons un pack plus léger, ou rien."
      />

      <Section>
        <TitreSection surtitre="Votre calcul" titre="Le temps rendu dans votre entreprise." intro="Réglez vos effectifs, le résultat se met à jour aussitôt et reste sous vos yeux pendant la lecture." />
        <div className="mt-12">
          <Calculateur
            suite={
              <>
                <div className="mt-6">
                  <TitreSection surtitre="La base de calcul" titre="Poste par poste, le scénario moyen." intro="PME de 20 à 50 salariés, 45 semaines travaillées par an, temps de validation déduit." />
                  <div className="mt-8 overflow-x-auto rounded-xl border border-trait">
                    <table className="chiffres w-full min-w-[600px] text-left text-[14.5px]">
                      <thead className="bg-surface-2 text-[13.5px] text-doux">
                        <tr>
                          <th scope="col" className="px-4 py-3.5 font-semibold">Poste</th>
                          <th scope="col" className="px-4 py-3.5 text-right font-semibold">Heures par semaine</th>
                          <th scope="col" className="px-4 py-3.5 text-right font-semibold">Fourchette</th>
                          <th scope="col" className="px-4 py-3.5 text-right font-semibold">Coût horaire chargé</th>
                          <th scope="col" className="px-4 py-3.5 text-right font-semibold">Valeur par an et par personne</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-trait">
                        {POSTES.map((p) => (
                          <tr key={p.slug} className="bg-fond">
                            <th scope="row" className="px-4 py-3.5 font-medium">
                              <Link href={`/postes/${p.slug}`} className="hover:text-accent-encre hover:underline">{p.nom}</Link>
                            </th>
                            <td className="px-4 py-3.5 text-right">{formatHeures(p.parSemaine)} h</td>
                            <td className="px-4 py-3.5 text-right text-doux">{p.fourchette}</td>
                            <td className="px-4 py-3.5 text-right">{p.coutHoraire} €</td>
                            <td className="px-4 py-3.5 text-right font-semibold">{formatEuros(p.parSemaine * SEMAINES_PAR_AN * p.coutHoraire)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-4 text-[13.5px] text-doux">Calcul issu de notre modèle, ajusté à vos chiffres au diagnostic, puis mesuré sur vos résultats réels.</p>
                </div>

                <div className="mt-16">
                  <TitreSection surtitre="Trois gains, comptés à part" titre="Des gains mesurés, un par un." />
                  <GrilleLumiere className="mt-8 grid gap-4">
                    {SOURCES.map((s, i) => (
                      <article key={s.titre} className="carte-lumiere flex gap-5 p-6">
                        <span className="chiffres font-titre text-[28px] font-semibold leading-none text-accent">0{i + 1}</span>
                        <div>
                          <h3 className="text-[20px] font-semibold">{s.titre}</h3>
                          <p className="mt-2 text-[16px] leading-relaxed text-doux">{s.texte}</p>
                          <p className="mt-3 text-[14px] font-medium text-succes">{s.mesure}</p>
                        </div>
                      </article>
                    ))}
                  </GrilleLumiere>
                  <Link href="/tarifs" className="mt-8 inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent-encre hover:underline">
                    Comparer avec les tarifs <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </>
            }
          />
        </div>
      </Section>

      <AppelFinal
        titre="Faisons le calcul avec vos chiffres."
        texte="Le diagnostic refait ce calcul avec vos volumes, vos marges et vos coûts. Le premier échange dure 30 minutes. Il est gratuit et sans engagement."
      />
    </main>
  )
}
