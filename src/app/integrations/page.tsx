import type { Metadata } from "next"
import { Check } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { Pastille } from "@/components/site/Outils"
import { EnTetePage, Section, TitreSection } from "@/components/site/Section"
import { OUTILS_GESTION, OUTILS_QUOTIDIEN } from "@/content/outils"

export const metadata: Metadata = {
  title: "Intégrations : ERP, logiciels de gestion, messagerie, CRM",
  description:
    "Firms'up se branche sur votre logiciel de gestion (Sage, EBP, Cegid, Odoo, Divalto…), votre messagerie et votre CRM, en lecture, sans rien modifier. Connexion directe ou par export.",
  alternates: { canonical: "/integrations" },
}

const MODES = [
  { titre: "Connexion directe", texte: "Quand votre outil le permet, les assistants lisent vos devis, commandes et factures en continu, par sa connexion officielle." },
  { titre: "Par export", texte: "Sinon, un export régulier de votre logiciel suffit. Nous l'automatisons quand c'est possible." },
  { titre: "Votre messagerie", texte: "Les assistants lisent les e-mails utiles et préparent les réponses. Les messages validés partent de votre adresse, dans votre ton." },
]

export default function PageIntegrations() {
  return (
    <main>
      <EnTetePage
        surtitre="Intégrations"
        titre="Branché sur vos outils, sans les changer."
        intro="Firms'up lit votre logiciel de gestion, votre messagerie et votre CRM. Il ne les modifie pas : vos outils restent en place, vos équipes gardent leurs habitudes."
      />
      <Section>
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {MODES.map((m) => (
            <div key={m.titre} className="border-t border-encre/80 pt-6">
              <h2 className="text-[20px] font-semibold">{m.titre}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-doux">{m.texte}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section className="border-t border-trait bg-surface">
        <TitreSection surtitre="Logiciels de gestion et de facturation" titre="Votre logiciel de gestion." />
        <ul className="mt-10 flex flex-wrap gap-3">
          {OUTILS_GESTION.map((o) => (
            <li key={o.nom} className="flex items-center gap-2.5 rounded-full border border-trait bg-fond py-1.5 pl-1.5 pr-4 text-[14.5px] font-medium">
              <Pastille outil={o} />
              {o.nom}
            </li>
          ))}
        </ul>
        <div className="mt-16"><TitreSection surtitre="Messagerie, agenda, CRM et outils du quotidien" titre="Vos outils de tous les jours." /></div>
        <ul className="mt-10 flex flex-wrap gap-3">
          {OUTILS_QUOTIDIEN.map((o) => (
            <li key={o.nom} className="flex items-center gap-2.5 rounded-full border border-trait bg-fond py-1.5 pl-1.5 pr-4 text-[14.5px] font-medium">
              <Pastille outil={o} />
              {o.nom}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[13.5px] leading-relaxed text-doux">
          Votre outil n&apos;est pas dans la liste ? Nous le vérifions au diagnostic. Les marques citées appartiennent à leurs propriétaires et sont
          mentionnées à titre de compatibilité.
        </p>
      </Section>
      <Section className="border-t border-trait">
        <TitreSection surtitre="Ce qui ne change pas" titre="Vos outils restent les vôtres." />
        <ul className="mt-10 grid gap-4 text-[16px] sm:grid-cols-2">
          {[
            "Aucune donnée modifiée dans votre logiciel de gestion",
            "Les factures restent émises par votre logiciel",
            "Vos licences restent à votre nom",
            "Rebranchement offert si vous changez de logiciel de gestion dans les 24 mois",
          ].map((t) => (
            <li key={t} className="flex gap-3">
              <Check className="mt-1 size-4 shrink-0 text-succes" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </Section>
      <AppelFinal />
    </main>
  )
}
