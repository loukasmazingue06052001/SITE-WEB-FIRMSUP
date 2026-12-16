import LegalPage from "@/components/LegalPage"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Conditions d'utilisation",
  alternates: { canonical: "/cgu" },
  description: "Conditions générales d'utilisation du site Firms'up.",
}

export default function CguPage() {
  return (
    <LegalPage
      eyebrow="Légal"
      title="Conditions générales d'utilisation"
      updated="8 décembre 2026"
      intro="Les présentes conditions générales d'utilisation (CGU) encadrent l'accès et l'usage du site firmsup.fr. En naviguant sur le Site, vous les acceptez sans réserve."
      sections={[
        {
          heading: "Objet",
          paragraphs: [
            "Les présentes CGU définissent les conditions dans lesquelles les visiteurs accèdent au Site et utilisent les services d'information et de prise de contact qu'il propose : présentation des assistants et du cockpit Firms'up, tarifs, demande de diagnostic.",
            "Elles ne se substituent pas au contrat de prestation signé entre Firms'up et ses clients, qui régit seul la fourniture des services (diagnostic, mise en place et abonnement). En cas de contradiction, le contrat de prestation prévaut.",
          ],
        },
        {
          heading: "Accès au site",
          paragraphs: [
            "Le Site est accessible gratuitement, 24h/24 et 7j/7, sous réserve des interruptions nécessaires à sa maintenance ou de cas de force majeure. Firms'up ne garantit pas une disponibilité ininterrompue et ne saurait être tenue responsable d'une indisponibilité temporaire.",
          ],
        },
        {
          heading: "Services présentés",
          paragraphs: [
            "Firms'up met en place et assure le suivi d'assistants spécialisés dans le processus commercial des entreprises, ainsi que d'un logiciel de pilotage (le cockpit), reliés aux outils existants du client.",
            "Les prix affichés sur le Site sont indiqués hors taxes et à titre d'information. Ils ne constituent pas une offre ferme : seule la proposition écrite remise au client, puis le contrat signé, engagent Firms'up. Les garanties décrites sur le Site s'appliquent dans les conditions prévues par ce contrat.",
          ],
        },
        {
          heading: "Demande de diagnostic",
          paragraphs: [
            "La demande effectuée via le Site est sans engagement. Elle donne lieu à un premier échange gratuit d'environ 30 minutes. Elle ne crée aucune obligation d'achat pour le visiteur ni aucune obligation de contracter pour Firms'up. Le diagnostic lui-même est une prestation payante, qui fait l'objet d'un accord distinct.",
          ],
        },
        {
          heading: "Exemples et démonstrations",
          paragraphs: [
            "Les exemples chiffrés du Site reposent sur des entreprises fictives et sur une base de calcul indiquée à côté de chaque exemple. Les captures et la vidéo du logiciel montrent une entreprise de démonstration et des données fictives. Ces éléments ne constituent ni un devis ni une promesse de résultat.",
          ],
        },
        {
          heading: "Comportement de l'utilisateur",
          paragraphs: [
            "L'utilisateur s'engage à ne pas perturber le fonctionnement du Site, à ne pas tenter d'accéder à des zones non publiques, à ne pas soumettre de contenus illicites via les formulaires et à ne pas utiliser le Site à des fins de prospection non sollicitée.",
          ],
        },
        {
          heading: "Propriété intellectuelle",
          paragraphs: [
            "Les contenus du Site sont protégés par le droit de la propriété intellectuelle. Voir les Mentions légales pour le détail. Toute extraction ou réutilisation substantielle du contenu du Site est interdite sans accord écrit.",
          ],
        },
        {
          heading: "Données personnelles",
          paragraphs: [
            "Les données transmises via les formulaires du Site sont traitées conformément au RGPD et à notre Politique de confidentialité, accessible depuis le pied de page. Elles ne sont jamais revendues. La Politique de confidentialité liste les prestataires qui les traitent et leur localisation ; un hébergement européen est privilégié lorsque c'est possible.",
          ],
        },
        {
          heading: "Modification des CGU",
          paragraphs: [
            "Firms'up peut faire évoluer les présentes CGU à tout moment. La version applicable est celle en ligne à la date de consultation du Site, identifiée par sa date de mise à jour.",
          ],
        },
        {
          heading: "Droit applicable",
          paragraphs: [
            "Les présentes CGU sont soumises au droit français. En cas de litige et à défaut de résolution amiable, les tribunaux français seront seuls compétents.",
          ],
        },
      ]}
    />
  )
}
