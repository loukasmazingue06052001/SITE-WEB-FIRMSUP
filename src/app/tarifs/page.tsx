import type { Metadata } from "next"
import { BarChart3, Check, ClipboardCheck, PlugZap, ShieldCheck, X } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { Bouton } from "@/components/site/Bouton"
import { Faq } from "@/components/site/Faq"
import { GrilleLumiere } from "@/components/site/GrilleLumiere"
import { PacksTarifs } from "@/components/site/PacksTarifs"
import { TexteRevele } from "@/components/site/TexteRevele"
import { EnTetePage, Section, TitreSection } from "@/components/site/Section"
import { FAQ_CLES } from "@/content/faq"
import { GARANTIES, PARCOURS } from "@/content/offre"
import { Fragment } from "react"
import { GROUPES_COMPARAISON, PACKS } from "@/content/packs"

export const metadata: Metadata = {
  title: "Tarifs : prix par utilisateur, 3 packs",
  description:
    "Firms'up complet à 99 € HT par utilisateur et par mois à l'année, Commercial à 69 €, Relance à 39 €. Mise en place, garanties et réponses aux questions.",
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
    mainEntity: FAQ_CLES.map((x) => ({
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
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="surtitre">Pour situer le prix</p>
            <TexteRevele
              texte="Moins de 5 € par utilisateur et par jour ouvré."
              fort={["5", "€"]}
              className="mt-3 font-titre text-[clamp(34px,4.6vw,58px)] font-semibold leading-[1.08]"
            />
            <p className="mt-6 max-w-[560px] text-[18px] leading-relaxed text-doux">
              Le pack complet à 99 € par mois revient à moins de 5 € par jour ouvré. En face, un mi-temps d&apos;administration des ventes coûte
              environ 17 600 à 29 600 € par an, charges comprises (repère Hauts-de-France).
            </p>
          </div>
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
              {GROUPES_COMPARAISON.map((g) => (
                <Fragment key={g.titre}>
                  <tr className="bg-surface-2/60">
                    <th scope="colgroup" colSpan={4} className="px-5 pb-2.5 pt-5 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-doux">
                      {g.titre}
                    </th>
                  </tr>
                  {g.lignes.map((l) => (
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
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section className="border-t border-trait bg-surface">
        <TitreSection surtitre="Comment démarrer" titre="Trois étapes, dans cet ordre." />
        <ol className="parcours parcours-3 relative mt-12 grid gap-5 md:grid-cols-3">
          <span className="parcours-rail max-md:hidden" aria-hidden="true">
            <span className="parcours-impulsion" />
          </span>
          {PARCOURS.map((e, i) => {
            const Icone = [ClipboardCheck, PlugZap, BarChart3][i] ?? ClipboardCheck
            return (
              <li key={e.titre} className="relative z-10 flex flex-col items-center text-center">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-trait bg-fond text-accent shadow-[var(--ombre)]">
                  <Icone className="size-5" aria-hidden="true" />
                </span>
                <div className="apparait mt-5 flex w-full flex-1 flex-col rounded-[22px] border border-trait bg-fond p-6 text-left md:p-7">
                  <p className="text-[12px] font-semibold tracking-[0.08em] text-doux">ÉTAPE 0{i + 1}</p>
                  <h3 className="mt-2 text-[21px] font-semibold">{e.titre}</h3>
                  <p className="chiffres mt-4 font-titre text-[26px] font-semibold text-accent">{["2 000 €", "Selon le pack", "Inclus"][i]}</p>
                  <p className="mt-1 text-[14px] text-doux">
                    {["Déduit de la mise en place si vous signez sous 15 jours", "Complet à partir de 8 000 €, Commercial 6 000 €, Relance 3 900 €. Une seule fois", e.duree][i]}
                  </p>
                  <p className="mt-5 text-[15px] leading-relaxed text-doux">{e.texte}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </Section>

      <Section id="garanties" className="border-t border-trait">
        <TitreSection surtitre="Nos garanties" titre="Le risque est de notre côté." />
        <GrilleLumiere className="mt-12 grid gap-4 md:grid-cols-3">
          {GARANTIES.map((g, i) => (
            <article key={g.titre} className="carte-lumiere flex flex-col p-6 md:p-7">
              <div className="flex items-center justify-between">
                <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--succes)_14%,transparent)] text-succes">
                  <ShieldCheck className="size-5" aria-hidden="true" />
                </span>
                <span className="chiffres font-titre text-[14px] font-semibold text-doux">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-[20px] font-semibold">{g.titre}</h3>
              <p className="mb-5 mt-3 text-[16px] leading-relaxed">{g.texte}</p>
              <p className="mt-auto border-t border-dashed border-trait pt-4 text-[13.5px] leading-relaxed text-doux">{g.condition}</p>
            </article>
          ))}
        </GrilleLumiere>
      </Section>

      <Section id="questions" className="border-t border-trait">
        <TitreSection
          surtitre="Questions fréquentes"
          titre="Les questions qui reviennent le plus, et nos réponses."
          intro="Si la vôtre n'y figure pas, posez-la pendant le premier échange."
          centre
        />
        <div className="mt-12">
          <Faq questions={FAQ_CLES} />
        </div>
        <div className="mx-auto mt-8 flex max-w-[860px] flex-col items-start gap-4 rounded-xl border border-trait bg-surface p-7 md:flex-row md:items-center md:justify-between">
          <p className="text-[17px] font-medium">Une autre question ?</p>
          <Bouton href="/contact" variante="contour">Nous écrire</Bouton>
        </div>
      </Section>

      <AppelFinal liens />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offres) }} />
    </main>
  )
}
