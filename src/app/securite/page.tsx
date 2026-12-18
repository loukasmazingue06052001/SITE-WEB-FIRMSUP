import type { Metadata } from "next"
import { Eye, FileLock, History, Lock, MailX, PauseCircle, Server, ShieldCheck, UserCheck } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { EnTetePage, Section, TitreSection } from "@/components/site/Section"

export const metadata: Metadata = {
  title: "Sécurité et données : l'IA propose, votre équipe décide",
  description:
    "Instance isolée par client, données hébergées en Europe, validation humaine de tout envoi, outils en lecture seule, journal de chaque action, données exportables : comment Firms'up protège vos données.",
  alternates: { canonical: "/securite" },
}

const POINTS = [
  { icone: UserCheck, titre: "Validation humaine", texte: "Rien d'irréversible ne part sans la validation d'un membre de votre équipe. Une proposition non validée sous 48 heures ouvrées expire : elle n'est jamais envoyée." },
  { icone: Lock, titre: "Une instance par client", texte: "Vos données ne sont jamais mélangées à celles d'une autre entreprise. Vos plans, vos prix et vos contacts restent les vôtres." },
  { icone: Server, titre: "Un hébergement en Europe", texte: "Vos données sont hébergées en Europe, sur des serveurs Hetzner. Le détail figure dans le dossier de sécurité remis à votre prestataire informatique." },
  { icone: Eye, titre: "Vos outils en lecture", texte: "Firms'up lit votre logiciel de gestion sans le modifier. Les factures restent émises par votre logiciel ; le cockpit les affiche en lecture seule." },
  { icone: History, titre: "Un journal de chaque action", texte: "Chaque proposition, chaque validation et chaque envoi sont notés : qui, quoi, quand. Vous savez toujours ce qui est parti et pourquoi." },
  { icone: MailX, titre: "Des envois mesurés", texte: "Envois en heures de bureau, au plus un message tous les 3 jours ouvrés par contact. Une réponse du client arrête la séquence. « Stop » vaut désinscription." },
  { icone: PauseCircle, titre: "Un arrêt à tout moment", texte: "Vous pouvez suspendre un assistant ou tous les envois quand vous le souhaitez. Pendant un litige, aucune relance automatique n'est faite." },
  { icone: FileLock, titre: "Vos données exportables", texte: "Vous pouvez exporter l'ensemble de vos données à tout moment. Si vous arrêtez, rien n'est à défaire dans vos outils." },
  { icone: ShieldCheck, titre: "Un dossier de sécurité", texte: "Nous vous remettons un dossier qui détaille les traitements, les accès et les sous-traitants, à transmettre à votre prestataire informatique." },
]

export default function PageSecurite() {
  return (
    <main>
      <EnTetePage
        surtitre="Sécurité et données"
        titre="L'IA propose. Votre équipe décide."
        intro="Confier ses devis, ses prix et ses clients à un logiciel demande de la confiance. Voici les règles qui encadrent les assistants, sans exception."
      />
      <Section>
        <ul className="apparait-serie grid gap-6 md:grid-cols-2">
          {POINTS.map((p) => (
            <li key={p.titre} className="flex gap-5 rounded-xl border border-trait bg-surface p-7 md:last:col-span-2">
              <p.icone className="size-7 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <h2 className="text-[20px] font-semibold">{p.titre}</h2>
                <p className="mt-2 text-[16px] leading-relaxed text-doux">{p.texte}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section className="border-t border-trait bg-surface">
        <TitreSection
          surtitre="Votre prestataire informatique"
          titre="Nous travaillons avec lui, pas à côté."
          intro="Nous lui présentons les accès demandés, toujours en lecture quand c'est possible, et le dossier de sécurité avant la mise en place."
        />
      </Section>
      <AppelFinal
        titre="Une question sur vos données ?"
        texte="Posez-la au premier échange. Nous vous remettons le dossier de sécurité avant toute mise en place. Le premier échange dure 30 minutes. Il est gratuit et sans engagement."
      />
    </main>
  )
}
