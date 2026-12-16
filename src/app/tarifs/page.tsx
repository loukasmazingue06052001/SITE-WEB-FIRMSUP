import type { Metadata } from "next"
import { Check, ShieldCheck, X } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { Bouton } from "@/components/site/Bouton"
import { Faq } from "@/components/site/Faq"
import { PacksTarifs } from "@/components/site/PacksTarifs"
import { EnTetePage, Section, TitreSection } from "@/components/site/Section"
import { FAQ } from "@/content/faq"
import { GARANTIES, PARCOURS } from "@/content/offre"
import { LIGNES_COMPARAISON, PACKS } from "@/content/packs"

export const metadata: Metadata = {
  title: "Tarifs : prix par utilisateur, 3 packs",
  description:
    "Firms'up complet à 149 € HT par utilisateur et par mois à l'année, Commercial à 99 €, Relance à 59 €. Mise en place, garanties et réponses aux questions.",
  alternates: { canonical: "/tarifs" },
}

export default function PageTarifs() {
  const offres = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Firms'up",
    description: "Onze assistants spécialisés et un cockpit pour le processus commercial des PME qui vendent sur devis.",
    brand: { "@type": "Brand", name: "Firms'up" },
    offers: PACKS.map((p) => ({
      "@type": "Offer",
      name: p.nom,
      price: p.annuel,
      priceCurrency: "EUR",
      url: "https://www.firmsup.fr/tarifs",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: p.annuel,
        priceCurrency: "EUR",
        valueAddedTaxIncluded: false,
        unitText: "utilisateur et par mois, facturé à l'année",
      },
    })),
  }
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
        titre="Un prix par utilisateur. Moins cher à l'année."
        intro="Trois packs selon ce que vous voulez confier aux assistants. Le plus complet est celui qui rend le plus d'heures à votre entreprise. Tous les prix sont hors taxes."
      />

      <Section>
        <PacksTarifs />
      </Section>

      <Section className="border-t border-trait bg-surface">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <TitreSection
            surtitre="Pour situer le prix"
            titre="Environ 7 € par utilisateur et par jour ouvré."
            intro="Le pack complet à 149 € par mois revient à environ 7 € par jour ouvré. En face, un mi-temps d'administration des ventes coûte environ 17 600 à 29 600 € par an, charges comprises (estimation Hauts-de-France)."
          />
          <ul className="apparait divide-y divide-trait rounded-xl border border-trait bg-fond">
            {[
              "Notre règle : vous gardez au moins trois fois ce que vous payez, vérifié au diagnostic sur vos chiffres.",
              "Sinon, nous vous proposons un pack plus léger, ou rien du tout.",
              "Vos licences de logiciel de gestion et de messagerie restent à votre nom et ne sont pas facturées par Firms'up.",
            ].map((t) => (
              <li key={t} className="flex gap-3 px-5 py-4 text-[15.5px] leading-relaxed">
                <Check className="mt-1 size-4 shrink-0 text-succes" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="border-t border-trait">
        <TitreSection surtitre="Comparer les packs" titre="Ce que contient chaque pack." />
        <div className="apparait mt-12 overflow-x-auto rounded-xl border border-trait">
          <table className="w-full min-w-[680px] text-left text-[15px]">
            <thead className="bg-surface-2 text-[14px]">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold text-doux">
                  <span className="sr-only">Élément</span>
                </th>
                {PACKS.map((p) => (
                  <th key={p.slug} scope="col" className={`px-5 py-4 font-semibold ${p.recommande ? "text-accent-encre" : ""}`}>
                    {p.nom}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-trait">
              {LIGNES_COMPARAISON.map((l) => (
                <tr key={l.label} className="bg-fond">
                  <th scope="row" className="px-5 py-3.5 font-medium">{l.label}</th>
                  {l.valeurs.map((v, i) => (
                    <td key={i} className={`px-5 py-3.5 ${i === 0 ? "bg-violet/[0.04]" : ""}`}>
                      {v === "Oui" ? (
                        <Check className="size-4 text-succes" aria-label="Oui" />
                      ) : v === "Non" ? (
                        <X className="size-4 text-doux/60" aria-label="Non" />
                      ) : (
                        <span className="chiffres">{v}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section className="border-t border-trait bg-surface">
        <TitreSection surtitre="Comment démarrer" titre="Trois étapes, dans cet ordre." />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-xl border border-trait bg-trait md:grid-cols-3">
          {PARCOURS.map((e, i) => (
            <li key={e.titre} className="flex flex-col bg-fond p-7">
              <p className="text-[14px] font-semibold text-doux">Étape {i + 1}</p>
              <h3 className="mt-2 text-[22px] font-semibold">{e.titre}</h3>
              <p className="chiffres mt-4 font-titre text-[26px] font-semibold text-accent">
                {["2 000 €", "Selon le pack", "Inclus"][i]}
              </p>
              <p className="mt-1 text-[14px] text-doux">
                {[
                  "Déduit de la mise en place si vous signez sous 15 jours",
                  "10 000 €, 6 000 € ou 3 900 €, une seule fois",
                  e.duree,
                ][i]}
              </p>
              <p className="mt-5 text-[15px] leading-relaxed text-doux">{e.texte}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="garanties" className="border-t border-trait">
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offres) }} />
    </main>
  )
}
