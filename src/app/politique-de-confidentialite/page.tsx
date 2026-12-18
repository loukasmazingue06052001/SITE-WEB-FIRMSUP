import LegalPage from "@/components/LegalPage"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  alternates: { canonical: "/politique-de-confidentialite" },
  description: "Données collectées par le site Firms'up, finalités, prestataires et droits des personnes.",
}

export default function PolitiqueConfidentialitePage() {
  return (
    <LegalPage
      eyebrow="Légal"
      title="Politique de confidentialité"
      updated="8 décembre 2026"
      intro="Vos données vous appartiennent. Elles ne sont jamais revendues et ne servent qu'aux finalités pour lesquelles vous nous les avez confiées. Cette page détaille les données collectées, leur utilisation, les prestataires qui les traitent et vos droits."
      sections={[
        {
          heading: "Responsable de traitement",
          paragraphs: [
            "Le responsable du traitement des données collectées sur le site firmsup.fr est la société Firmsup (marque Firms'up), SASU au capital de 100 €, RCS Paris 131 238 982, dont le siège est situé 173 rue de Courcelles, 75017 Paris. Contact : firmsupfrance@gmail.com.",
            "Dans le cadre des prestations fournies à ses clients, Firms'up agit en qualité de sous-traitant au sens du RGPD : le client reste responsable de traitement de ses propres données. Un accord de traitement des données (DPA) est signé au démarrage de chaque mission.",
          ],
        },
        {
          heading: "Données collectées",
          paragraphs: [
            "Nous collectons uniquement les données que vous nous transmettez volontairement via les formulaires du Site :",
          ],
          list: [
            "Demande de diagnostic : nom, entreprise, e-mail professionnel, téléphone (facultatif), effectif, nombre de devis par mois, ERP utilisé (facultatif), message (facultatif).",
            "Formulaire de contact : nom, entreprise, e-mail, téléphone (facultatif), message.",
          ],
        },
        {
          heading: "Finalités et bases légales",
          paragraphs: [
            "Ces données servent exclusivement à :",
          ],
          list: [
            "répondre à votre demande de diagnostic ou de contact et préparer l'échange (mesures précontractuelles, art. 6.1.b RGPD) ;",
            "assurer le suivi de la relation commerciale si vous devenez client (exécution du contrat) ;",
            "répondre à nos obligations légales le cas échéant.",
          ],
        },
        {
          heading: "Ce que nous ne faisons pas",
          paragraphs: [
            "Nous ne revendons pas vos données. Nous ne les louons pas. Nous ne les utilisons pas pour de la publicité.",
          ],
        },
        {
          heading: "Durées de conservation",
          paragraphs: [
            "Les données issues d'une demande de diagnostic ou de contact sont conservées 3 ans à compter du dernier échange, puis supprimées. Pour les clients, les durées sont définies contractuellement dans le DPA, avec vous.",
          ],
        },
        {
          heading: "Destinataires et sous-traitants",
          paragraphs: [
            "Les données sont accessibles aux seules personnes habilitées de Firms'up. Elles sont traitées par les prestataires techniques strictement nécessaires au service :",
          ],
          list: [
            "Vercel Inc. (États-Unis) : hébergement du Site. Reçoit les données techniques de connexion (adresse IP, journaux).",
            "Form.taxi (wrkt*biz, Autriche) : transmission par e-mail des formulaires de diagnostic et de contact. Serveurs en Allemagne ; e-mails envoyés par Mailjet, dont les centres de données sont situés en Allemagne et en Belgique. Conservation d'un an au maximum.",
            "Google (messagerie Gmail, États-Unis) : réception de vos demandes.",
          ],
        },
        {
          heading: "Transferts hors de l'Union européenne",
          paragraphs: [
            "Nous privilégions un hébergement européen lorsque c'est possible. Certains prestataires traitent toutefois des données aux États-Unis. Pour Vercel et Google, les transferts sont encadrés par le cadre de protection des données UE–États-Unis (Data Privacy Framework), auquel ces sociétés adhèrent, et par les clauses contractuelles types de la Commission européenne.",
            "Sur demande, nous vous fournissons toute précision sur ces prestataires et leur localisation.",
          ],
        },
        {
          heading: "Cookies",
          paragraphs: [
            "Le Site n'utilise pas de cookies publicitaires ni de traceurs tiers à des fins de suivi. Votre choix de thème clair ou sombre est mémorisé dans votre navigateur, sans cookie et sans être transmis à Firms'up. Seuls des cookies strictement nécessaires au fonctionnement technique peuvent être déposés ; ils sont exemptés de consentement. La fréquentation du Site est mesurée avec Vercel Web Analytics, un outil fourni par notre hébergeur Vercel Inc. (États-Unis). Cet outil ne dépose aucun cookie et ne conserve aucun identifiant permettant de vous reconnaître d'une visite à l'autre : il compte les pages vues de manière agrégée (page consultée, site de provenance, type d'appareil, pays). Si un outil de mesure utilisant des cookies était ajouté à l'avenir, cette politique serait mise à jour et votre consentement recueilli au préalable.",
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
