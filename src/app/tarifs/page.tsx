import type { Metadata } from "next"
import { Check, ShieldCheck } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { Bouton } from "@/components/site/Bouton"
import { Faq } from "@/components/site/Faq"
import { EnTetePage, Section, TitreSection } from "@/components/site/Section"
import { FAQ } from "@/content/faq"
import { GARANTIES, PARCOURS } from "@/content/offre"

export const metadata: Metadata = {
  title: "Tarifs et questions fréquentes",
  description:
    "Diagnostic à 2 000 € HT, pilote de 90 jours à partir de 3 900 € HT, programme complet à partir de 790 € HT par mois. Grille complète, garanties et réponses aux questions.",
}

const GRILLE = [
  { taille: "20 à 49 salariés", pilote: "3 900 €", miseEnPlace: "10 000 €", mensuel: "790 €", annee1: "19 480 €" },
  { taille: "50 à 99 salariés", pilote: "4 900 €", miseEnPlace: "12 500 €", mensuel: "1 090 €", annee1: "25 580 €", repere: true },
  { taille: "100 à 200 salariés", pilote: "6 900 €", miseEnPlace: "15 000 €", mensuel: "1 400 €", annee1: "31 800 €" },
]

const INCLUS = [
  {
    titre: "Dans le pilote de 90 jours",
    items: [
      "Léa, relance des devis à J+3, J+7 et J+14",
      "Max, clients dormants et alerte de baisse",
      "Le cockpit : Ma journée, Valider, Affaires",
      "Premiers résultats 7 jours après vos exports",
      "3 revues de résultats",
      "Rapport final avec groupe témoin",
    ],
  },
  {
    titre: "Dans le programme complet",
    items: [
      "Les 11 assistants, reliés par un tri unique des e-mails",
      "Le cockpit sur ordinateur et sur téléphone, le bureau live",
      "L'onglet Apport de valeur",
      "Les modules de gestion, activables selon vos besoins",
      "La formation de votre équipe, par rôle",
      "Une revue de valeur chaque trimestre",
      "Assistance sous 4 heures ouvrées, 1 heure si un envoi est bloqué",
      "Rebranchement offert si vous changez de logiciel de gestion dans les 24 mois",
    ],
  },
]

export default function PageTarifs() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.flatMap((t) => t.questions).map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: { "@type": "Answer", text: x.r },
    })),
  }

  return (
    <main>
      <EnTetePage
        surtitre="Tarifs"
        titre="Des prix affichés, un engagement progressif."
        intro="Vous commencez par mesurer, puis par essayer. Le prix de chaque étape est déduit de la suivante. Tous les prix sont indiqués hors taxes."
      />

      <Section>
        <TitreSection surtitre="Le parcours" titre="Trois étapes, dans cet ordre." />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-xl border border-trait bg-trait md:grid-cols-3">
          {PARCOURS.map((e, i) => (
            <li key={e.titre} className="flex flex-col bg-surface p-7">
              <p className="text-[14px] font-semibold text-doux">Étape {i + 1}</p>
              <h3 className="mt-2 text-[22px] font-semibold">{e.titre}</h3>
              <p className="chiffres mt-4 font-titre text-[30px] font-semibold text-accent">
                {["2 000 €", "dès 3 900 €", "dès 790 € / mois"][i]}
              </p>
              <p className="mt-1 text-[14px] text-doux">
                {[
                  "Déduit de la mise en place si vous signez sous 15 jours",
                  "Déduit de la mise en place si vous poursuivez",
                  "Après une mise en place, selon votre taille",
                ][i]}
              </p>
              <p className="mt-5 text-[15px] leading-relaxed text-doux">{e.texte}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="border-t border-trait bg-surface">
        <TitreSection
          surtitre="La grille complète"
          titre="Le prix dépend de la taille de votre entreprise."
          intro="Le diagnostic est au même prix pour tous : 2 000 € HT."
        />

        {/* Tableau sur ordinateur */}
        <div className="apparait mt-12 hidden overflow-hidden rounded-xl border border-trait md:block">
          <table className="chiffres w-full text-left text-[16px]">
            <thead className="bg-surface-2 text-[14px] text-doux">
              <tr>
                <th scope="col" className="px-6 py-4 font-semibold">Taille de l&apos;entreprise</th>
                <th scope="col" className="px-6 py-4 text-right font-semibold">Pilote 90 jours</th>
                <th scope="col" className="px-6 py-4 text-right font-semibold">Mise en place complète</th>
                <th scope="col" className="px-6 py-4 text-right font-semibold">Abonnement mensuel</th>
                <th scope="col" className="px-6 py-4 text-right font-semibold">Total de la 1re année</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-trait">
              {GRILLE.map((g) => (
                <tr key={g.taille} className="bg-fond">
                  <th scope="row" className="px-6 py-5 font-semibold">{g.taille}</th>
                  <td className="px-6 py-5 text-right">{g.pilote}</td>
                  <td className="px-6 py-5 text-right">{g.miseEnPlace}</td>
                  <td className="px-6 py-5 text-right">{g.mensuel}</td>
                  <td className="px-6 py-5 text-right font-titre text-[19px] font-semibold">{g.annee1}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Cartes sur téléphone */}
        <div className="mt-10 space-y-4 md:hidden">
          {GRILLE.map((g) => (
            <div key={g.taille} className="apparait carte-vive chiffres rounded-xl border border-trait bg-fond p-6">
              <h3 className="text-[19px] font-semibold">{g.taille}</h3>
              <dl className="mt-4 divide-y divide-trait text-[15px]">
                {[
                  ["Pilote 90 jours", g.pilote],
                  ["Mise en place complète", g.miseEnPlace],
                  ["Abonnement mensuel", g.mensuel],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-doux">{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
                <div className="flex items-baseline justify-between gap-4 pt-3">
                  <dt className="font-semibold">Total de la 1re année</dt>
                  <dd className="font-titre text-[21px] font-semibold text-accent">{g.annee1}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        <ul className="mt-8 space-y-2 text-[14px] leading-relaxed text-doux">
          <li>Prix hors taxes. Le total de la première année comprend la mise en place complète et 12 mois d&apos;abonnement, hors diagnostic.</li>
          <li>Le prix du pilote est déduit de la mise en place si vous poursuivez. Celui du diagnostic l&apos;est si vous signez sous 15 jours.</li>
          <li>Notre règle : vous gardez au moins trois fois ce que vous payez, vérifié au diagnostic sur vos chiffres. Sinon, nous proposons seulement le pilote.</li>
        </ul>
      </Section>

      <Section className="border-t border-trait">
        <TitreSection surtitre="Ce qui est inclus" titre="Tout est réalisé pour vous." />
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          {INCLUS.map((c) => (
            <div key={c.titre} className="apparait border-t border-encre/80 pt-6">
              <h3 className="text-[20px] font-semibold">{c.titre}</h3>
              <ul className="mt-5 space-y-3 text-[16px]">
                {c.items.map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check className="mt-1 size-4 shrink-0 text-succes" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-[760px] text-[15px] leading-relaxed text-doux">
          Vos licences de logiciel de gestion et de messagerie restent à votre nom et ne sont pas facturées par Firmsup. Les factures restent
          émises par votre logiciel de gestion : le cockpit les affiche en lecture seule.
        </p>
      </Section>

      <Section id="garanties" className="border-t border-trait bg-surface">
        <TitreSection surtitre="Nos garanties" titre="Le risque est de notre côté." />
        <div className="apparait-serie mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {GARANTIES.map((g) => (
            <div key={g.titre} className="apparait">
              <ShieldCheck className="size-7 text-succes" aria-hidden="true" />
              <h3 className="mt-4 text-[20px] font-semibold">{g.titre}</h3>
              <p className="mt-3 text-[16px] leading-relaxed">{g.texte}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-doux">{g.condition}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="questions" className="border-t border-trait">
        <TitreSection
          surtitre="Questions fréquentes"
          titre="Les objections que nous entendons, et nos réponses."
          intro="Si la vôtre n'y figure pas, posez-la pendant le premier échange."
        />
        <div className="mt-14">
          <Faq />
        </div>
        <div className="mt-14 flex flex-col items-start gap-4 rounded-xl border border-trait bg-surface p-7 md:flex-row md:items-center md:justify-between">
          <p className="text-[17px] font-medium">Une autre question ?</p>
          <Bouton href="/contact" variante="contour">Nous écrire</Bouton>
        </div>
      </Section>

      <AppelFinal />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  )
}
