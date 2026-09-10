/* ═══════════════════════════════════════════════════════════
   CONTENU DE LA FAQ - source unique
   Affiché par la page /faq (texte indexable + JSON-LD FAQPage) et lu
   par l'assistant FAQ (src/lib/assistant/prompt.ts) : modifier une
   question ici met à jour les deux.
   ═══════════════════════════════════════════════════════════ */

export interface FaqItem {
  slug: string
  q: string
  a: string
  tarifLink?: boolean // question « ↗ » : renvoie vers /tarifs
}

export interface FaqCategory {
  id: string
  title: string
  note?: string
  items: FaqItem[]
}

export const CATEGORIES: FaqCategory[] = [
  {
    id: "fonctionnement",
    title: "Concrètement, ça marche comment ?",
    items: [
      {
        slug: "quest-ce-que-vous-installez",
        q: "Qu'est-ce que vous installez, exactement ?",
        a: "Huit systèmes d'automatisation qui prennent en charge tout ce qui se passe une fois qu'un prospect existe : le triage de vos mails, la qualification, les relances, les devis, l'onboarding client, le support, le back-office et le reporting. Ils tournent sur vos outils actuels, en arrière-plan. Personne dans votre équipe ne change ses habitudes.",
      },
      {
        slug: "combien-de-temps-avant-que-ca-tourne",
        q: "Combien de temps avant que ça tourne ?",
        a: "Deux à quatre semaines selon le nombre d'outils à connecter. On teste sur vos vrais dossiers avant toute mise en production - rien ne part en réel tant que vous ne l'avez pas validé.",
      },
      {
        slug: "les-8-systemes-installes-dun-coup",
        q: "Les 9 systèmes sont installés d'un coup ?",
        a: "Vous recevez les 9 - ce n'est pas négociable, c'est l'offre. En revanche, l'installation est progressive : on démarre par ceux qui règlent votre douleur la plus chère, définis à l'audit, puis on branche les suivants au fil des semaines. Tout est compris dans le prix.",
      },
      {
        slug: "il-faut-former-mes-equipes",
        q: "Il faut former mes équipes ?",
        a: "Non. C'est le principe : les systèmes se branchent derrière les outils qu'elles utilisent déjà. Vos commerciaux continuent sur votre CRM, votre administration sur son logiciel. Ce qui change, c'est ce qu'ils n'ont plus à faire.",
      },
      {
        slug: "vous-faites-de-la-pub-ou-du-seo",
        q: "Vous faites de la pub ou du SEO ?",
        a: "Non. On ne crée pas la demande, on fait en sorte que vous n'en perdiez plus une seule. Si votre problème est de manquer de leads, on vous le dira à l'audit et on vous orientera ailleurs.",
      },
    ],
  },
  {
    id: "outils",
    title: "Et mes outils ?",
    items: [
      {
        slug: "je-vais-devoir-tout-changer",
        q: "Je vais devoir tout changer ?",
        a: "Non. C'est même l'inverse de ce qu'on fait. Vos outils fonctionnent, vos équipes les connaissent, votre historique est dedans. On s'y branche.",
      },
      {
        slug: "mon-outil-nest-pas-dans-votre-liste",
        q: "Mon outil n'est pas dans votre liste.",
        a: "On se connecte à tout outil disposant d'une API, et pour les autres il existe presque toujours une solution : export automatisé, connecteur sur mesure, passerelle. Quand un outil est réellement fermé, on vous le dit dès l'audit - pas après signature.",
      },
      {
        slug: "cest-quoi-ce-socle-central",
        q: "C'est quoi ce « socle central » dont vous parlez ?",
        a: "Vos outils ne se parlent pas : un client dans Gmail, son devis dans un tableur, sa facture ailleurs. On choisit avec vous un outil central - souvent HubSpot, Salesforce ou Odoo - qui devient la mémoire de l'entreprise. Si vous en avez déjà un, on l'utilise. On ne migre rien pour le plaisir.",
      },
      {
        slug: "jai-un-logiciel-metier-tres-specifique",
        q: "J'ai un logiciel métier très spécifique.",
        a: "Dites-le-nous à l'audit. On en connecte régulièrement, y compris des vieux. Et si le vôtre résiste, on vous le dit avant que vous signiez.",
      },
    ],
  },
  {
    id: "confiance",
    title: "Est-ce que je peux vous faire confiance ?",
    items: [
      {
        slug: "a-qui-appartiennent-les-systemes",
        q: "À qui appartiennent les systèmes ?",
        a: "À vous. Tout tourne sur vos comptes : votre CRM, votre messagerie, votre Stripe. Rien n'est installé sur une plateforme à nous dont vous deviendriez dépendant.",
      },
      {
        slug: "si-j-arrete-je-perds-tout",
        q: "Si j'arrête, je perds tout ?",
        a: "Non. Vous récupérez la documentation complète et les accès administrateur, et vos systèmes continuent de tourner. On préfère que vous restiez parce que ça marche, pas parce que vous êtes coincé.",
      },
      {
        slug: "ou-sont-hebergees-mes-donnees",
        q: "Où sont hébergées mes données ?",
        a: "En Europe. Elles ne transitent pas par un serveur Firmsup, on ne les revend pas, on ne les utilise pas ailleurs. Sur demande, on vous fournit la liste précise des outils utilisés et leur localisation d'hébergement.",
      },
      {
        slug: "et-le-rgpd",
        q: "Et le RGPD ?",
        a: "Les traitements sont documentés, les durées de conservation définies avec vous, et vous restez responsable de traitement - nous sommes sous-traitant. Un DPA est signé au démarrage. Votre DSI ou votre juridique peuvent nous appeler directement.",
      },
      {
        slug: "et-si-lia-se-trompe",
        q: "Et si l'IA se trompe ou dit une bêtise à un client ?",
        a: "Rien ne part vers un client sans garde-fou. Les systèmes qui écrivent en votre nom fonctionnent avec des règles strictes, et tout ce qui sort du cadre prévu remonte à un humain au lieu de partir. Vous choisissez au démarrage ce qui est envoyé automatiquement et ce qui passe par une validation.",
      },
      {
        slug: "et-si-firmsup-disparait",
        q: "Vous êtes combien chez Firmsup ? Qu'est-ce qui se passe si vous disparaissez ?",
        a: "Question légitime, et c'est exactement pour ça que rien ne tourne chez nous. Vos systèmes vivent sur vos comptes, documentés. Si Firmsup s'arrête demain, votre installation continue de fonctionner et n'importe quel prestataire peut la reprendre à partir de la documentation qu'on vous remet.",
      },
    ],
  },
  {
    id: "equipes",
    title: "Et mes équipes ?",
    items: [
      {
        slug: "vous-allez-remplacer-des-gens",
        q: "Vous allez remplacer des gens ?",
        a: "Non. Vos équipes gardent leur poste - elles arrêtent de faire la partie ingrate. Vos commerciaux vendent au lieu de saisir, votre administration pilote au lieu de recopier. Si votre objectif est de supprimer des postes, on n'est pas le bon prestataire.",
      },
      {
        slug: "mon-equipe-risque-de-mal-le-prendre",
        q: "Mon équipe risque de mal le prendre.",
        a: "C'est le vrai sujet, et on le traite dès l'audit. En pratique, les résistances tombent vite : personne ne défend le droit de ressaisir des factures. Ce qui inquiète, c'est la crainte d'être remplacé - d'où l'importance de dire clairement à vos équipes que ce n'est pas le but, et que c'est vous qui devez le dire, pas nous.",
      },
      {
        slug: "qui-gere-les-systemes-au-quotidien",
        q: "Qui gère les systèmes au quotidien chez moi ?",
        a: "Personne. C'est notre travail. Vous avez un interlocuteur unique nommé chez nous, et un rapport mensuel qui vous dit ce qui s'est passé.",
      },
    ],
  },
  {
    id: "resultats",
    title: "Les résultats",
    items: [
      {
        slug: "vous-garantissez-quoi",
        q: "Vous garantissez quoi, exactement ?",
        a: "Si au bout de 90 jours vos systèmes ne vous ont pas fait gagner le temps annoncé à l'audit, on continue gratuitement jusqu'à ce que ce soit le cas.",
      },
      {
        slug: "dou-sortent-vos-chiffres",
        q: "D'où sortent vos chiffres de gain de temps ?",
        a: "Ce sont des moyennes constatées sur ce type d'installation, pas une promesse. Votre chiffre à vous, on le mesure à l'audit sur vos process réels. Et si les chiffres ne sont pas au rendez-vous chez vous, on vous le dit avant de vous facturer quoi que ce soit.",
      },
      {
        slug: "comment-je-verifie-que-ca-marche",
        q: "Comment je vérifie que ça marche ?",
        a: "Un rapport mensuel chiffré : heures économisées, dossiers traités, délais de réponse, affaires relancées. Pas une impression - des compteurs.",
      },
      {
        slug: "au-bout-de-combien-de-temps",
        q: "Au bout de combien de temps je vois quelque chose ?",
        a: "Les premiers effets sont visibles dès la mise en production, en général sur le délai de réponse aux leads - il passe de 24-48h à quelques minutes. Le gain de temps complet se mesure sur le deuxième et le troisième mois.",
      },
    ],
  },
  {
    id: "tarifs",
    title: "Tarifs et engagement",
    note: "L'essentiel ici, le détail sur la page Tarifs.",
    items: [
      {
        slug: "combien-ca-coute",
        q: "Combien ça coûte ?",
        a: "La mise en place démarre à 1 000 € HT. L'abonnement mensuel est établi sur devis, à l'issue de l'audit - avant toute signature. Les 9 systèmes sont compris.",
        tarifLink: true,
      },
      {
        slug: "pourquoi-un-engagement-de-12-mois",
        q: "Pourquoi un engagement de 12 mois ?",
        a: "Parce qu'un système d'automatisation ne se juge pas en trois semaines. Et parce qu'un engagement plus court nous obligerait à facturer l'installation à son vrai prix - ce serait plus cher pour vous.",
        tarifLink: true,
      },
      {
        slug: "je-peux-partir-si-ca-ne-me-plait-pas",
        q: "Je peux partir si ça ne me plaît pas ?",
        a: "Le premier mois est un test : si les systèmes ne tiennent pas ce qu'on a annoncé à l'audit, vous partez sans rien payer.",
        tarifLink: true,
      },
      {
        slug: "le-prix-est-le-meme-pour-12-ou-90-salaries",
        q: "Le prix est le même pour 12 ou 90 salariés ?",
        a: "Le devis ne dépend pas de votre effectif mais du périmètre à installer - le nombre d'outils à connecter et de systèmes déployés. Plus votre équipe est grande, plus vous êtes gagnant.",
        tarifLink: true,
      },
    ],
  },
]
