import { CONTACT_EMAIL } from "@/lib/forms"

/* Gabarit commun des pages légales (mentions, conditions, confidentialité). Composant serveur, contenu statique. */

export interface LegalSection {
  heading: string
  paragraphs: string[]
  list?: string[]
}

interface LegalPageProps {
  eyebrow: string
  title: string
  updated: string
  intro?: string
  sections: LegalSection[]
}

export default function LegalPage({ eyebrow, title, updated, intro, sections }: LegalPageProps) {
  return (
    <main className="mx-auto max-w-[760px] px-5 pb-24 pt-14 md:px-8 md:pt-20">
      <p className="surtitre">{eyebrow}</p>
      <h1 className="mt-3 text-[clamp(32px,4vw,46px)] font-semibold">{title}</h1>
      <p className="mt-3 text-[14px] text-doux">Dernière mise à jour : {updated}</p>
      {intro && <p className="mt-6 text-[17px] leading-relaxed text-doux">{intro}</p>}

      <div className="mt-12 space-y-10 border-t border-trait pt-10">
        {sections.map((s, i) => (
          <section key={s.heading}>
            <h2 className="text-[21px] font-semibold">
              {i + 1}. {s.heading}
            </h2>
            {s.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className="mt-3 text-[16px] leading-relaxed text-doux">
                {p}
              </p>
            ))}
            {s.list && (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-doux">
                {s.list.map((item) => (
                  <li key={item.slice(0, 40)}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
      <p className="mt-12 border-t border-trait pt-6 text-[14px] text-doux">Pour toute question sur ce document : {CONTACT_EMAIL}</p>
    </main>
  )
}
