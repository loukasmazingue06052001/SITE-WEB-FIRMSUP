import LegalPage from "@/components/LegalPage"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "Mentions légales - Firmsup",
  "Mentions légales du site Firmsup : éditeur, hébergeur, propriété intellectuelle.",
)

export default function MentionsLegalesPage() {
  return (
    <LegalPage
      eyebrow="Légal"
      title="Mentions légales"
      updated="10 septembre 2026"
      sections={[
        {
          heading: "Éditeur du site",
          paragraphs: [
            "Le site firmsup.io (ci-après « le Site ») est édité par Firmsup, [forme juridique - À compléter], au capital de [À compléter] €, immatriculée au RCS de [ville - À compléter] sous le numéro [SIREN - À compléter].",
            "Siège social : [adresse complète - À compléter], France.",
            "Numéro de TVA intracommunautaire : [À compléter].",
            "Contact : firmsupfrance@gmail.com.",
          ],
        },
        {
          heading: "Directeur de la publication",
          paragraphs: [
            "Le directeur de la publication est [nom et prénom - À compléter], en qualité de [fonction - À compléter] de Firmsup.",
          ],
        },
        {
          heading: "Hébergement",
          paragraphs: [
            "Le Site est hébergé par [nom de l'hébergeur - À compléter], [adresse - À compléter].",
            "Les données collectées via le Site sont traitées par les prestataires listés dans la Politique de confidentialité, qui précise leur localisation.",
          ],
        },
        {
          heading: "Propriété intellectuelle",
          paragraphs: [
            "L'ensemble des éléments du Site (textes, illustrations, logos, charte graphique, structure) est la propriété exclusive de Firmsup, sauf mention contraire. Toute reproduction, représentation ou diffusion, totale ou partielle, sans autorisation écrite préalable est interdite et constituerait une contrefaçon au sens des articles L.335-2 et suivants du Code de la propriété intellectuelle.",
            "Les marques et logos des outils tiers cités sur le Site (Gmail, HubSpot, Salesforce, Notion, Stripe, etc.) restent la propriété de leurs détenteurs respectifs. Leur mention n'implique aucun partenariat ni approbation de leur part : elle indique uniquement une compatibilité technique.",
          ],
        },
        {
          heading: "Responsabilité",
          paragraphs: [
            "Firmsup s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées sur le Site, mais ne peut garantir l'absence d'erreurs ou d'omissions. Les gains de temps mentionnés sont des moyennes constatées, précisées lors de l'audit : ils ne constituent pas un engagement contractuel à eux seuls.",
            "Firmsup ne saurait être tenue responsable des dommages directs ou indirects résultant de l'accès au Site ou de son utilisation, ni du contenu des sites tiers accessibles par des liens.",
          ],
        },
        {
          heading: "Droit applicable",
          paragraphs: [
            "Le Site et les présentes mentions légales sont soumis au droit français. En cas de litige et à défaut de résolution amiable, les tribunaux français seront seuls compétents.",
          ],
        },
      ]}
    />
  )
}
