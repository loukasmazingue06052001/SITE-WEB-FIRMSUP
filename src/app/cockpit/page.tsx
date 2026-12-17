import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Bell, Check, Database, KeyRound, Lock, Mail, Smartphone } from "lucide-react"
import { AppelFinal } from "@/components/site/AppelFinal"
import { ApportValeur } from "@/components/site/ApportValeur"
import { CockpitNavigateur } from "@/components/site/CockpitNavigateur"
import { FluxLecture } from "@/components/site/FluxLecture"
import { GrilleLumiere } from "@/components/site/GrilleLumiere"
import { LigneAnimee, ListeAnimee } from "@/components/site/ListeAnimee"
import { Loupe } from "@/components/site/Loupe"
import { TelephoneJournee } from "@/components/site/TelephoneJournee"
import { ValiderEssai } from "@/components/site/ValiderEssai"
import { VideoDialogue } from "@/components/site/VideoDialogue"
import { EnTetePage, Section } from "@/components/site/Section"
import bureau3d from "../../../public/cockpit/bureau-3d.webp"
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
        <CockpitNavigateur className="mt-12" />
      </EnTetePage>

      <Section>
        <Bloc
          titre="Ma journée"
          texte="Chaque matin, Alex trie le courrier et prépare la liste de chacun : ce qu'il faut valider, qui appeler, ce qui est en retard. Votre journée commence par l'essentiel."
          points={["Une liste par personne, selon son rôle", "Les appels à passer, avec le contexte du client", "La synthèse de la semaine chaque lundi"]}
          visuel={
            <div className="ombre rounded-[22px] border border-trait bg-surface p-6">
              <div className="flex items-center gap-3">
                <Image src="/assistants/alex.webp" alt="" width={40} height={40} className="rounded-full" />
                <div className="leading-tight">
                  <p className="font-semibold">Bonjour Marc.</p>
                  <p className="text-[13px] text-doux">Mardi 8 décembre, préparé par Alex à 7 h 30</p>
                </div>
              </div>
              <ListeAnimee className="mt-5 space-y-2.5">
                {MA_JOURNEE.map((l) => (
                  <LigneAnimee key={l.texte} className="flex items-center gap-3 rounded-2xl border border-trait bg-fond px-3.5 py-3">
                    <Image src={`/assistants/${l.qui}.webp`} alt="" width={32} height={32} className="shrink-0 rounded-full" />
                    <div className="min-w-0 flex-1 leading-tight">
                      <p className="text-[15px] font-medium">{l.texte}</p>
                      <p className="truncate text-[13px] text-doux">{l.detail}</p>
                    </div>
                    <span className="shrink-0 text-[13px] font-semibold text-accent-encre">Ouvrir</span>
                  </LigneAnimee>
                ))}
              </ListeAnimee>
              <p className="mt-4 text-[12px] text-doux">Exemple, données de démonstration</p>
            </div>
          }
        />
      </Section>

      <Section className="border-t border-trait bg-surface">
        <Bloc
          inverse
          titre="Valider"
          texte="Chaque message préparé par un assistant attend ici votre accord : relance de devis, reprise de contact, rappel de facture. Vous validez, modifiez ou rejetez en un geste."
          points={["Le message complet, avec le dossier du client", "Une proposition non validée sous 48 heures ouvrées n'est jamais envoyée", "Vos corrections affinent le ton des messages suivants"]}
          visuel={
            <div className="rounded-[22px] bg-surface-2 p-4 sm:p-6 md:p-10">
              <ValiderEssai className="mx-auto max-w-[460px]" />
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
            <figure>
              <Loupe className="ombre rounded-[22px] border border-trait" zoom={1.8} rayon={104}>
                <Image src={menuAffaires} alt="Le menu Affaires du cockpit, organisé en ventes, production et après-vente" placeholder="blur" sizes="(min-width: 1024px) 640px, 100vw" className="h-auto w-full" />
              </Loupe>
              <figcaption className="mt-3 text-[13px] text-doux">
                <span className="max-md:hidden">Passez la souris sur la capture pour l&apos;agrandir. </span>Démonstration Forgeval Industrie, données de démonstration.
              </figcaption>
            </figure>
          }
        />
      </Section>

      <Section className="border-t border-trait bg-surface">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
          <div>
            <h2 className="text-[clamp(26px,3vw,36px)] font-semibold">Apport de valeur</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-doux">
              Ce que l&apos;équipe vous rapporte, assistant par assistant : la marge récupérée sur les devis, les clients réactivés et les factures, et le temps rendu à vos salariés, valorisé au coût de chaque poste.
            </p>
          </div>
          <ul className="space-y-2.5 text-[15px]">
            {["Marge récupérée et temps gagné, séparés", "Trésorerie libérée affichée à part, jamais additionnée", "Le même calcul que celui du rapport des 90 jours"].map((p) => (
              <li key={p} className="flex gap-2.5">
                <Check className="mt-1 size-4 shrink-0 text-succes" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-12">
          <ApportValeur />
        </div>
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
          <VideoDialogue className="mt-12" affiche={bureau3d} alt="Le bureau live : vue 3D du siège et de l'atelier de Forgeval Industrie" />
          <p className="mt-4 text-[13px] text-white/50">Cliquez pour lancer la visite guidée. Démonstration Forgeval Industrie, données de démonstration.</p>
        </div>
      </section>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-20">
          <div className="max-w-[560px]">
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
          <TelephoneJournee className="lg:mr-16" />
        </div>
      </Section>

      <Section className="border-t border-trait bg-surface">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 className="text-[clamp(26px,3vw,36px)] font-semibold">Vos données restent les vôtres.</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-doux">
              Le cockpit lit votre logiciel de gestion et votre messagerie. Il n&apos;y écrit jamais et ne remplace aucun de vos outils.
            </p>
            <Link href="/securite" className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent-encre hover:underline">
              Lire la page Sécurité <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <FluxLecture />
        </div>
        <GrilleLumiere className="mt-14 grid gap-4 md:grid-cols-3">
          {[
            { i: Lock, t: "Une instance isolée par client", d: "Vos données ne côtoient celles d'aucune autre entreprise." },
            { i: KeyRound, t: "Double authentification", d: "Chaque connexion au cockpit est protégée par un second facteur." },
            { i: Database, t: "Vos données exportables", d: "Toutes vos données restent exportables, à tout moment." },
          ].map(({ i: Icone, t, d }) => (
            <div key={t} className="carte-lumiere p-6">
              <Icone className="size-6 text-accent" aria-hidden="true" />
              <p className="mt-4 text-[17px] font-semibold">{t}</p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-doux">{d}</p>
            </div>
          ))}
        </GrilleLumiere>
      </Section>

      <AppelFinal liens titre="Voyez le cockpit avec vos propres affaires." texte="Au diagnostic, nous vous montrons le cockpit alimenté par un extrait de vos devis. Le premier échange dure 30 minutes. Il est gratuit et sans engagement." />
    </main>
  )
}
