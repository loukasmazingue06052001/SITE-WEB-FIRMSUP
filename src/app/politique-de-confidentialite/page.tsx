import type { Metadata } from "next"
import LegalPage from "@/components/LegalPage"

export const metadata: Metadata = {
  title: "Politique de confidentialité - Firmsup",
  description: "Comment Firmsup collecte, utilise et protège vos données personnelles. RGPD, hébergement européen, vos droits.",
}

export default function PolitiqueConfidentialitePage() {
  return (
    <LegalPage
      eyebrow="Légal"
      title="Politique de confidentialité"
      updated="18 juillet 2026"
      intro="Chez Firmsup, la règle est simple : vos données restent vos données. Elles sont hébergées en Europe, ne sont jamais revendues et ne servent qu'à ce pour quoi vous nous les avez confiées. Cette page détaille ce qu'on collecte, pourquoi, et vos droits."
      sections={[
        {
          heading: "Responsable de traitement",
          paragraphs: [
            "Le responsable du traitement des données collectées sur le site firmsup.io est Firmsup, [forme juridique et adresse - À compléter]. Contact : firmsupfrance@gmail.com.",
            "Dans le cadre des prestations fournies à ses clients, Firmsup agit en qualité de sous-traitant au sens du RGPD : le client reste responsable de traitement de ses propres données. Un accord de traitement des données (DPA) est signé au démarrage de chaque mission.",
          ],
        },
        {
          heading: "Données collectées",
          paragraphs: [
            "Nous collectons uniquement les données que vous nous transmettez volontairement via les formulaires du Site :",
          ],
          list: [
            "Demande d'audit : nom, entreprise, email professionnel, téléphone (facultatif), taille de l'entreprise, outils utilisés, description de votre demande.",
            "Formulaire de contact : nom, email, sujet, message.",
          ],
        },
        {
          heading: "Finalités et bases légales",
          paragraphs: [
            "Ces données servent exclusivement à :",
          ],
          list: [
            "répondre à votre demande d'audit ou de contact et préparer l'échange (mesures précontractuelles, art. 6.1.b RGPD) ;",
            "assurer le suivi de la relation commerciale si vous devenez client (exécution du contrat) ;",
            "répondre à nos obligations légales le cas échéant.",
          ],
        },
        {
          heading: "Ce que nous ne faisons pas",
          paragraphs: [
            "Nous ne revendons pas vos données. Nous ne les louons pas. Nous ne les utilisons pas pour de la publicité. Elles ne transitent pas par des serveurs situés hors de l'Union européenne et ne font l'objet d'aucun transfert hors UE.",
          ],
        },
        {
          heading: "Durées de conservation",
          paragraphs: [
            "Les données issues d'une demande d'audit ou de contact sont conservées 3 ans à compter du dernier échange, puis supprimées. Pour les clients, les durées sont définies contractuellement dans le DPA, avec vous.",
          ],
        },
        {
          heading: "Destinataires et sous-traitants",
          paragraphs: [
            "Les données sont accessibles aux seules personnes habilitées de Firmsup. Elles peuvent transiter par nos prestataires techniques strictement nécessaires au service : hébergeur du Site ([À compléter]) et, pour la prise de rendez-vous, l'outil de planification Calendly. Chaque prestataire est soumis à des engagements de confidentialité et de conformité RGPD.",
            "Sur demande, nous vous fournissons la liste précise des outils utilisés et leur localisation d'hébergement.",
          ],
        },
        {
          heading: "Cookies",
          paragraphs: [
            "Le Site n'utilise pas de cookies publicitaires ni de traceurs tiers à des fins de suivi. Seuls des cookies strictement nécessaires au fonctionnement technique peuvent être déposés ; ils sont exemptés de consentement. Si des outils de mesure d'audience étaient ajoutés à l'avenir, cette politique serait mise à jour et votre consentement recueilli au préalable.",
          ],
        },
        {
          heading: "Vos droits",
          paragraphs: [
            "Conformément au RGPD et à la loi Informatique et Libertés, vous disposez des droits suivants sur vos données :",
          ],
          list: [
            "droit d'accès, de rectification et d'effacement ;",
            "droit à la limitation du traitement et droit d'opposition ;",
            "droit à la portabilité ;",
            "droit de définir des directives sur le sort de vos données après votre décès.",
          ],
        },
        {
          heading: "Exercer vos droits",
          paragraphs: [
            "Pour exercer ces droits, écrivez-nous à firmsupfrance@gmail.com en précisant votre demande. Nous répondons sous un mois au plus tard. Si vous estimez, après nous avoir contactés, que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (cnil.fr).",
          ],
        },
      ]}
    />
  )
}
