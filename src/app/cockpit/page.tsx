import Image from "next/image"
import type { Metadata } from "next"
import { Bell, Check, Database, KeyRound, Lock, Mail, Smartphone } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { CarteValider } from "@/components/site/CarteValider"
import { EnTetePage, Section } from "@/components/site/Section"
import bureau3d from "../../../public/cockpit/bureau-3d.webp"
import apportValeur from "../../../public/cockpit/apport-de-valeur.webp"
import menuAffaires from "../../../public/cockpit/menu-affaires.webp"

export const metadata: Metadata = {
  title: "Le cockpit : un écran pour valider le travail des assistants",
  alternates: { canonical: "/cockpit" },
  description:
    "Ma journée, Valider, Affaires, Apport de valeur : le cockpit Firms'up réunit tout ce que préparent les assistants, sur ordinateur et sur téléphone.",
}

const MA_JOURNEE = [
  { qui: "lea", texte: "4 relances de devis à valider", detail: "dont D-1187, Hydrau Concept, 23 600 €" },
  { qui: "max", texte: "2 clients dormants à rappeler", detail: "Plastinord, 14 mois sans commande" },
  { qui: "victor", texte: "1 facture en retard", detail: "F-3302, Dupont Usinage, 8 400 €" },
  { qui: "jules", texte: "Brief prêt pour demain 10 h", detail: "Rendez-vous Hydrau Concept" },
]

function Bloc({
  titre,
  texte,
  points,
  visuel,
  inverse = false,
}: {
  titre: string
  texte: string
  points: string[]
  visuel: React.ReactNode
  inverse?: boolean
}) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <div className={inverse ? "lg:order-2" : ""}>
        <h2 className="text-[clamp(26px,3vw,36px)] font-semibold">{titre}</h2>
        <p className="mt-4 text-[17px] leading-relaxed text-doux">{texte}</p>
        <ul className="mt-6 space-y-2.5 text-[15px]">
          {points.map((p) => (
            <li key={p} className="flex gap-2.5">
              <Check className="mt-1 size-4 shrink-0 text-succes" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="apparait">{visuel}</div>
    </div>
  )
}

export default function PageCockpit() {
  return (
    <main>
      <EnTetePage
        surtitre="Le cockpit"
        titre="Un seul écran pour décider. Le reste est préparé."
        intro="Tout ce que préparent les assistants arrive au même endroit, classé en quatre onglets. Votre équipe valide, appelle et suit ses affaires, sans changer d'outil métier."
      >
        <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border border-trait bg-trait sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Ma journée", "Les priorités du matin"],
            ["Valider", "Les messages prêts à partir"],
            ["Affaires", "Du premier contact à la facture"],
            ["Apport de valeur", "Le temps et l'argent gagnés"],
          ].map(([t, d], i) => (
            <li key={t} className="bg-surface p-5">
              <p className="text-[13px] font-semibold text-doux">Onglet {i + 1}</p>
              <p className="mt-1 text-[18px] font-semibold">{t}</p>
              <p className="mt-1 text-[14px] text-doux">{d}</p>
            </li>
          ))}
        </ul>
      </EnTetePage>

      <Section>
        <Bloc
          titre="Ma journée"
          texte="Chaque matin, Alex trie le courrier et prépare la liste de chacun : ce qu'il faut valider, qui appeler, ce qui est en retard. Votre journée commence par l'essentiel."
          points={["Une liste par personne, selon son rôle", "Les appels à passer, avec le contexte du client", "La synthèse de la semaine chaque lundi"]}
          visuel={
            <div className="apparait carte-vive ombre rounded-xl border border-trait bg-surface p-6">
              <div className="flex items-center gap-3">
                <Image src="/assistants/alex.webp" alt="" width={40} height={40} className="rounded-full" />
                <div className="leading-tight">
                  <p className="font-semibold">Bonjour Marc.</p>
                  <p className="text-[13px] text-doux">Mardi 8 décembre, préparé par Alex à 7 h 30</p>
                </div>
              </div>
              <ul className="mt-5 divide-y divide-trait border-t border-trait">
                {MA_JOURNEE.map((l) => (
                  <li key={l.texte} className="flex items-center gap-3 py-3.5">
                    <Image src={`/assistants/${l.qui}.webp`} alt="" width={30} height={30} className="rounded-full" />
                    <div className="min-w-0 flex-1 leading-tight">
                      <p className="text-[15px] font-medium">{l.texte}</p>
                      <p className="truncate text-[13px] text-doux">{l.detail}</p>
                    </div>
                    <span className="text-[13px] font-semibold text-accent-encre">Ouvrir</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[12px] text-doux">Exemple, données fictives</p>
            </div>
          }
        />
      </Section>

      <Section className="border-t border-trait bg-surface">
        <Bloc
          inverse
          titre="Valider"
          texte="Chaque message préparé par un assistant attend ici votre accord : relance de devis, reprise de contact, rappel de facture. Vous validez, modifiez ou rejetez en un clic."
          points={["Le message complet, avec le dossier du client", "Une proposition non validée sous 48 heures ouvrées n'est jamais envoyée", "Vos corrections affinent le ton des messages suivants"]}
          visuel={
            <div className="rounded-xl bg-surface-2 p-6 md:p-10">
              <CarteValider className="mx-auto max-w-[420px]" />
            </div>
          }
        />
      </Section>

      <Section className="border-t border-trait">
        <Bloc
          titre="Affaires"
          texte="Demandes, devis, clients, documents et suivi de fabrication : chaque affaire se lit d'un coup d'œil, du premier contact à la facture. Chaque rubrique indique l'assistant qui s'en charge."
          points={["Ventes, production et après-vente au même endroit", "Factures en lecture seule : votre logiciel de gestion reste la référence", "Recherche instantanée d'une affaire, d'un client ou d'un devis"]}
          visuel={
            <div className="zoom-defile ombre overflow-hidden rounded-xl border border-trait">
              <Image src={menuAffaires} alt="Le menu Affaires du cockpit, organisé en ventes, production et après-vente" placeholder="blur" sizes="(min-width: 1024px) 640px, 100vw" className="h-auto w-full" />
            </div>
          }
        />
      </Section>

      <Section className="border-t border-trait bg-surface">
        <Bloc
          inverse
          titre="Apport de valeur"
          texte="Ce que l'équipe vous rapporte, assistant par assistant : la marge récupérée sur les devis, les clients réactivés et les factures, et le temps rendu à vos salariés, valorisé au coût de chaque poste."
          points={["Marge récupérée et temps gagné, séparés", "Trésorerie libérée affichée à part, jamais additionnée", "Le même calcul que celui du rapport des 90 jours"]}
          visuel={
            <div className="zoom-defile ombre overflow-hidden rounded-xl border border-trait">
              <Image src={apportValeur} alt="L'onglet Apport de valeur : total gagné, temps libéré et détail par assistant" placeholder="blur" sizes="(min-width: 1024px) 640px, 100vw" className="h-auto w-full" />
            </div>
          }
        />
      </Section>

      <section className="bg-nuit text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
          <div className="max-w-[700px]">
            <p className="text-[15px] font-semibold text-vert">Le bureau live</p>
            <h2 className="mt-3 text-[clamp(26px,3.2vw,38px)] font-semibold">Votre entreprise, vue d&apos;en haut.</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-white/70">
              Une vue 3D de vos locaux : qui est présent, quelles salles sont occupées, quelles affaires avancent.
              Un clic sur une zone ouvre son détail. Un bouton bascule vers le back-office.
            </p>
          </div>
          <div className="zoom-defile mt-12 overflow-hidden rounded-xl border border-white/10">
            <Image src={bureau3d} alt="Le bureau live : vue 3D du siège et de l'atelier de Forgeval Industrie" placeholder="blur" sizes="(min-width: 1200px) 1136px, 100vw" className="h-auto w-full" />
          </div>
          <p className="mt-4 text-[13px] text-white/50">Démonstration Forgeval Industrie, données fictives.</p>
        </div>
      </section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-[clamp(26px,3vw,36px)] font-semibold">Sur téléphone aussi.</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-doux">
              Le cockpit s&apos;adapte au téléphone. Vos commerciaux valident une relance entre deux rendez-vous et reçoivent leur brief la veille au soir.
            </p>
            <ul className="mt-8 space-y-5">
              {[
                { i: Smartphone, t: "Ma journée et Valider, pensés pour le pouce" },
                { i: Bell, t: "Une notification quand un message attend votre accord" },
                { i: Mail, t: "Les e-mails continuent de partir de votre messagerie habituelle" },
              ].map(({ i: Icone, t }) => (
                <li key={t} className="flex gap-4 text-[16px]">
                  <Icone className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[clamp(26px,3vw,36px)] font-semibold">Vos données restent les vôtres.</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-doux">
              Le cockpit lit votre logiciel de gestion et votre messagerie. Il n&apos;y écrit jamais et ne remplace aucun de vos outils.
            </p>
            <ul className="mt-8 space-y-5">
              {[
                { i: Lock, t: "Une instance isolée par client" },
                { i: KeyRound, t: "Connexion protégée par double authentification" },
                { i: Database, t: "Toutes vos données exportables à tout moment" },
              ].map(({ i: Icone, t }) => (
                <li key={t} className="flex gap-4 text-[16px]">
                  <Icone className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <AppelFinal titre="Voyez le cockpit avec vos propres affaires." texte="Au diagnostic, nous vous montrons le cockpit alimenté par un extrait de vos devis. Le premier échange dure 30 minutes. Il est gratuit et sans engagement." />
    </main>
  )
}
