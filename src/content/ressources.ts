// Articles de la page /ressources. Le fond vient des réponses de Loukas (entretien du 18/12/2026).
// Aucun chiffre externe non sourcé. Les cas sont fictifs et marqués comme tels.

export type Bloc =
  | { type: "p"; texte: string }
  | { type: "liste"; items: string[] }
  | { type: "etapes"; items: { titre: string; texte: string }[] }
  | { type: "cas"; entreprise: string; avant: string; apres: string }

export type Article = {
  slug: string
  titre: string
  titreSeo: string
  descriptionSeo: string
  resume: string
  date: string // AAAA-MM-JJ
  lecture: string
  auteur: string
  enBref: string[]
  sections: { titre: string; blocs: Bloc[] }[]
  questions: { q: string; r: string }[]
}

export const ARTICLES: Article[] = [
  {
    slug: "relancer-ses-devis",
    titre: "Relancer ses devis sans y passer ses soirées",
    titreSeo: "Relancer ses devis : quand, comment, quand arrêter",
    descriptionSeo:
      "Trois relances à 3, 7 et 14 jours ouvrés, un ton courtois, des informations exactes, puis un appel. La méthode de relance des devis que nous appliquons dans les PME.",
    resume:
      "Dans une PME, la relance des devis repose sur les commerciaux, qui la font quand il leur reste du temps. Voici le rythme que nous appliquons, ce que dit chaque message et le moment où il faut s'arrêter.",
    date: "2026-12-18",
    lecture: "5 min de lecture",
    auteur: "Loukas Mazingue",
    enBref: [
      "Trois relances suffisent : à 3, 7 et 14 jours ouvrés après l'envoi du devis.",
      "Chaque relance apporte une raison de répondre différente. Elle ne répète pas la précédente.",
      "Après la troisième relance sans réponse, un appel, puis une reprise de contact plus tard.",
      "Une demande d'arrêt du client met fin aux relances, aussitôt.",
    ],
    sections: [
      {
        titre: "Qui relance les devis dans une PME",
        blocs: [
          { type: "p", texte: "Dans les PME que nous rencontrons, la relance des devis revient aux commerciaux ou aux chargés d'affaires. Ce sont aussi eux qui visitent les clients, répondent aux demandes et préparent les devis suivants." },
          { type: "p", texte: "La relance passe donc après le reste. Elle est faite de manière irrégulière, souvent en retard, et parfois elle n'est pas faite. Le devis, lui, a demandé du temps de chiffrage qui n'est jamais récupéré s'il reste sans réponse." },
          { type: "cas", entreprise: "Un atelier de chaudronnerie de 30 salariés", avant: "Un devis de 18 000 € part un mardi. Le chargé d'affaires enchaîne deux semaines de chantier et ne rappelle le client que trois semaines plus tard.", apres: "Le client avait une question sur le délai. Sans nouvelles, il a signé entre-temps avec un autre fournisseur, qui l'avait rappelé dans la semaine." },
        ],
      },
      {
        titre: "Pourquoi 3, 7 et 14 jours",
        blocs: [
          { type: "p", texte: "Pendant les deux semaines qui suivent l'envoi, le devis est encore présent à l'esprit de votre interlocuteur. Il se souvient de sa demande, du prix et de la personne qui lui a répondu. C'est la période où une relance est utile." },
          { type: "p", texte: "Au-delà de 14 jours ouvrés sans réponse, un message de plus apporte peu. Le plus souvent, le besoin est reporté ou le client a choisi une autre voie. Insister par écrit dégrade alors la relation." },
          {
            type: "etapes",
            items: [
              { titre: "3 jours ouvrés : s'assurer que le devis est arrivé", texte: "Un message court. Vous vérifiez que le devis a bien été reçu et vous proposez de répondre aux questions. Il ne contient aucune pression." },
              { titre: "7 jours ouvrés : apporter une information utile", texte: "Vous rappelez le délai de réalisation, la durée de validité du prix ou un point technique du devis. Votre interlocuteur a une raison concrète de répondre." },
              { titre: "14 jours ouvrés : demander une réponse simple", texte: "Vous demandez où en est la décision, en laissant la porte ouverte : le projet est-il maintenu, reporté ou abandonné ? Une réponse négative vous est aussi utile qu'un accord." },
            ],
          },
        ],
      },
      {
        titre: "Les trois erreurs les plus fréquentes",
        blocs: [
          {
            type: "liste",
            items: [
              "Le ton. Un message sec ou insistant donne l'impression d'un reproche. Une relance reste courtoise, du premier au dernier mot.",
              "Les informations. Un numéro de devis absent, un montant inexact ou un mauvais interlocuteur obligent le client à chercher. Il ne répond pas.",
              "Le retard. Une première relance envoyée trois semaines après le devis arrive quand la décision est déjà prise.",
            ],
          },
        ],
      },
      {
        titre: "Quand arrêter de relancer",
        blocs: [
          { type: "p", texte: "Deux cas mettent fin aux relances. Le premier est une demande du client : elle s'applique aussitôt. Le second est la troisième relance restée sans réponse." },
          { type: "p", texte: "Arrêter les relances ne signifie pas abandonner le client. Après la troisième relance, un appel du commercial clôt le sujet. Si le projet est reporté, la reprise de contact se programme plus tard, à une date notée." },
        ],
      },
      {
        titre: "Ce que vous pouvez faire dès lundi, sans outil",
        blocs: [
          { type: "p", texte: "Une relance régulière tient d'abord à une organisation stricte. Elle demande de la rigueur et du temps réservé chaque semaine." },
          {
            type: "liste",
            items: [
              "Tenez une liste unique des devis ouverts, avec la date d'envoi et l'interlocuteur.",
              "Inscrivez les trois dates de relance dès l'envoi du devis.",
              "Réservez deux créneaux fixes par semaine, consacrés uniquement aux relances.",
              "Notez chaque réponse, y compris les refus et leur raison.",
            ],
          },
          { type: "p", texte: "C'est ce travail que Léa, notre assistante de relance des devis, prépare chaque matin. Elle rédige les trois relances dans le ton de votre entreprise, s'arrête dès que le client répond et crée une tâche d'appel après 14 jours. Votre commercial valide chaque message avant son envoi." },
        ],
      },
    ],
    questions: [
      { q: "Combien de fois faut-il relancer un devis ?", r: "Trois fois par écrit, à 3, 7 et 14 jours ouvrés après l'envoi. Sans réponse après la troisième relance, un appel est préférable à un quatrième message." },
      { q: "Quand faut-il arrêter de relancer un devis ?", r: "Dès que le client le demande, ou après la troisième relance restée sans réponse. Une reprise de contact peut être programmée plus tard si le projet est reporté." },
      { q: "Que faut-il écrire dans une relance de devis ?", r: "Le numéro du devis, son objet, son montant et une raison concrète de répondre : confirmation de réception, délai de réalisation, validité du prix ou état de la décision. Le ton reste courtois." },
      { q: "Qui doit relancer les devis dans une PME ?", r: "Le commercial ou le chargé d'affaires qui connaît le client. La préparation des messages peut être confiée à un assistant, à condition que le commercial valide chaque envoi." },
    ],
  },
]

export const article = (slug: string) => ARTICLES.find((a) => a.slug === slug)
export const dateLongue = (iso: string) => new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
