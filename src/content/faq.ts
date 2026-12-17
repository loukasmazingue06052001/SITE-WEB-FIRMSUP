// Questions et objections, reprises de l'offre (étape 3, partie B) et de l'analyse concurrentielle.
// Source unique de la FAQ affichée sur la page Tarifs.

export type Question = { q: string; r: string; cle?: boolean }
export type Theme = { titre: string; questions: Question[] }

export const FAQ: Theme[] = [
  {
    titre: "Avant de décider",
    questions: [
      {
        q: "Je ne sais pas combien je perds vraiment sur mes devis.",
        r: "C'est l'objet du diagnostic. Nous partons de vos exports de devis et mesurons ce qui a été relancé, ce qui ne l'a pas été et ce que cela représente en marge. Vous gardez le rapport, que vous poursuiviez ou non.",
      },
      {
        q: "Chez nous, c'est le prix et le délai qui font signer, pas la relance.",
        r: "C'est possible, et les 90 premiers jours servent à le vérifier. Une partie de vos devis est relancée, l'autre sert de groupe témoin. Au bout de 90 jours, vous comparez les deux taux de signature sur vos propres affaires.",
      },
      {
        q: "Mon carnet de commandes est plein en ce moment.",
        r: "Les assistants ne servent pas seulement à remplir le carnet. Ils surveillent les clients réguliers qui ralentissent, retirent de la ressaisie à votre équipe et accélèrent l'encaissement. Un carnet plein aujourd'hui se sécurise pour demain.",
      },
      {
        q: "Firms'up est jeune. Avez-vous des références ?",
        r: "Pas encore, et nous préférons le dire. C'est la raison d'être des 90 premiers jours mesurés et des garanties de résultat : vous n'avez pas à nous croire sur parole. Les 5 premiers clients reçoivent le bonus fondateur en échange d'un témoignage et d'un cas chiffré.",
      },
      {
        q: "Je préfère embaucher quelqu'un, au moins je sais ce que j'achète.",
        r: "La comparaison est légitime et nous la faisons avec vous au diagnostic. Les assistants ne remplacent pas un salarié : ils retirent à votre équipe le suivi et la ressaisie, soit une charge proche d'un mi-temps d'administration des ventes dans notre exemple, sans recrutement ni formation.",
      },
      {
        q: "Notre éditeur d'ERP propose peut-être déjà cela.",
        r: "Le diagnostic commence par un inventaire de ce que vos outils font déjà. Si votre ERP couvre une fonction, nous ne la doublons pas.",
      },
      {
        q: "Quelle différence avec ChatGPT ou un assistant généraliste ?",
        r: "Un assistant généraliste répond quand on l'interroge. Les assistants Firms'up sont branchés sur vos devis, vos factures et votre messagerie : ils savent quel devis attend depuis 7 jours et préparent la relance sans qu'on le leur demande. Ils suivent des règles d'envoi strictes et rien d'irréversible ne part sans validation.",
      },
      {
        q: "Je dois convaincre mon associé, mon directeur financier ou mon groupe.",
        r: "Le rapport de diagnostic est fait pour cela : cinq pages chiffrées sur vos données, avec le coût de chaque mois d'attente et la comparaison avec une embauche.",
      },
    ],
  },
  {
    titre: "La mise en place",
    questions: [
      {
        q: "Faut-il des compétences techniques ?",
        r: "Non. Nous réalisons la mise en place. Votre rôle se limite à nous transmettre des exports, à valider les messages et à nous indiquer votre façon d'écrire à vos clients.",
      },
      {
        q: "Combien de temps cela demande-t-il à mon équipe ?",
        r: "Deux heures d'entretien pour le diagnostic. Ensuite, la prise en main du cockpit demande moins d'une heure par rôle. Au quotidien, valider les messages prend quelques minutes.",
      },
      {
        q: "Nos devis sont dans l'ERP, dans Excel et dans les e-mails. Rien n'est propre.",
        r: "C'est le cas général. Nous démarrons avec des données imparfaites : import de fichiers et lecture des e-mails. Vous n'avez rien à nettoyer vous-même.",
      },
      {
        q: "Notre ERP est ancien ou fermé. Rien ne s'y connecte.",
        r: "Le système fonctionne sans connexion directe : il s'appuie sur vos exports et sur votre messagerie, et n'a besoin d'aucun accès en écriture à l'ERP.",
      },
      {
        cle: true,
        q: "En combien de temps voit-on un résultat ?",
        r: "Sept jours après réception de vos exports, la liste chiffrée de vos devis ouverts est dans le cockpit et les premières relances sont prêtes. C'est l'une de nos trois garanties.",
      },
      {
        q: "Notre prestataire informatique risque de bloquer.",
        r: "Nous lui fournissons une fiche technique qui décrit les accès demandés. Aucun accès en écriture à votre ERP n'est nécessaire.",
      },
    ],
  },
  {
    titre: "L'équipe et vos clients",
    questions: [
      {
        q: "Nos donneurs d'ordre n'aiment pas être relancés par un robot.",
        r: "Les messages sont rédigés dans le ton de votre entreprise et validés par vos commerciaux. Ils portent une mention indiquant qu'ils ont été préparés avec l'aide d'une IA. Les envois se limitent aux heures de bureau, à un message tous les 3 jours ouvrés au plus, et s'arrêtent dès que le client répond.",
      },
      {
        cle: true,
        q: "L'IA peut se tromper. Qui garde la main ?",
        r: "Votre équipe. Chaque message destiné à un client passe par l'onglet Valider. Une proposition non validée sous 48 heures ouvrées expire sans être envoyée. Si un message part par notre faute avec une erreur, le mois est offert et la règle corrigée sous 24 heures.",
      },
      {
        q: "Les messages ne parleront pas comme nous.",
        r: "Camille, l'assistante chargée du ton, apprend votre vocabulaire de métier et s'affine à chacune de vos corrections. L'objectif suivi est simple : la part des messages validés sans modification doit augmenter.",
      },
      {
        q: "Mon équipe ne changera ni ses habitudes ni ses logiciels.",
        r: "Elle n'a pas à le faire. Chacun garde son ERP et sa messagerie. Le cockpit ajoute un seul écran, où le travail arrive déjà préparé.",
      },
      {
        q: "Mon administration des ventes va craindre d'être remplacée.",
        r: "C'est elle qui pilote les assistants et valide leurs propositions. Ils lui retirent la ressaisie et les relances répétitives. Nous fournissons un kit pour annoncer le projet à l'équipe.",
      },
      {
        q: "Mes commerciaux ne veulent pas être surveillés.",
        r: "Le cockpit affiche à chacun ses propres affaires selon son rôle. Les règles de visibilité sont définies avec vous. L'outil sert à ne rien oublier, pas à contrôler.",
      },
    ],
  },
  {
    titre: "Prix, données et engagement",
    questions: [
      {
        cle: true,
        q: "C'est cher pour une structure comme la nôtre.",
        r: "Nous appliquons une règle : vous devez garder au moins trois fois ce que vous payez, vérifié au diagnostic sur vos chiffres. Si ce n'est pas le cas, nous vous proposons un pack plus léger, comme Relance.",
      },
      {
        q: "Qu'est-ce qu'un utilisateur ?",
        r: "Un membre de votre équipe qui valide les propositions des assistants dans le cockpit : un commercial, une personne de l'administration des ventes, un comptable, le dirigeant. Le pack se souscrit à partir de 3 utilisateurs.",
      },
      {
        cle: true,
        q: "Annuel ou sans engagement : quelle différence ?",
        r: "Le même service. Payé à l'année, le prix par utilisateur baisse, ce qui revient à environ deux mois offerts. Sans engagement, vous pouvez arrêter chaque mois.",
      },
      {
        cle: true,
        q: "Peut-on commencer petit puis passer au pack complet ?",
        r: "Oui. Vous pouvez commencer par le pack Relance, qui rapporte le plus vite. Le passage à un pack plus large se fait à tout moment.",
      },
      {
        cle: true,
        q: "Le diagnostic est-il vraiment utile s'il est payant ?",
        r: "C'est un livrable : un rapport chiffré que vous conservez et pouvez utiliser sans nous. Son prix est déduit de la mise en place si vous signez dans les 15 jours.",
      },
      {
        cle: true,
        q: "Nos plans et nos prix sont confidentiels. Où vont nos données ?",
        r: "Chaque client dispose d'une instance isolée. Vos données ne sont pas mélangées à celles d'une autre entreprise et restent exportables à tout moment. Nous vous remettons un dossier de sécurité qui détaille les traitements et les accès.",
      },
      {
        cle: true,
        q: "Que se passe-t-il si nous arrêtons ?",
        r: "Vous exportez l'ensemble de vos données. Votre ERP et votre messagerie n'ont pas été modifiés : rien n'est à défaire de votre côté.",
      },
      {
        q: "Et si nous changeons d'ERP ?",
        r: "Le rebranchement sur votre nouvel ERP est offert s'il intervient dans les 24 mois.",
      },
      {
        q: "Quel est le délai d'assistance ?",
        r: "Une réponse sous 4 heures ouvrées, ramenée à 1 heure si un envoi est bloqué.",
      },
    ],
  },
]

// Questions affichées sur la page Tarifs : les plus importantes seulement (choix de Loukas, 17/12/2026), le prix d'abord.
const ORDRE_CLES = ["Prix, données et engagement", "La mise en place", "L'équipe et vos clients", "Avant de décider"]
export const FAQ_CLES: Question[] = ORDRE_CLES.flatMap((t) => FAQ.find((x) => x.titre === t)?.questions ?? []).filter((x) => x.cle)
