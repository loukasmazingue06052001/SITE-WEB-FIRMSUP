# REDACTION — Relecture des textes du site Firmsup

Relecture du 10/09/2026. **Aucun fichier du site n'a été modifié.** Ce document propose, page par page, le texte actuel et une nouvelle formulation, puis une restructuration de la FAQ.

Règles appliquées : vouvoiement ; aucune tournure familière ou orale (« on », « ça », « top »…) ; pas d'anglicisme quand un terme français existe ; phrases courtes et factuelles ; ni point d'exclamation ni superlatif creux ; un seul terme par notion ; aucun fait, chiffre ou prix modifié.

---

## 0. À lire en premier

### 0.1 Points bloquants avant toute mise en ligne

1. **La vidéo de démonstration est un lien générique.** `src/app/demo/page.tsx` pointe vers `https://www.youtube.com/embed/dQw4w9WgXcQ`, une vidéo sans rapport avec Firmsup (le « Rickroll »). En plus, la politique de sécurité du site n'autorise pas YouTube : la vidéo ne s'affiche pas. Il faut soit une vraie vidéo, soit retirer la page `/demo` et ses liens.
2. **Le site affirme à plusieurs endroits qu'aucune donnée ne quitte l'Union européenne.** C'est contredit par vos propres prestataires : Calendly, Gmail et Anthropic sont américains (voir `docs/rgpd-prestataires.md`). Même chose pour les systèmes installés chez vos clients, puisque les socles recommandés (HubSpot, Salesforce, Notion) sont des éditeurs américains. Les phrases concernées sont signalées page par page avec ⚠️.
3. **Il n'existe pas de version anglaise du site.** Toutes les pages sont en français (`lang="fr"`). Seuls l'assistant FAQ et ses messages existent en anglais : ils sont relus en section 10. Traduire le site est un chantier à part, à lancer une fois le texte français validé.

### 0.2 Conflit avec des consignes existantes

La règle « pas de *on* » contredit deux fichiers que vous avez validés récemment :
- `CLAUDE.md` : « « On » ou « nous » pour parler de Firmsup. »
- `src/lib/assistant/prompt.ts` : même consigne dans le ton de l'assistant.

Proposition : remplacer par « « Nous » pour parler de Firmsup, jamais « on ». » aux deux endroits, en même temps que les textes du site.

---

## 1. Lexique : un terme par notion

| Notion | Terme retenu | Termes à abandonner |
|---|---|---|
| Les 9 briques de l'offre | **système** (« les 9 systèmes ») | agent, automatisation, outil IA, systèmes IA |
| L'activité en général | **automatisation** | — |
| Le rendez-vous de 30 minutes | **audit** | diagnostic (réservé au livrable, voir ci-dessous), « Mon audit » |
| Ce que le client reçoit après l'audit | **diagnostic** puis **plan de mise en place** | « plan de bataille » |
| L'installation des systèmes | **mise en place** (comme sur la page Tarifs) | installation, déploiement, « on branche » |
| Le logiciel central | **socle** | socle unique, socle central, outil central, « source de vérité » |
| Les logiciels du client | **vos outils** | vos logiciels, vos applis |
| Contact commercial potentiel | **prospect** | lead, lead chaud |
| Courrier électronique | **e-mail** | mail, email, courriel |
| Travail administratif | **tâches administratives** | back-office, admin, « la partie ingrate » |
| Accompagnement après mise en place | **suivi** | pilotage (réservé au système n° 9), support |
| Aide aux clients | **assistance** | support |
| Point de contact chez Firmsup | **interlocuteur unique** | — |
| Le logiciel de gestion commerciale | **CRM**, défini à la première occurrence : « logiciel de gestion de la relation client (CRM) » | — |
| Contrat de traitement des données | **accord de traitement des données (DPA)** | DPA seul |

---

## 2. Informations à vérifier (non modifiées)

Ces points ne sont ni corrigés ni reformulés sur le fond : ce sont des faits que vous seul pouvez trancher.

| # | Où | Constat |
|---|---|---|
| 1 | FAQ, « Qu'est-ce que vous installez » | « **Huit** systèmes » et 8 éléments listés, alors que tout le site parle de **9**. Le 9ᵉ absent de la liste : la relance des impayés. |
| 2 | Accueil (eyebrow) | « **SaaS B2B** » : l'offre n'est pas un logiciel en abonnement hébergé par Firmsup, puisque les systèmes « tournent sur vos comptes ». |
| 3 | `<title>` accueil, pied de page | « Gérez. **Facturez.** Grandissez. » alors que le titre de la page dit « **Automatisez.** » |
| 4 | Pied de page | « La plateforme tout-en-un pour les **entrepreneurs** » : Firmsup n'est pas une plateforme, et la cible est la PME. |
| 5 | À propos, Contact | « **Interface** en français », « Une interface pensée pour des humains », « **Tout est là, rien à installer** » : l'offre ne comporte pas d'interface, et Firmsup installe des systèmes. |
| 6 | Délais de réponse | Cinq promesses différentes : « moins de 12h » (FAQ), « Support en moins de 12h ouvrées » (Tarifs), « sous 24h ouvrées » (Audit), « réponse sous 24h » (Comment ça marche), « vite. Promis. » (Contact). À harmoniser, en distinguant la réponse à un prospect de l'assistance à un client. |
| 7 | Délai de mise en place | « 2 à 4 semaines selon le **nombre de systèmes** » (Comment ça marche) contre « selon le **nombre d'outils à connecter** » (FAQ). |
| 8 | Après l'audit | Tarifs : on repart de l'audit « avec le prix exact ». Comment ça marche : le plan chiffré arrive en « 3 à 5 jours ». Les deux ne peuvent pas être vrais en même temps. |
| 9 | Étape 2 du process | « Le plan de bataille » (Comment ça marche) contre « Conception sur mesure » (À propos). |
| 10 | Socle recommandé | « souvent HubSpot, Salesforce ou **Odoo** » (FAQ) contre « souvent **Notion**, HubSpot ou Salesforce » (Comment ça marche). |
| 11 | Garantie du premier mois | « Vous partez sans rien payer » : cela inclut-il les frais de mise en place (à partir de 1 000 € HT) ? À préciser, sinon le texte engage Firmsup au-delà du contrat. |
| 12 | Comment ça marche | « **Plus de 100 outils** déjà branchés » : environ 50 outils distincts sont listés. « Ils sont déjà branchés » peut laisser croire à des clients existants. |
| 13 | Chiffres non sourcés | « 80 % des ventes se font entre la 4ᵉ et la 12ᵉ relance », « 70 % des demandes sont les mêmes cinq questions », « jusqu'à 40 % des leads ne sont jamais traités », « le back-office coûte environ 10 000 € par mois » (PME de 40 salariés), « jusqu'à 10 h par semaine », « des milliers d'entrepreneurs ». Un dirigeant demandera la source. |
| 14 | Simulateur | Annonce « **Six** réglages » pour cinq réglages visibles (hors cases des systèmes). |
| 15 | FAQ, « Vous êtes combien chez Firmsup ? » | La réponse ne donne pas la taille de l'équipe. Information manquante. |
| 16 | Contact | Les 7 images portent des textes alternatifs (« Dashboard Firmsup », « Facturation express »…) décrivant des écrans qui n'existent pas : ce sont les images de l'ancien projet JoyJam. |
| 17 | Contact | « Basé à Paris, France » : le siège social est « À compléter » dans les mentions légales. |
| 18 | Pied de page | « © 2025 » : l'année est dépassée. |
| 19 | CGU, Mentions légales | Domaine « firmsup.io » : à confirmer. |

---

## 3. Éléments communs à toutes les pages

### 3.1 Boutons d'appel à l'action

Aujourd'hui, six libellés différents mènent au même endroit : « Mon audit », « Réserver mon audit », « Réserver un audit », « Connaître mon chiffre exact → », « Calculer ce que je perds → », « Envoyer ma demande d'audit ».

| Usage | Actuel | Proposé |
|---|---|---|
| Bouton principal (navigation, accueil, fins de page) | Mon audit / Réserver mon audit | **Réserver un audit** |
| Sous le bouton | 30 minutes, sans engagement | 30 minutes, sans engagement *(inchangé)* |
| Vers le simulateur | Calculer ce que je perds → | Estimer vos pertes actuelles |
| Fin du simulateur | Connaître mon chiffre exact → | Réserver un audit |
| Envoi du formulaire d'audit | Envoyer ma demande d'audit | Envoyer la demande |

### 3.2 Titres et descriptions (balises `title` et `description`)

| Page | Actuel | Proposé |
|---|---|---|
| `/` title | Firmsup - Gérez. Facturez. Grandissez. | Firmsup - Automatisation des tâches administratives et commerciales pour PME |
| `/` description | 9 systèmes IA centralisés sur un socle unique. Firmsup fait gagner du temps et de l'argent aux entreprises. | Firmsup met en place 9 systèmes d'automatisation sur les outils de votre PME : tri des e-mails, relances, devis, factures, assistance client. |
| `/produits` title | Les 9 systèmes IA - Firmsup | Les 9 systèmes - Firmsup |
| `/produits` description | Triage des mails, qualification des leads, devis, relances, support, reporting : 9 systèmes IA qui travaillent à votre place, 24h/24. | Tri des e-mails, qualification des prospects, devis, relances, assistance, synthèse d'activité : 9 systèmes qui fonctionnent 24h/24. |
| `/comment-ca-marche` title | Comment ça marche - Firmsup | Notre méthode - Firmsup |
| `/comment-ca-marche` description | De l'audit à l'automatisation en 4 étapes. On se branche sur vos outils existants, sans migration, et vos systèmes restent à vous. | De l'audit au suivi, 4 étapes. Les systèmes se connectent à vos outils existants, sans migration, et restent votre propriété. |
| `/ce-que-ca-vous-rapporte` title | Combien vous coûte votre back-office ? - Firmsup | Simulateur : le coût de vos tâches administratives - Firmsup |
| `/ce-que-ca-vous-rapporte` description | Six réglages, trente secondes : calculez ce que votre entreprise paie chaque mois pour des tâches administratives qu'une machine fait mieux. | Estimez en quelques réglages ce que les tâches administratives coûtent chaque mois à votre entreprise. *(voir point 14 : « six »)* |
| `/tarifs` description | Une seule offre, les 9 systèmes IA. Mise en place à partir de 1 000 € HT, abonnement mensuel chiffré à l'audit, sans options cachées. | Une offre unique, les 9 systèmes inclus. Mise en place à partir de 1 000 € HT, abonnement mensuel chiffré lors de l'audit, sans option cachée. |
| `/faq` description | Les questions qu'on nous pose vraiment : fonctionnement, compatibilité avec vos outils, confiance et données, vos équipes, résultats, tarifs et engagement. | Les réponses aux questions des dirigeants : offre, mise en place, outils, sécurité des données, équipes, résultats, tarifs et engagement. |
| `/audit` title | Réservez votre audit de 30 minutes - Firmsup | Réserver un audit de 30 minutes - Firmsup |
| `/demo` description | Voyez Firmsup en action : devis, facturation, relances, reporting. Les 9 systèmes en quelques minutes. | *(dépend du point bloquant 1)* |
| `/contact` description | Une question sur Firmsup, un besoin de démo ou un partenariat ? Écrivez-nous, notre équipe vous répond vite. | Une question sur Firmsup, une demande de démonstration ou de partenariat : écrivez-nous. |
| `/about` description | La gestion d'entreprise n'a pas à être compliquée. Pourquoi Firmsup existe, et comment on travaille : audit, conception sur mesure, déploiement. | Pourquoi Firmsup existe et comment nous travaillons : audit, plan de mise en place, mise en place, suivi. |

Les titres et descriptions des pages légales sont déjà conformes.

### 3.3 Barre de navigation

| Actuel | Proposé | Motif |
|---|---|---|
| Solution | Les 9 systèmes | Même terme que la page |
| Comment ça marche | Notre méthode | « ça », oral |
| Ce que ça vous rapporte | Simulateur | « ça », oral |
| Tarifs / FAQ | *(inchangés)* | |
| Sous-menu : Les 4 étapes | Les 4 étapes *(inchangé)* | |
| Sous-menu : On s'adapte à vos outils | Compatibilité avec vos outils | « on » |
| Sous-menu : Les outils compatibles | Liste des outils compatibles | |
| Sous-menu : À qui appartiennent les systèmes ? | Propriété des systèmes | |
| Sous-menu : Ce qu'on ne fait pas | Ce que nous ne faisons pas | « on » |
| Sous-menu : Voir la page complète | *(inchangé)* | |
| Libellé d'accessibilité « Main navigation » | Navigation principale | Anglais |
| Libellé d'accessibilité « Firmsup home » | Accueil Firmsup | Anglais |
| Libellé d'accessibilité « Sections de Comment ça marche » | Sections de la page Notre méthode | |

Les adresses `/comment-ca-marche` et `/ce-que-ca-vous-rapporte` contiennent aussi « ça ». Les changer (par exemple `/methode`, `/simulateur`) fait perdre l'historique de référencement, sauf redirections permanentes. Je recommande de garder les adresses actuelles et de ne changer que les libellés.

### 3.4 Pied de page

| Actuel | Proposé |
|---|---|
| Gérez, facturez, grandissez. La plateforme tout-en-un pour les entrepreneurs. | Automatisation des tâches administratives et commerciales pour les PME. *(voir points 3 et 4)* |
| Colonne « Produit » : Solution · Comment ça marche · Ce que ça vous rapporte · Tarifs | « Offre » : Les 9 systèmes · Notre méthode · Simulateur · Tarifs |
| Colonne « Coordonnées » : À propos · Contact · e-mail | « Entreprise » : À propos · Contact · e-mail |
| Colonne « Ressources » : FAQ · Démo · Support | FAQ · Démonstration · Assistance |
| © 2025 Firmsup. Tous droits réservés. | © 2026 Firmsup. Tous droits réservés. *(idéalement, année calculée automatiquement)* |

### 3.5 Pages d'erreur

| Page | Actuel | Proposé |
|---|---|---|
| 404, surtitre | Erreur 404 | *(inchangé)* |
| 404, texte | Cette page n'existe pas ou a été déplacée. Retournez à l'accueil pour continuer. | Cette page n'existe pas ou a été déplacée. |
| 404, bouton | ← Retour à l'accueil | Retour à l'accueil |
| Erreur, surtitre | Oups | Erreur |
| Erreur, texte | Quelque chose s'est mal passé de notre côté. Réessayez - si le problème persiste, contactez-nous. | Une erreur technique est survenue. Veuillez réessayer. Si le problème persiste, contactez-nous. |
| Erreur critique, texte | L'application a rencontré un problème inattendu. Réessayez ou rechargez la page. | Une erreur technique est survenue. Veuillez réessayer ou recharger la page. |
| Code erreur : … | *(inchangé)* | |

---

## 4. Accueil (`/`)

| Élément | Actuel | Proposé |
|---|---|---|
| Surtitre | SaaS B2B · Pour les entreprises | Automatisation pour PME *(voir point 2)* |
| Titre | Gérez. Automatisez. Grandissez. | *(inchangé)* |
| Texte | Tout ce dont vous avez besoin pour piloter votre activité sans pression : centralisez les infos, devis, factures, triage des mails, qualification des leads, réponses automatiques, et plus. | 9 systèmes d'automatisation, mis en place sur vos outils, prennent en charge les devis, les factures, le tri des e-mails, la qualification des prospects et les réponses courantes. |
| Mention | Entreprise Française à votre service | Entreprise française |
| Surtitre section 2 | Notre objectif | *(inchangé)* |
| Titre section 2 | Votre entreprise mérite de grandir sereinement. | Développer votre entreprise sans alourdir sa gestion. |
| Texte section 2 | Firmsup existe pour une seule raison : aider les entreprises à se développer en leur faisant gagner du temps et gagner de l'argent. | Firmsup aide les PME à se développer en leur faisant gagner du temps et de l'argent. |
| Carte 1, titre | Faire grandir votre entreprise | Développer votre activité |
| Carte 1, texte | Les 9 systèmes, centralisés sur un socle unique, qualifient vos leads et vous aident à transformer plus d'opportunités en clients. | Les 9 systèmes, reliés à un même socle, qualifient vos prospects et augmentent la part d'opportunités transformées en clients. |
| Carte 2, titre | Vous faire gagner du temps | Gagner du temps |
| Carte 2, texte | Devis, factures, relances, triage des mails et réponses automatiques : jusqu'à 10 h par semaine récupérées sur l'administratif. | Devis, factures, relances, tri des e-mails et réponses automatiques : jusqu'à 10 heures par semaine récupérées sur les tâches administratives. *(voir point 13)* |
| Carte 3, titre | Vous faire gagner de l'argent | Améliorer votre trésorerie |
| Carte 3, texte | Des factures payées plus vite grâce aux relances automatiques, zéro oubli, et une vision claire de votre trésorerie. | Des factures payées plus vite grâce aux relances automatiques, aucun oubli et une vision claire de votre trésorerie. |

---

## 5. Les 9 systèmes (`/produits`)

### En-tête et conclusion

| Élément | Actuel | Proposé |
|---|---|---|
| Surtitre | 9 systèmes IA | Les 9 systèmes |
| Titre | Des systèmes qui travaillent à votre place, 24h/24 | Des systèmes qui travaillent pour vous, 24h/24 |
| Texte | Chaque système règle un problème précis et se mesure en heures gagnées. Ensemble, ils transforment votre façon de travailler. | Chaque système traite un problème précis et se mesure en heures gagnées. |
| Titre « total » | Ce que ça représente au total | Le gain total |
| Texte « total » | Entre 6 et 10 heures par semaine selon les systèmes déployés, et surtout des affaires qui ne partent plus par la fenêtre. Les gains ne s'additionnent pas système par système : ils se recouvrent largement, parce qu'ils portent souvent sur les mêmes moments de votre journée. | Entre 6 et 10 heures par semaine selon les systèmes mis en place, et moins d'affaires perdues. Les gains ne s'additionnent pas : ils se recoupent, car plusieurs systèmes interviennent sur les mêmes tâches. |
| Titre final | Les 9 systèmes. Dans le bon ordre. | Les 9 systèmes, dans le bon ordre |
| Texte final | Vous recevez les 9. L'audit définit l'ordre d'installation le plus rentable pour votre entreprise, en 30 minutes. | Les 9 systèmes sont inclus. L'audit de 30 minutes définit l'ordre de mise en place le plus rentable pour votre entreprise. |

### Noms et catégories des systèmes

Le même nom doit servir sur `/produits`, dans le simulateur et dans la FAQ.

| # | Catégorie actuelle | Nom actuel | Catégorie proposée | Nom proposé |
|---|---|---|---|---|
| 01 | Email | Triage de mails automatique | E-mails | Tri automatique des e-mails |
| 02 | Acquisition | La Mine d'or | Prospection | La Mine d'or : réactivation des contacts dormants |
| 03 | Relance | Relance intelligente | Relance | Relance des prospects |
| 04 | Vente | Devis & relance commerciale *(simulateur : « Devis & relance »)* | Vente | Devis et relance commerciale |
| 05 | Client | Onboarding & fidélisation | Clients | Accueil et fidélisation des clients |
| 06 | Trésorerie | Relance des impayés | *(inchangé)* | *(inchangé)* |
| 07 | Support | Support intelligent | Assistance | Assistance client |
| 08 | Admin | Back-office invisible | Administratif | Traitement des documents |
| 09 | Pilotage | Reporting interne | Pilotage | Synthèse d'activité hebdomadaire |

### Fiches des systèmes

Structure conservée : accroche, « Le problème », « La solution », « Gain estimé ». Tous les chiffres sont inchangés.

**01 — Tri automatique des e-mails**
- Accroche. *Actuel :* Chaque mail entrant est lu, classé, priorisé et scoré - urgent, lead chaud, relance ou bruit - avant même que vous ouvriez votre boîte. → *Proposé :* Chaque e-mail entrant est lu, classé, noté et hiérarchisé (urgent, prospect intéressé, relance, sans intérêt) avant que vous ouvriez votre messagerie.
- Problème. *Actuel :* Vous ouvrez 80 mails par jour pour en traiter 6 qui comptent vraiment. Le devis à 12 000 € est enterré entre une newsletter et une facture EDF, et vous le voyez trois jours trop tard. → *Proposé :* Vous ouvrez 80 e-mails par jour pour en traiter 6 qui comptent. Une demande de devis à 12 000 € se perd entre une lettre d'information et une facture d'électricité, et vous la voyez trois jours trop tard.
- Solution. *Actuel :* L'agent lit chaque mail, comprend l'intention, attribue un score de 0 à 10, range au bon endroit et vous alerte uniquement sur ce qui mérite votre attention. Le reste est classé sans que vous le voyiez passer. → *Proposé :* Le système lit chaque e-mail, identifie son objet, lui attribue une note de 0 à 10, le classe et ne vous alerte que sur ce qui demande votre attention. Le reste est classé automatiquement.
- Gain. *Actuel :* un délai de réponse qui passe de 2 jours à 2 minutes, et plus un seul devis enterré dans la masse. → *Proposé :* un délai de réponse ramené de 2 jours à 2 minutes, et plus aucune demande de devis perdue.

**02 — La Mine d'or**
- Accroche. *Actuel :* Vos anciens prospects « non » et vos contacts dormants sont réveillés automatiquement, au bon moment, avec le bon message. → *Proposé :* Vos anciens prospects et vos contacts inactifs sont recontactés automatiquement, au bon moment, avec un message adapté.
- Problème. *Actuel :* Vous avez 400 contacts dans un CRM, un Excel ou une boîte mail qui n'ont jamais rien donné. Vous savez qu'il y a de l'argent dedans. Vous ne les rappellerez jamais - pas le temps. → *Proposé :* Vous avez 400 contacts, dans un CRM, un tableur ou une messagerie, qui n'ont jamais abouti. Ils représentent un potentiel réel, mais personne n'a le temps de les recontacter.
- Solution. *Actuel :* Le système ressort chaque contact refroidi, reconstruit son contexte (qu'est-ce qu'il voulait, pourquoi c'est tombé à l'eau), et relance avec un message qui tient debout. Un « non » d'il y a 8 mois n'est souvent qu'un « pas maintenant ». → *Proposé :* Le système identifie chaque contact inactif, retrouve son historique (son besoin, la raison de l'échec) et le relance avec un message pertinent. Un refus d'il y a 8 mois signifie souvent « pas maintenant ».
- Gain. *Actuel :* du chiffre d'affaires sur une base déjà payée. C'est le système au meilleur ROI immédiat : zéro coût d'acquisition. → *Proposé :* du chiffre d'affaires tiré d'une base de contacts déjà constituée, sans coût d'acquisition. C'est le système au retour sur investissement le plus rapide.

**03 — Relance des prospects**
- Accroche. *Actuel :* 3 à 5 relances multicanal partent toutes seules, s'espacent intelligemment et s'arrêtent net dès que le prospect répond. → *Proposé :* 3 à 5 relances par e-mail, LinkedIn ou SMS partent automatiquement, à intervalles adaptés, et s'arrêtent dès que le prospect répond.
- Problème. *Actuel :* 80 % des ventes se font entre la 4ᵉ et la 12ᵉ relance. Vous, vous en faites une, parfois deux. Pas par flemme - parce que relancer 30 personnes à la main, personne ne le tient sur la durée. → *Proposé :* 80 % des ventes se concluent entre la 4ᵉ et la 12ᵉ relance *(voir point 13)*. La plupart des entreprises n'en font qu'une ou deux, car relancer 30 personnes à la main n'est pas tenable dans la durée.
- Solution. *Actuel :* Chaque prospect entre dans une séquence adaptée à son score. Le système relance par mail, LinkedIn ou SMS, et coupe immédiatement à la première réponse. Aucun contact n'est oublié, aucun n'est harcelé. → *Proposé :* Chaque prospect suit une séquence adaptée à sa note. Le système relance par e-mail, LinkedIn ou SMS et s'arrête à la première réponse. Aucun contact n'est oublié ni sollicité à l'excès.
- Gain. *Actuel :* zéro lead perdu par oubli - et aucun prospect harcelé pour autant. → *Proposé :* aucun prospect perdu par oubli, aucun prospect sollicité à l'excès.

**04 — Devis et relance commerciale**
- Accroche. *Actuel :* Le devis part le jour même, puis se relance seul à J+3, J+7 et J+14 jusqu'à la signature. → *Proposé :* Le devis est envoyé le jour même, puis relancé automatiquement à J+3, J+7 et J+14 jusqu'à la signature.
- Problème. *Actuel :* Le devis met 4 jours à partir parce que vous le faites le soir. Puis il dort. Vous n'osez pas relancer trois fois - vous avez peur de « faire lourd ». Résultat : le client signe chez celui qui a relancé. → *Proposé :* Le devis part au bout de 4 jours, faute de temps pour le rédiger, puis reste sans suite. Relancer trois fois paraît insistant. Résultat : le client signe avec le concurrent qui a relancé.
- Solution. *Actuel :* Le devis est généré et envoyé dans la foulée du rendez-vous, puis relancé automatiquement selon un rythme calibré. Une réponse « trop cher » déclenche un hand-off vers vous ; un silence après trois relances déclenche une alerte. → *Proposé :* Le devis est rédigé et envoyé juste après le rendez-vous, puis relancé selon un calendrier défini. Une objection sur le prix vous est transmise ; une absence de réponse après trois relances déclenche une alerte.
- Gain. *Actuel :* un taux de signature qui monte mécaniquement, sans que vous ayez à faire le gendarme. → *Proposé :* un taux de signature plus élevé, sans relance manuelle de votre part.

**05 — Accueil et fidélisation des clients**
- Accroche. *Actuel :* Dès le paiement, le nouveau client reçoit son accueil, ses documents et ses accès sans que vous touchiez à rien - et le système vous prévient s'il décroche. → *Proposé :* Dès le paiement, le nouveau client reçoit son message d'accueil, ses documents et ses accès, sans intervention de votre part. Le système vous alerte si son engagement baisse.
- Problème. *Actuel :* Le client signe, et là… silence radio pendant une semaine. C'est exactement le moment où le doute s'installe. Et six mois plus tard, quand il part, vous l'apprenez le jour où il vous le dit. → *Proposé :* Après la signature, le client reste une semaine sans nouvelles : c'est le moment où le doute s'installe. Six mois plus tard, vous apprenez son départ le jour où il vous l'annonce.
- Solution. *Actuel :* Le paiement déclenche toute la séquence d'accueil, les demandes d'avis Google au bon moment, et les signaux de désengagement remontent avant qu'il soit trop tard. → *Proposé :* Le paiement déclenche la séquence d'accueil et, au bon moment, la demande d'avis Google. Les signes de désengagement vous sont signalés à temps.
- Gain. *Actuel :* un churn détecté avant qu'il coûte, et des avis Google demandés au bon moment. → *Proposé :* les départs de clients anticipés, et des avis Google demandés au bon moment.

**06 — Relance des impayés**
- Accroche. *Actuel :* Chaque facture échue est relancée toute seule, avec le bon ton au bon moment - et vous ne découvrez plus un retard de trois mois en ouvrant votre balance. → *Proposé :* Chaque facture échue est relancée automatiquement, sur le ton adapté. Vous ne découvrez plus un retard de trois mois en consultant votre balance.
- Problème. *Actuel :* Vos factures partent, et après ? Personne ne suit. Relancer un client qui vous doit 18 000 € est un moment désagréable, alors on le repousse - et plus on le repousse, plus c'est difficile. Résultat : vous financez la trésorerie de vos clients avec la vôtre, et une partie ne rentrera jamais. → *Proposé :* Une fois les factures envoyées, personne n'en assure le suivi. Relancer un client qui vous doit 18 000 € est délicat, donc la relance est repoussée, et devient plus difficile avec le temps. Vous financez ainsi la trésorerie de vos clients, et une partie des sommes n'est jamais recouvrée.
- Solution. *Actuel :* Le système suit chaque échéance et relance selon un rythme gradué : un rappel courtois à J+3, plus ferme à J+15, une mise en demeure préparée à J+45. Le ton monte, jamais vous. Les gros encours et les retards inhabituels vous remontent avant qu'ils deviennent des pertes. → *Proposé :* Le système suit chaque échéance et relance de façon graduée : rappel courtois à J+3, relance ferme à J+15, mise en demeure préparée à J+45. Les encours importants et les retards inhabituels vous sont signalés avant de devenir des pertes.
- Gain. *Actuel :* le seul levier qui rapporte du cash immédiat et non du chiffre d'affaires futur - pas de probabilité, de l'argent qui rentre plus vite. → *Proposé :* un gain de trésorerie immédiat : des sommes déjà dues, encaissées plus vite.

**07 — Assistance client**
- Accroche. *Actuel :* Les questions courantes reçoivent une vraie réponse en 30 secondes, les cas complexes atterrissent chez le bon humain, les urgences vous sonnent. → *Proposé :* Les questions courantes reçoivent une réponse en 30 secondes, les cas complexes sont transmis à la bonne personne, les urgences vous sont signalées immédiatement.
- Problème. *Actuel :* 70 % des demandes que vous recevez sont les mêmes cinq questions. Vous y répondez pour la 400ᵉ fois. Pendant ce temps, la vraie urgence attend dans la file. → *Proposé :* 70 % des demandes reçues portent sur les cinq mêmes questions *(voir point 13)*. Pendant que votre équipe y répond, les urgences attendent.
- Solution. *Actuel :* L'agent puise dans votre documentation et votre historique pour répondre juste, escalade dès qu'il y a un doute, et distingue une question banale d'un client sur le point de partir. → *Proposé :* Le système s'appuie sur votre documentation et votre historique pour répondre avec précision. Il transmet la demande à un membre de l'équipe au moindre doute et distingue une question courante d'un client sur le point de partir.
- Gain. *Actuel :* une vraie réponse en 30 secondes sur la majorité des demandes - et la vraie urgence qui ne dort plus dans la file. → *Proposé :* une réponse en 30 secondes pour la majorité des demandes, et des urgences traitées en priorité.

**08 — Traitement des documents**
- Accroche. *Actuel :* Factures, devis, contrats et pièces jointes sont lus, extraits, classés et injectés dans vos outils - sans une seule ressaisie. → *Proposé :* Factures, devis, contrats et pièces jointes sont lus, leurs données extraites et classées dans vos outils, sans ressaisie.
- Problème. *Actuel :* L'administratif se fait le soir et le week-end. Vous recopiez les mêmes chiffres d'un PDF vers un Excel vers un logiciel de compta. C'est long, c'est ingrat, et une erreur de saisie coûte cher. → *Proposé :* Les tâches administratives se font le soir et le week-end. Les mêmes chiffres sont recopiés d'un PDF vers un tableur, puis vers le logiciel comptable. C'est long, et une erreur de saisie coûte cher.
- Solution. *Actuel :* Chaque document entrant est lu, ses données extraites, vérifiées et poussées automatiquement au bon endroit. Vous ne ressaisissez plus jamais rien. → *Proposé :* Chaque document reçu est lu ; ses données sont extraites, vérifiées et transmises automatiquement au bon outil. Plus aucune ressaisie.
- Gain. *Actuel :* plus une seule ressaisie, donc plus une seule erreur de recopie. C'est celui qu'on installe en premier dans 8 cas sur 10. → *Proposé :* aucune ressaisie, donc aucune erreur de recopie. C'est le système mis en place en premier dans 8 cas sur 10.

**09 — Synthèse d'activité hebdomadaire**
- Accroche. *Actuel :* Vos appels, mails et chiffres de la semaine sont résumés et triés automatiquement - un récap clair vous attend chaque lundi à 8h. → *Proposé :* Vos appels, e-mails et chiffres de la semaine sont résumés automatiquement. Une synthèse vous est envoyée chaque lundi à 8h.
- Problème. *Actuel :* Vous pilotez au feeling parce que les données sont éclatées entre cinq outils. Personne ne prend le temps de faire un vrai point. Et les infos dites en réunion s'évaporent dans les 48h. → *Proposé :* Les données sont dispersées entre cinq outils : les décisions se prennent à l'intuition. Personne ne prend le temps de faire le point, et les informations échangées en réunion se perdent en 48h.
- Solution. *Actuel :* Le système agrège tout, résume ce qui compte et vous envoie un rapport lisible - ce qui a bougé, ce qui bloque, où est l'argent. → *Proposé :* Le système rassemble les données, en résume l'essentiel et vous envoie un rapport clair : évolutions, points de blocage, chiffre d'affaires en jeu.
- Gain. *Actuel :* des décisions prises sur des chiffres, plus sur une impression. → *Proposé :* des décisions fondées sur des chiffres.

---

## 6. Notre méthode (`/comment-ca-marche`)

### En-tête et 4 étapes

| Élément | Actuel | Proposé |
|---|---|---|
| Surtitre | Notre process | Notre méthode |
| Titre | De l'audit à l'automatisation en 4 étapes | De l'audit au suivi, en 4 étapes |
| Texte | Un process clair, sans jargon technique. Vous savez à chaque moment où on en est. | Une méthode claire, sans jargon technique. Vous savez à tout moment où en est le projet. |
| 01 titre | Audit | *(inchangé)* |
| 01 accroche | 30 minutes pour identifier les 3 tâches qui vous coûtent le plus cher. Vous repartez avec le diagnostic, que vous travailliez avec nous ou non. | 30 minutes pour identifier les 3 tâches qui vous coûtent le plus. Le diagnostic vous est remis, que vous travailliez avec nous ou non. |
| 01 texte | On analyse vos processus et on identifie les 3 tâches qui vous coûtent le plus de temps. Sans engagement. | Nous analysons vos processus et identifions les 3 tâches qui mobilisent le plus de temps. Sans engagement. |
| 01 détail | Durée : 30 minutes · Format : visio ou téléphone · Résultat : un diagnostic clair avec les 3 automatisations prioritaires. | Durée : 30 minutes · Format : visioconférence ou téléphone · Résultat : un diagnostic et les 3 automatisations prioritaires. |
| 02 titre | Le plan de bataille | Le plan de mise en place *(voir point 9)* |
| 02 accroche | On vous montre exactement ce qu'on va installer, sur quels outils, et ce que ça vous rapporte - avant que vous ayez signé quoi que ce soit. | Vous savez précisément ce qui sera mis en place, sur quels outils, et le gain attendu, avant toute signature. |
| 02 texte | Vous repartez de l'audit avec un plan écrit : l'ordre d'installation des 9 systèmes, le socle qui va les héberger, la liste de vos outils qu'on branche dessus, le gain de temps chiffré et le prix. Pas de « on verra en route ». Vous validez, ou pas. | Après l'audit, vous recevez un plan écrit : l'ordre de mise en place des 9 systèmes, le socle retenu, la liste des outils à connecter, le gain de temps chiffré et le prix. Rien n'est laissé à préciser plus tard. Vous décidez ensuite de valider ou non. *(voir point 8 : « repartez de l'audit » contre « 3 à 5 jours »)* |
| 02 détail | Durée : 3 à 5 jours · Format : un document clair, sans jargon · Résultat : un plan validé avec un chiffrage précis et zéro zone d'ombre. | Durée : 3 à 5 jours · Format : un document écrit, sans jargon · Résultat : un plan chiffré, validé par vous. |
| 03 titre | L'installation | La mise en place |
| 03 accroche | On branche les systèmes sur vos outils existants. Vous continuez à travailler normalement pendant qu'on construit. | Les systèmes sont connectés à vos outils existants. Votre activité se poursuit normalement pendant la mise en place. |
| 03 texte | On configure, on connecte, on teste en conditions réelles sur vos vrais dossiers. Rien n'est mis en production tant que ça n'a pas tourné correctement devant vous. Vous n'avez ni logiciel à apprendre, ni équipe à former, ni habitude à changer. | Nous configurons, connectons et testons les systèmes sur vos dossiers réels. Rien n'est mis en service avant d'avoir fonctionné correctement devant vous. Aucun logiciel à apprendre, aucune équipe à former, aucune habitude à changer. |
| 03 détail | Durée : 2 à 4 semaines selon le nombre de systèmes · Format : on travaille, vous validez à chaque jalon · Résultat : vos systèmes tournent, sur vos outils, avec vos données. | Durée : 2 à 4 semaines selon le nombre de systèmes *(voir point 7)* · Format : vous validez chaque étape · Résultat : vos systèmes fonctionnent sur vos outils, avec vos données. |
| 04 titre | Le pilotage | Le suivi |
| 04 accroche | Une fois lancé, on surveille, on corrige et on améliore. Vous, vous regardez les heures revenir. | Une fois les systèmes en service, nous les surveillons, les corrigeons et les améliorons. |
| 04 texte | Un système d'automatisation, ce n'est pas un meuble qu'on livre et qu'on oublie. Vos process bougent, vos outils se mettent à jour, vos volumes changent. On surveille les erreurs, on ajuste les réglages, et vos 9 systèmes restent alignés sur votre activité. | Un système d'automatisation demande un suivi : vos processus évoluent, vos outils sont mis à jour, vos volumes changent. Nous surveillons les erreurs et ajustons les réglages pour que vos 9 systèmes restent adaptés à votre activité. |
| 04 détail | Durée : en continu · Format : rapport mensuel + interlocuteur unique · Résultat : des systèmes qui restent alignés sur votre activité, mois après mois. | Durée : en continu · Format : rapport mensuel et interlocuteur unique · Résultat : des systèmes adaptés à votre activité dans la durée. |

### Vos outils et le socle

| Élément | Actuel | Proposé |
|---|---|---|
| Surtitre | Vos outils, pas les nôtres | *(inchangé)* |
| Titre | Vous ne changez pas d'outils. On s'adapte aux vôtres. | Vous gardez vos outils. Les systèmes s'y adaptent. |
| Paragraphe 1 | La plupart des projets d'automatisation échouent pour une raison bête : on demande à l'entreprise de tout migrer. Nous, on fait l'inverse. | La plupart des projets d'automatisation échouent pour une raison simple : ils imposent à l'entreprise de changer d'outils. Notre approche est inverse. |
| Paragraphe 2 | Vos outils fonctionnent. Vos équipes les connaissent. Votre historique est dedans. Il n'y a aucune raison de tout jeter - et c'est même la meilleure façon de faire capoter un projet. | Vos outils fonctionnent, vos équipes les maîtrisent et votre historique s'y trouve. Les remplacer n'apporte rien et met le projet en risque. |
| Paragraphe 3 | On garde tout, et on connecte. Vos systèmes viennent se brancher sur ce que vous utilisez déjà, en arrière-plan. Personne ne change ses habitudes. | Nous conservons vos outils et y connectons les systèmes, en arrière-plan. Personne ne change ses habitudes. |
| Titre | Le socle : une seule source de vérité | Le socle : un point central pour vos données |
| Paragraphe | Le problème n'est pas vos outils. C'est qu'ils ne se parlent pas. Un client dans Gmail, son devis dans un Excel, sa facture dans le logiciel de compta, ses échanges dans WhatsApp - et personne n'a la vue complète. | Vos outils ne sont pas en cause : ils ne communiquent pas entre eux. Un client dans Gmail, son devis dans un tableur, sa facture dans le logiciel comptable, ses échanges dans WhatsApp : personne n'a de vue d'ensemble. |
| Paragraphe | On choisit avec vous un socle central - souvent Notion , HubSpot ou Salesforce selon votre taille et votre budget - qui devient la mémoire de l'entreprise. Tous vos outils y déversent leurs informations, et les systèmes IA travaillent à partir de là. | Nous choisissons avec vous un socle, souvent Notion, HubSpot ou Salesforce selon votre taille et votre budget *(voir point 10)*, qui centralise les informations de l'entreprise. Tous vos outils l'alimentent, et les systèmes travaillent à partir de lui. |
| Paragraphe | Concrètement : vous continuez à envoyer vos mails depuis Gmail et vos devis depuis votre logiciel habituel. Mais tout arrive au même endroit, à jour, sans que personne ne recopie quoi que ce soit. | Concrètement, vous continuez à envoyer vos e-mails depuis Gmail et vos devis depuis votre logiciel habituel. Toutes les informations sont réunies au même endroit, à jour, sans ressaisie. |
| Titre | Quel socle pour qui | Quel socle pour quelle entreprise |
| Notion | Petites structures, artisans, indépendants — Souple, peu cher, on modèle exactement votre métier | Petites structures, artisans, indépendants — Souple, économique, adapté précisément à votre métier |
| HubSpot | PME avec une équipe commerciale — Le meilleur rapport puissance/simplicité, version gratuite solide | PME dotées d'une équipe commerciale — Bon équilibre entre fonctionnalités et simplicité, version gratuite complète |
| Salesforce | Structures qui l'ont déjà, ou gros volumes — Ultra-puissant, on se branche sur l'existant | Entreprises déjà équipées, ou volumes importants — Très complet ; nous utilisons votre installation existante |
| Autres | Si vous en avez déjà un qui tourne — On ne migre pas : on l'utilise comme socle | Si vous en utilisez déjà un — Pas de migration : il devient votre socle |

### Outils compatibles

| Élément | Actuel | Proposé |
|---|---|---|
| Bandeau | Ils sont déjà branchés | Exemples d'outils compatibles *(voir point 12)* |
| Titre | Plus de 100 outils déjà branchés. Le vôtre est probablement dedans. | Plus de 100 outils compatibles. *(chiffre à vérifier, point 12)* |
| Catégorie | Mail & agenda | E-mail et agenda |
| Catégorie | Messagerie & téléphonie / Devis, facturation & compta / Paiement & banque / Documents & signature / Support client / Métier & e-commerce | Messagerie et téléphonie / Devis, facturation et comptabilité / Paiement et banque / Documents et signature / Assistance client / Logiciels métier et commerce en ligne |
| Titre | Votre outil n'est pas dans la liste ? | *(inchangé)* |
| Texte | C'est probablement qu'on ne l'a pas encore écrit. On se branche sur tout outil disposant d'une API - et pour les autres, il y a presque toujours une solution : export automatisé, connecteur sur mesure, ou passerelle intermédiaire. | La liste n'est pas exhaustive. Nous connectons tout outil disposant d'une interface de programmation (API). Pour les autres, une solution existe presque toujours : export automatisé, connecteur sur mesure ou passerelle. |
| Texte | Le seul cas où on vous le dira franchement, c'est quand un outil est réellement fermé. Et là, on vous le dit dès l'audit - pas après signature. | Si un outil est réellement fermé, nous vous le signalons dès l'audit, avant toute signature. |
| Lien | Dites-nous quels outils vous utilisez → réponse sous 24h | Indiquez-nous vos outils : réponse sous 24h *(voir point 6)* |

### Propriété des systèmes

| Élément | Actuel | Proposé |
|---|---|---|
| Surtitre | La question que personne n'ose poser | Propriété et réversibilité |
| Titre | À qui appartiennent les systèmes ? | *(inchangé)* |
| Réponse | À vous. Entièrement. | À vous, entièrement. |
| Texte | C'est la peur légitime avec n'importe quel prestataire : « et si je pars, je perds tout ? » . Alors autant y répondre tout de suite, avant que vous ayez à demander. | C'est une inquiétude légitime face à tout prestataire : que se passe-t-il si vous arrêtez ? Voici la réponse. |
| Texte | Tout tourne sur vos comptes. Votre Gmail, votre HubSpot, votre Notion, votre Stripe. On n'installe rien sur une plateforme à nous dont vous deviendriez dépendant. Les systèmes vivent chez vous, pas chez nous. | Tout fonctionne sur vos comptes : Gmail, HubSpot, Notion, Stripe. Rien n'est installé sur une plateforme Firmsup dont vous deviendriez dépendant. |
| Texte | Vos données restent vos données. Elles ne transitent pas par un serveur Firmsup, on ne les revend pas, on ne les utilise pas ailleurs. Vous gardez la main sur tous les accès, et vous pouvez nous les retirer en un clic. | Vos données vous appartiennent. Elles ne transitent pas par un serveur Firmsup, ne sont ni revendues ni réutilisées. Vous contrôlez tous les accès et pouvez nous les retirer à tout moment. |
| Texte | Si vous partez, tout continue de tourner. Vous récupérez la documentation complète de vos systèmes et les accès administrateur. Rien ne s'éteint le jour où on arrête de travailler ensemble - ce serait une prise d'otage, pas un partenariat. | Si vous arrêtez, les systèmes continuent de fonctionner. Vous récupérez leur documentation complète et les accès administrateur. |
| Bandeau ⚠️ | Données hébergées en Europe · RGPD respecté · Aucun transfert hors UE | **À revoir sur le fond (point bloquant 2).** Proposition prudente : « RGPD respecté · Localisation de chaque outil fournie sur demande » |
| Texte ⚠️ | Vos données clients ne quittent pas le territoire européen. Sur demande, on vous fournit la liste précise des outils utilisés et leur localisation d'hébergement. | **Première phrase à retirer ou à vérifier** (HubSpot, Salesforce et Notion sont américains). Seconde phrase : « Sur demande, nous vous fournissons la liste des outils utilisés et leur lieu d'hébergement. » |
| Phrase finale | On préfère que vous restiez parce que ça marche, pas parce que vous êtes coincé. | Nous souhaitons que vous restiez pour les résultats obtenus, pas par contrainte. |

### Ce que nous ne faisons pas

| Élément | Actuel | Proposé |
|---|---|---|
| Surtitre | Soyons clairs | Notre périmètre |
| Titre | Ce qu'on ne fait pas | Ce que nous ne faisons pas |
| Texte | La plupart des agences IA vous promettent tout. Nous, on préfère vous dire tout de suite où s'arrête notre travail - ça vous évite de payer pour la mauvaise chose. | Voici précisément où s'arrête notre travail, pour que vous ne payiez que ce qui vous est utile. |
| Point 1 | On ne fait pas de publicité. Ni Google Ads, ni Meta, ni LinkedIn Ads. | Pas de publicité en ligne : ni Google Ads, ni Meta, ni LinkedIn Ads. |
| Point 2 | On ne fait pas de SEO ni de création de contenu. On ne vous fera pas remonter dans Google. | Pas de référencement naturel ni de création de contenu. |
| Point 3 | On ne fait pas de prospection de masse. Pas de cold emailing à 10 000 adresses achetées. | Pas de prospection de masse, ni d'envoi d'e-mails à des fichiers d'adresses achetés. |
| Point 4 | On ne remplace personne. Vos équipes gardent leur travail - elles arrêtent juste de faire la partie ingrate. | Aucun remplacement de personnel. Vos équipes conservent leur poste et sont déchargées des tâches répétitives. |
| Titre | Alors on fait quoi, exactement ? | Ce que nous faisons |
| Texte | Tout ce qui se passe une fois que le lead existe. | Tout ce qui suit l'arrivée d'un prospect. |
| Texte | Le trier, le qualifier en moins de 5 minutes, le relancer sans jamais l'oublier, sortir le devis le jour même, le relancer jusqu'à la signature, accueillir le nouveau client, répondre à ses questions, classer les documents et vous dire chaque lundi où en est votre activité. | Le trier, le qualifier en moins de 5 minutes, le relancer sans oubli, envoyer le devis le jour même et le relancer jusqu'à la signature, accueillir le nouveau client, répondre à ses questions, classer les documents et vous adresser chaque lundi une synthèse de votre activité. |
| Texte | Autrement dit : on ne crée pas la demande, on fait en sorte que vous n'en perdiez plus une seule . Aujourd'hui, jusqu'à 40 % des leads qui frappent à votre porte ne sont jamais traités correctement. C'est là qu'est l'argent facile - pas dans un budget pub supplémentaire. | Nous ne créons pas la demande : nous faisons en sorte qu'aucune ne soit perdue. Jusqu'à 40 % des prospects qui vous contactent ne sont pas traités correctement *(voir point 13)*. Le gain se trouve là, plus que dans un budget publicitaire supplémentaire. |
| Texte | Si votre vrai problème, c'est de ne pas avoir assez de leads, on vous le dira dès l'audit et on vous orientera vers les bonnes personnes. On ne vous vendra pas un système qui ne réglera pas votre problème. | Si votre difficulté principale est le manque de prospects, nous vous le dirons dès l'audit et vous orienterons vers les bons interlocuteurs. Nous ne vendons pas un système qui ne répond pas à votre besoin. |

---

## 7. Tarifs (`/tarifs`)

| Élément | Actuel | Proposé |
|---|---|---|
| Titre | Une seule offre. Les 9 systèmes. | Une offre unique, les 9 systèmes inclus |
| Texte | Pas de paliers, pas d'options cachées. Une offre tout compris, chiffrée à l'audit - que vous ayez 12 ou 90 salariés. | Ni paliers ni options cachées. Une offre complète, chiffrée lors de l'audit, que vous ayez 12 ou 90 salariés. |
| Carte | L'offre Firmsup · À partir de 1 000 € · HT · mise en place, une seule fois | *(inchangé)* |
| Carte | Abonnement mensuel : sur devis — Chiffré à l'audit, selon votre périmètre - avant toute signature. Engagement 12 mois. | Abonnement mensuel : sur devis — Chiffré lors de l'audit selon votre périmètre, avant toute signature. Engagement de 12 mois. |
| Carte | Les 9 systèmes inclus. Tous. | Les 9 systèmes inclus. |
| Sous le bouton | 30 minutes, sans engagement. On vérifie que ça vaut le coup pour vous avant de parler contrat. | 30 minutes, sans engagement. Nous vérifions l'intérêt pour votre entreprise avant de parler de contrat. |
| Titre | Tout est dedans | Ce qui est inclus |
| Liste « Vos systèmes » | Les 9 systèmes IA, installés et configurés · L'hébergement et le moteur d'automatisation · Tous les connecteurs vers vos outils existants · L'API des modèles IA · La supervision 24/7 avec alerte en cas de panne · La reconstruction des connecteurs quand un éditeur change son API · Hébergement européen, conformité RGPD ⚠️ · La documentation de vos systèmes, tenue à jour | Les 9 systèmes, mis en place et configurés · L'hébergement et le moteur d'automatisation · Les connexions à vos outils existants · L'accès aux modèles d'IA · La surveillance 24h/24 avec alerte en cas de panne · La mise à jour des connexions quand un éditeur modifie son logiciel · Conformité RGPD *(« hébergement européen » : point bloquant 2)* · La documentation de vos systèmes, tenue à jour |
| Liste « Votre suivi » | Support en moins de 12h ouvrées · Un interlocuteur unique nommé, pas un ticket · Panne bloquante prise en charge sous 4h · Les ajustements quand vos process évoluent · Un rapport mensuel chiffré : heures économisées, dossiers traités · Un point trimestriel de 30 minutes · Les nouvelles versions des systèmes, sans surcoût · Réversibilité : vos accès, vos données, votre documentation de sortie à tout moment | Assistance en moins de 12h ouvrées · Un interlocuteur unique, identifié · Panne bloquante prise en charge sous 4h · Les ajustements quand vos processus évoluent · Un rapport mensuel chiffré : heures économisées, dossiers traités · Un point trimestriel de 30 minutes · Les nouvelles versions des systèmes, sans surcoût · Réversibilité : vos accès, vos données et la documentation, à tout moment |
| Titre | Ce qu'on ne vous facture pas - parce que vous le payez déjà | Ce qui n'est pas facturé |
| Texte | Vos licences logicielles restent les vôtres : votre CRM, votre logiciel de compta, votre téléphonie. On ne les remplace pas, on s'y branche. Vous ne payez pas deux fois, et vous ne devenez pas dépendant de nous pour y accéder. | Vos licences logicielles restent à votre nom : CRM, logiciel comptable, téléphonie. Nous ne les remplaçons pas, nous nous y connectons. Vous ne payez pas deux fois et restez maître de vos accès. |
| Texte | La mise en place démarre à 1 000 € et dépend du nombre d'outils à connecter. Le chiffre exact vous est donné à l'audit, avant toute signature - jamais après. | La mise en place démarre à 1 000 € HT et dépend du nombre d'outils à connecter. Son montant exact vous est communiqué lors de l'audit, avant toute signature. |
| Titre | Vous n'avez rien à risquer | Vos garanties |
| Titre | 30 jours pour changer d'avis | Un premier mois d'essai |
| Texte | L'engagement court sur 12 mois, mais le premier mois est un test. Si les systèmes ne tiennent pas ce qu'on a annoncé à l'audit, vous partez. Sans rien payer, sans discussion. | L'engagement est de 12 mois, mais le premier mois vaut période d'essai. Si les systèmes n'atteignent pas les résultats annoncés lors de l'audit, vous pouvez arrêter sans frais. *(« sans frais » : voir point 11)* |
| Titre | La garantie de résultat | *(inchangé)* |
| Texte | Si au bout de 90 jours vos systèmes ne vous ont pas fait gagner le temps annoncé à l'audit, on continue gratuitement jusqu'à ce que ce soit le cas. | Si, après 90 jours, vos systèmes ne vous ont pas fait gagner le temps annoncé lors de l'audit, nous poursuivons gratuitement jusqu'à ce que ce soit le cas. |
| Titre | Un abonnement mensuel, c'est cher ou pas ? | Le coût de l'abonnement, comparé à vos pertes actuelles |
| Texte | Ça dépend uniquement de ce que vous perdez aujourd'hui. Sur une PME de 40 salariés, le back-office coûte environ 10 000 € par mois en temps et en affaires manquées. Faites le calcul sur votre propre entreprise. | Tout dépend de ce que vous perdez aujourd'hui. Dans une PME de 40 salariés, les tâches administratives coûtent environ 10 000 € par mois en temps et en affaires manquées *(voir point 13)*. Estimez ce coût pour votre entreprise. |
| Titre | Les questions qu'on nous pose | Questions fréquentes sur les tarifs *(doublons avec la FAQ : section 12)* |
| Q | Pourquoi « à partir de » 1 000 € pour la mise en place ? — Parce que le coût dépend du nombre d'outils à connecter chez vous. Le chiffre exact vous est donné à l'audit, avant toute signature - jamais après. | Pourquoi « à partir de » 1 000 € ? — Le coût de mise en place dépend du nombre d'outils à connecter. Le montant exact vous est communiqué lors de l'audit, avant toute signature. |
| Q | Que se passe-t-il pendant le premier mois ? — C'est un mois de test. Si les systèmes ne tiennent pas ce qu'on a annoncé à l'audit, vous partez dans les 30 jours - sans rien payer, sans discussion. | Que prévoit le premier mois ? — Il vaut période d'essai. Si les systèmes n'atteignent pas les résultats annoncés lors de l'audit, vous pouvez arrêter dans les 30 jours, sans frais *(point 11)*. |
| Q | Et si je ne gagne pas le temps annoncé ? — Si au bout de 90 jours […] on continue gratuitement jusqu'à ce que ce soit le cas. | Que se passe-t-il si le gain de temps annoncé n'est pas atteint ? — Nous poursuivons gratuitement jusqu'à ce qu'il le soit, si l'objectif n'est pas atteint après 90 jours. |
| Q | Dois-je changer de CRM ou de logiciel de compta ? — Non. Vos licences restent les vôtres : on ne remplace pas vos outils, on s'y branche. Vous ne payez pas deux fois et vous ne dépendez pas de nous pour y accéder. | Faut-il changer de CRM ou de logiciel comptable ? — Non. Nous nous connectons à vos outils existants ; vos licences restent à votre nom. |
| Q | Que se passe-t-il si j'arrête au bout des 12 mois ? — Tout continue de tourner : les systèmes vivent sur vos comptes. Vous récupérez vos accès, vos données et la documentation complète de sortie. | Que se passe-t-il si nous arrêtons au terme des 12 mois ? — Les systèmes continuent de fonctionner, car ils sont installés sur vos comptes. Vous conservez vos accès, vos données et la documentation complète. |
| Titre final | On commence par vérifier que ça vaut le coup | Première étape : vérifier l'intérêt pour votre entreprise |
| Texte final | 30 minutes, sans engagement. Vous repartez avec vos heures perdues chiffrées, vos 3 automatisations prioritaires et le prix exact de votre mise en place. Même si vous ne travaillez pas avec nous. | 30 minutes, sans engagement. Vous obtenez le chiffrage de vos heures perdues, vos 3 automatisations prioritaires et le prix exact de votre mise en place *(point 8)*, que vous travailliez avec nous ou non. |

---

## 8. Simulateur (`/ce-que-ca-vous-rapporte`)

| Élément | Actuel | Proposé |
|---|---|---|
| Surtitre | Simulateur | *(inchangé)* |
| Titre | Combien vous coûte votre back-office ? | Combien vous coûtent vos tâches administratives ? |
| Texte | Six réglages, trente secondes. Vous voyez ce que vous payez aujourd'hui pour du travail qu'une machine fait mieux. | Quelques réglages suffisent pour estimer ce que vous coûtent aujourd'hui des tâches qui peuvent être automatisées. *(point 14)* |
| Réglage | Effectif total | *(inchangé)* |
| Réglage | Combien touchent à l'administratif, au commercial ou au support ? | Combien de personnes interviennent sur l'administratif, le commercial ou l'assistance client ? |
| Aide | En général, la moitié de l'effectif. | *(inchangé)* |
| Réglage | Chiffre d'affaires mensuel | *(inchangé)* |
| Réglage | Aujourd'hui, en combien de temps répondez-vous à un nouveau lead ? | En combien de temps répondez-vous aujourd'hui à un nouveau prospect ? |
| Choix | Plus de 24h · Dans la journée · Quelques heures · Moins d'une heure | *(inchangés)* |
| Réglage | Combien de relances par affaire, en moyenne ? | Combien de relances effectuez-vous par affaire, en moyenne ? |
| Choix | 1, parfois 2 · 2 à 3 · 4 et plus | *(inchangés)* |
| Titre | L'impact des 9 systèmes | La contribution de chaque système |
| Texte | Les 9 sont inclus dans l'offre. Décochez-en pour isoler la part de chacun dans votre gain. | Les 9 systèmes sont inclus dans l'offre. Décochez-en un pour mesurer sa part dans le gain. |
| Cases | Noms des systèmes | Mêmes noms que sur `/produits` (section 5) |
| Résultat | Chaque mois, vous perdez | Chaque mois, vous perdez *(inchangé)* |
| Résultat | soit 365 000 € sur l'année | *(inchangé)* |
| Ligne | Temps rendu aux équipes — 95 h/semaine · 2.7 temps pleins | Temps rendu aux équipes — 95 h/semaine · 2,7 équivalents temps plein *(virgule décimale française)* |
| Ligne | Chiffre d'affaires récupéré — +4.3 % de CA, sans publicité | Chiffre d'affaires récupéré — +4,3 % de chiffre d'affaires, sans publicité |
| Message | Cochez un système commercial | Sélectionnez au moins un système commercial |
| Titre | Retour sur investissement | *(inchangé)* |
| Note | Estimation basée sur un coût employeur de 32 € de l'heure et sur les moyennes constatées. Le temps de direction n'est pas compté. Votre chiffre réel, on le mesure à l'audit. | Estimation fondée sur un coût employeur de 32 € de l'heure et sur des moyennes constatées, hors temps de direction. Votre chiffre réel est mesuré lors de l'audit. |
| Bouton | Connaître mon chiffre exact → | Réserver un audit |

---

## 9. Autres pages

### 9.1 Audit (`/audit`)

| Élément | Actuel | Proposé |
|---|---|---|
| Titre | Réservez votre audit | Réserver un audit |
| Texte | 30 minutes, sans engagement. Vous repartez avec vos heures perdues chiffrées et vos 3 automatisations prioritaires - même si vous ne travaillez pas avec nous. | 30 minutes, sans engagement. Vous obtenez le chiffrage de vos heures perdues et vos 3 automatisations prioritaires, que vous travailliez avec nous ou non. |
| Champ | Votre nom * — placeholder « Prénom Nom » | Nom et prénom * — *(placeholder inchangé)* |
| Champ | Votre entreprise * | Entreprise * |
| Champ | Email professionnel * | E-mail professionnel * |
| Champ | Téléphone | *(inchangé)* |
| Champ | Taille de l'entreprise * — Choisir… | Effectif * — Sélectionner… |
| Champ | Vos outils actuels — « Ex. : Gmail, HubSpot, Pennylane, Excel… » | Outils utilisés — *(placeholder inchangé)* |
| Champ | Votre demande * — « Qu'est-ce qui vous coûte le plus de temps aujourd'hui ? Relances, devis, mails, administratif… » | Votre besoin * — « Quelles tâches mobilisent le plus de temps aujourd'hui ? Relances, devis, e-mails, administratif… » |
| Erreur | Merci de saisir une adresse email valide. | Veuillez saisir une adresse e-mail valide. |
| Mention | Après validation, vous choisirez votre créneau directement dans notre agenda. Vos informations ne servent qu'à préparer votre audit. | *(inchangé)* |
| Bouton pendant l'envoi | Envoi en cours… | *(inchangé)* |
| Erreur d'envoi | L'envoi n'a pas abouti. Réessayez dans un instant ou écrivez-nous à … | L'envoi n'a pas abouti. Veuillez réessayer dans quelques instants ou nous écrire à … |
| Confirmation | Demande bien reçue ! | Demande reçue |
| Confirmation | Dernière étape : choisissez le créneau qui vous arrange. | Dernière étape : choisissez votre créneau. |
| Confirmation | On vous recontacte sous 24h ouvrées pour fixer le créneau de votre audit. Vous recevrez un lien pour choisir l'horaire qui vous arrange. | Nous vous recontactons sous 24h ouvrées *(point 6)* pour fixer la date de votre audit. Vous recevrez un lien pour choisir votre horaire. |

### 9.2 Contact (`/contact`)

| Élément | Actuel | Proposé |
|---|---|---|
| Titre | On est là pour vous aider à réussir. | Contacter Firmsup |
| Texte | Une question sur Firmsup, un besoin de démo ou un partenariat ? Notre équipe vous répond vite. Promis. | Une question, une demande de démonstration ou de partenariat : notre équipe vous répond sous [délai à préciser] *(point 6)*. |
| Surtitre / titre | Nous contacter / Envoyez-nous un message | *(inchangés)* |
| Champs | Nom · Email · Sujet · Message | Nom · E-mail · Objet · Message |
| Placeholders | Votre nom · votre@email.com · Dites-nous comment on peut vous aider… | *(inchangé)* · votre@entreprise.fr · Précisez votre demande… |
| Options | Choisir un sujet · Demande de démo · Support technique · Partenariat · Presse & médias · Autre | Sélectionner un objet · Demande de démonstration · Assistance technique · Partenariat · Presse et médias · Autre |
| Bouton | Envoyer le message | *(inchangé)* |
| Confirmation | Message bien reçu ! — Merci. On vous répond au plus vite, à l'adresse email que vous avez indiquée. | Message reçu — Merci. Nous vous répondons dans les meilleurs délais, à l'adresse indiquée. |
| Encadré | Email · Audit : 30 minutes, sans engagement · Basé à : Paris, France *(point 17)* | E-mail · Audit : 30 minutes, sans engagement · Siège : Paris, France |
| Encadré | Pourquoi Firmsup ? — ✓ Audit sans engagement · ✓ Interface en français · ✓ Support réactif inclus · ✓ Données hébergées en Europe | Pourquoi Firmsup — Audit sans engagement · Équipe française · Assistance incluse · Conformité RGPD *(« interface » : point 5 ; « Europe » : point bloquant 2)* |
| Émojis | ✉️ 🚀 📍 | À remplacer par des icônes au trait, dans la charte |
| Textes alternatifs des images | Équipe Firmsup, Dashboard Firmsup, Interface Firmsup, Facturation express, Tableau de bord, Gestion clients, Suivi paiements | À réécrire une fois de vraies images choisies *(point 16)* |

### 9.3 À propos (`/about`)

| Élément | Actuel | Proposé |
|---|---|---|
| Surtitre | À propos de Firmsup | *(inchangé)* |
| Titre | La gestion d'entreprise n'a pas à être compliquée. | Simplifier la gestion des PME |
| Paragraphe | Firmsup est né d'une conviction simple : toutes les entreprises méritent des outils aussi puissants que ceux des grands groupes - sans la complexité, sans le coût exorbitant. | Firmsup est né d'une conviction : les PME doivent pouvoir disposer d'outils comparables à ceux des grands groupes, sans leur complexité ni leur coût. |
| Paragraphe | On s'est rendu compte que des milliers d'entrepreneurs passaient des heures sur des tableurs, des outils disparates et des processus manuels. On a décidé de changer ça. | De nombreux dirigeants consacrent des heures à des tableurs, à des outils dispersés et à des tâches manuelles *(« des milliers » : point 13)*. Firmsup a été créé pour y remédier. |
| Paragraphe | Nos 9 systèmes, centralisés sur un socle unique, prennent en charge les devis, la facturation, les relances et le suivi - fluide, rapide, conçu pour des gens qui ont autre chose à faire. | Nos 9 systèmes, reliés à un même socle, prennent en charge les devis, la facturation, les relances et le suivi. |
| Paragraphe | Chez Firmsup, on croit que chaque entrepreneur devrait pouvoir se concentrer sur son métier, pas sur l'administratif. C'est notre mission depuis le premier jour. | Notre mission : permettre à chaque dirigeant de se concentrer sur son métier plutôt que sur les tâches administratives. |
| Valeur | Fiabilité — On parle clair, on tient nos promesses. Pas de jargon inutile - des affirmations concrètes. | Fiabilité — Un discours clair, des engagements tenus, sans jargon. |
| Valeur ⚠️ | Simplicité — Tout est là, rien à installer. Une interface pensée pour des humains, pas des DSI. | Simplicité — Les systèmes s'intègrent à vos outils : aucun logiciel à apprendre. *(point 5)* |
| Valeur | Croissance — On croit en l'ambition de nos clients. Nos outils sont faits pour évoluer avec votre activité. | Croissance — Vos systèmes évoluent avec votre activité. |
| Process | Notre process — De l'audit à l'automatisation en 4 étapes | Notre méthode — De l'audit au suivi, en 4 étapes *(identique à `/comment-ca-marche`)* |
| 01 | Audit — On analyse vos processus et identifie les 3 tâches qui vous coûtent le plus de temps. Sans engagement. | Audit — Nous analysons vos processus et identifions les 3 tâches qui mobilisent le plus de temps. Sans engagement. |
| 02 | Conception sur mesure — On conçoit les automatisations adaptées à votre activité, vos outils et vos clients. Vous validez avant qu'on lance. | Plan de mise en place — Nous concevons les automatisations adaptées à votre activité, à vos outils et à vos clients. Vous validez avant le lancement. *(point 9)* |
| 03 | Déploiement — Mise en place en 2 à 4 semaines. Vous n'avez rien à faire techniquement. On s'occupe de tout. | Mise en place — En 2 à 4 semaines, sans aucune intervention technique de votre part. |
| 04 | Suivi mensuel — On surveille, on optimise, on est joignables. Votre système s'améliore chaque mois. | Suivi — Surveillance, ajustements et interlocuteur disponible. Vos systèmes s'améliorent chaque mois. |

### 9.4 Démonstration (`/demo`) — bloquée par le point 1

| Élément | Actuel | Proposé |
|---|---|---|
| Surtitre | Démo produit | Démonstration |
| Titre | Voyez Firmsup en action | Firmsup en situation |
| Texte | Devis, facturation, relances, reporting - les 9 systèmes Firmsup en action en quelques minutes. | Devis, facturation, relances, synthèse d'activité : les 9 systèmes présentés en quelques minutes. |
| Texte | Convaincu ? Réservez un audit de 30 minutes. | Pour aller plus loin, réservez un audit de 30 minutes. |
| Mention | ✓ 30 minutes · ✓ Sans engagement | 30 minutes · Sans engagement |

### 9.5 Pages légales (CGU, mentions légales, politique de confidentialité)

Le ton est déjà professionnel. Corrections proposées :

| Page | Actuel | Proposé |
|---|---|---|
| Toutes | Numérotation « 1 . Objet » (espace avant le point) | « 1. Objet » |
| Toutes | Une question sur ce document ? Écrivez-nous : … | Pour toute question sur ce document : … |
| CGU §8 ⚠️ | Elles sont hébergées dans l'Union européenne et ne sont jamais revendues. | Elles ne sont jamais revendues. *(localisation : point bloquant 2)* |
| Mentions §3 ⚠️ | Les données collectées via le Site sont hébergées au sein de l'Union européenne. | À retirer ou corriger (point bloquant 2) |
| Politique, intro ⚠️ | Chez Firmsup, la règle est simple : vos données restent vos données. Elles sont hébergées en Europe, ne sont jamais revendues et ne servent qu'à ce pour quoi vous nous les avez confiées. | Vos données vous appartiennent. Elles ne sont jamais revendues et ne servent qu'aux finalités pour lesquelles vous nous les avez confiées. |
| Politique ⚠️ | Elles ne transitent pas par des serveurs situés hors de l'Union européenne et ne font l'objet d'aucun transfert hors UE. | À remplacer par une section « Transferts hors de l'Union européenne » (texte déjà proposé, voir `docs/rgpd-prestataires.md`) |
| Politique | Liste des sous-traitants | Ajouter Form.taxi, Calendly, Google et Anthropic (assistant FAQ) |

---

## 10. Assistant FAQ (FR et EN)

### 10.1 Panneau

| Élément | FR actuel | FR proposé | EN actuel | EN proposé |
|---|---|---|---|---|
| Titre | Assistant Firmsup · IA | *(inchangé)* | Firmsup assistant · AI | *(inchangé)* |
| Accueil | Bonjour, je suis l'assistant IA de Firmsup. Je réponds à vos questions à partir des informations de ce site. Merci de ne pas indiquer d'informations personnelles. | Bonjour, je suis l'assistant IA de Firmsup. Je réponds à vos questions à partir des informations de ce site. Veuillez ne pas indiquer d'informations personnelles. | Hello, I'm Firmsup's AI assistant. I answer your questions using the information on this website. Please don't share any personal information. | Hello, I am Firmsup's AI assistant. I answer your questions using the information on this website. Please do not share any personal information. |
| Suggestion 1 | Combien ça coûte ? | Quel est le tarif ? | How much does it cost? | What are your prices? |
| Suggestion 2 | Combien de temps avant que ça tourne ? | Quel est le délai de mise en place ? | How long before it's up and running? | How long does implementation take? |
| Suggestion 3 | Il faut former mes équipes ? | Faut-il former nos équipes ? | Do my teams need training? | Will our teams need training? |
| Saisie | Posez votre question… | *(inchangé)* | Ask your question… | Type your question… |
| Indisponible | Je ne peux pas répondre pour le moment. Écrivez-nous à …, ou réservez un audit sur /audit. | *(inchangé)* | I can't answer right now. Email us at …, or book an audit at /audit. | I am unable to answer at the moment. Please email us at … or book an audit at /audit. |
| Liens | Écrire à Firmsup · Réserver un audit | *(inchangés)* | Email Firmsup · Book an audit | *(inchangés)* |
| Mention | Réponses générées par une IA à partir du contenu du site. | *(inchangé)* | AI-generated answers based on the website content. | *(inchangé)* |

Les suggestions doivent reprendre mot pour mot trois questions de la FAQ restructurée (section 11).

### 10.2 Réponses du serveur (`src/lib/assistant/prompt.ts`)

| Cas | FR actuel | FR proposé | EN actuel | EN proposé |
|---|---|---|---|---|
| Hors périmètre | Je n'ai pas cette information sur le site. Le plus simple : écrivez-nous à …, ou réservez un audit sur /audit. | Cette information ne figure pas sur le site. Vous pouvez nous écrire à … ou réserver un audit sur /audit. | I don't have that information on this website. The best option: email us at …, or book an audit at /audit. | This information is not available on the website. Please email us at … or book an audit at /audit. |
| Limite atteinte | Vous avez atteint le nombre maximum de questions pour le moment. Pour aller plus loin, écrivez-nous à …, ou réservez un audit sur /audit. | *(inchangé)* | You've reached the maximum number of questions for now. To go further, email us at …, or book an audit at /audit. | You have reached the maximum number of questions for now. Please email us at … or book an audit at /audit. |
| Ton (consigne) | « On » ou « nous » pour parler de Firmsup. | « Nous » pour parler de Firmsup, jamais « on ». Aucune tournure familière. *(section 0.2)* | — | — |

---

## 11. FAQ restructurée (`/faq` et `src/content/faq.ts`)

26 questions aujourd'hui sur la page FAQ, plus 5 sur la page Tarifs → **19 questions**, en 7 thèmes. Chaque réponse répond dès la première phrase. Les fusions sont détaillées en section 12 (les numéros F1 à F9 y renvoient). Aucun fait, chiffre ou prix n'est modifié.

Texte d'introduction. *Actuel :* Les questions qu'on nous pose vraiment. Y compris celles qui fâchent. Si la vôtre n'y est pas, écrivez-nous - on répond en moins de 12h. → *Proposé :* **Questions fréquentes.** Les réponses aux questions que se posent les dirigeants, y compris les plus délicates. Si la vôtre n'y figure pas, écrivez-nous : nous répondons en moins de 12h *(point 6)*.

Encadré final. *Actuel :* Votre question n'y est pas ? Posez-la à l'audit. 30 minutes, sans engagement - et on répond aussi aux questions gênantes. → *Proposé :* **Une autre question ?** Posez-la lors de l'audit : 30 minutes, sans engagement.

### Thème 1 — L'offre

**1. Que mettez-vous en place concrètement ?**
Nous mettons en place 9 systèmes d'automatisation qui prennent en charge tout ce qui suit l'arrivée d'un prospect : tri des e-mails, réactivation des contacts inactifs, relance des prospects, devis, accueil des nouveaux clients, relance des impayés, assistance client, traitement des documents et synthèse d'activité. Ils fonctionnent en arrière-plan, sur vos outils actuels. Vos équipes ne changent pas leurs habitudes.
*⚠️ Point 1 : la réponse actuelle dit « Huit systèmes » et en liste 8. La liste proposée reprend les 9 systèmes de la page `/produits` ; à valider.*

**2. Les 9 systèmes sont-ils tous inclus et mis en place en même temps ?**
Les 9 systèmes sont tous inclus, et leur mise en place est progressive. Nous commençons par ceux qui répondent à votre besoin le plus coûteux, identifié lors de l'audit, puis ajoutons les suivants au fil des semaines. Tout est compris dans le prix.

**3. Faites-vous de la publicité ou du référencement ?**
Non. Nous ne créons pas la demande : nous faisons en sorte qu'aucune ne soit perdue. Si votre difficulté principale est le manque de prospects, nous vous le dirons lors de l'audit et vous orienterons vers d'autres interlocuteurs.

### Thème 2 — Mise en place et délais

**4. Quel est le délai de mise en place, et quand voit-on les premiers résultats ?** *(F4)*
La mise en place prend deux à quatre semaines, selon le nombre d'outils à connecter *(point 7)*. Les systèmes sont testés sur vos dossiers réels et rien n'est mis en service sans votre validation. Les premiers effets apparaissent dès la mise en service, en général sur le délai de réponse aux prospects, qui passe de 24-48h à quelques minutes. Le gain de temps complet se mesure au cours du deuxième et du troisième mois.

**5. Quelle charge de travail le projet représente-t-il pour nos équipes ?** *(F5)*
Aucune formation n'est nécessaire, et la gestion quotidienne des systèmes est assurée par Firmsup. Les systèmes se connectent aux outils que vos équipes utilisent déjà : vos commerciaux restent sur votre CRM, votre service administratif sur son logiciel. Vous disposez d'un interlocuteur unique chez Firmsup et d'un rapport mensuel.

### Thème 3 — Vos outils

**6. Devrons-nous changer de logiciels ?** *(F6)*
Non. Vos outils fonctionnent, vos équipes les maîtrisent et votre historique s'y trouve : nous nous y connectons. Vos licences, notamment votre CRM et votre logiciel comptable, restent à votre nom. Vous ne payez pas deux fois et restez maître de vos accès.

**7. Vos systèmes sont-ils compatibles avec nos outils, y compris un logiciel métier spécifique ?** *(F2)*
Oui dans la très grande majorité des cas. Nous connectons tout outil disposant d'une interface de programmation (API) et nous connectons régulièrement des logiciels métier, y compris anciens. Pour les autres, une solution existe presque toujours : export automatisé, connecteur sur mesure ou passerelle. Si un outil est réellement fermé, nous vous le signalons dès l'audit, avant toute signature.

**8. Qu'est-ce que le socle dont vous parlez ?**
Le socle est l'outil central qui rassemble les informations de l'entreprise. Aujourd'hui, vos outils ne communiquent pas entre eux : un client dans Gmail, son devis dans un tableur, sa facture ailleurs. Nous choisissons avec vous ce socle, souvent HubSpot, Salesforce ou Odoo *(point 10 : la page Méthode cite Notion, HubSpot ou Salesforce)*. Si vous en utilisez déjà un, il devient votre socle : aucune migration inutile.

### Thème 4 — Propriété et sécurité des données

**9. À qui appartiennent les systèmes, et que se passe-t-il si nous arrêtons ?** *(F1)*
Les systèmes vous appartiennent et continuent de fonctionner si vous arrêtez. Ils sont installés sur vos comptes (CRM, messagerie, Stripe), jamais sur une plateforme Firmsup dont vous deviendriez dépendant. En cas d'arrêt, vous récupérez la documentation complète et les accès administrateur.

**10. Que se passe-t-il si Firmsup cesse son activité ?**
Votre installation continue de fonctionner, car rien ne dépend de nos serveurs. Vos systèmes sont installés sur vos comptes et documentés : tout prestataire peut en reprendre la gestion à partir de la documentation que nous vous remettons.
*⚠️ Point 15 : la question actuelle demande aussi « Vous êtes combien chez Firmsup ? », mais la réponse ne donne pas la taille de l'équipe. Soit vous fournissez ce chiffre, soit la question est retirée comme proposé ici.*

**11. Où sont hébergées nos données, et comment le RGPD est-il respecté ?** *(F7)*
⚠️ *Première phrase actuelle : « En Europe. » À vérifier avant publication (point bloquant 2).*
Vos données ne transitent pas par un serveur Firmsup, ne sont ni revendues ni réutilisées. Les traitements sont documentés et les durées de conservation définies avec vous. Vous restez responsable de traitement et Firmsup intervient comme sous-traitant : un accord de traitement des données (DPA) est signé au démarrage. Sur demande, nous vous fournissons la liste des outils utilisés et leur lieu d'hébergement. Votre DSI ou votre service juridique peuvent nous contacter directement.

**12. Que se passe-t-il si l'IA commet une erreur face à un client ?**
Aucun message ne part vers un client sans garde-fou. Les systèmes qui écrivent en votre nom suivent des règles strictes, et toute situation hors du cadre prévu est transmise à un membre de votre équipe au lieu d'être envoyée. Vous décidez au démarrage de ce qui part automatiquement et de ce qui passe par une validation.

### Thème 5 — Vos équipes

**13. Firmsup vise-t-il à supprimer des postes, et comment présenter le projet à nos équipes ?** *(F8)*
Non, vos équipes conservent leur poste et sont déchargées des tâches répétitives : vos commerciaux vendent au lieu de saisir, votre service administratif pilote au lieu de recopier. Si votre objectif est de supprimer des postes, Firmsup n'est pas le bon prestataire. La crainte d'être remplacé est la principale source de réticence ; nous l'abordons dès l'audit. Il est essentiel que ce message soit porté par la direction, auprès des équipes.

### Thème 6 — Résultats et garanties

**14. Quelle garantie de résultat offrez-vous ?** *(F3)*
Si, après 90 jours, vos systèmes ne vous ont pas fait gagner le temps annoncé lors de l'audit, nous poursuivons gratuitement jusqu'à ce que ce soit le cas.

**15. D'où viennent vos chiffres de gain de temps ?**
Ce sont des moyennes constatées sur ce type d'installation, et non une promesse. Votre propre chiffre est mesuré lors de l'audit, à partir de vos processus réels. S'il n'est pas atteint chez vous, nous vous le disons avant toute facturation.

**16. Comment suivre les résultats ?**
Par un rapport mensuel chiffré : heures économisées, dossiers traités, délais de réponse, affaires relancées. Des indicateurs mesurés, pas des impressions.

### Thème 7 — Tarifs et engagement

**17. Quel est le prix ?** *(F9)*
La mise en place démarre à 1 000 € HT ; l'abonnement mensuel est établi sur devis à l'issue de l'audit, avant toute signature. Les 9 systèmes sont inclus. Le montant dépend du périmètre (nombre d'outils à connecter et de systèmes mis en place), et non de votre effectif : que vous ayez 12 ou 90 salariés, le mode de calcul est le même. Plus l'équipe est grande, plus le gain est important. Détail sur la page /tarifs.

**18. Pourquoi un engagement de 12 mois ?**
Parce qu'un système d'automatisation ne s'évalue pas en trois semaines. Un engagement plus court nous obligerait aussi à facturer la mise en place à son coût réel, ce qui serait plus cher pour vous.

**19. Pouvons-nous arrêter si les résultats ne sont pas au rendez-vous ?** *(F3)*
Oui, pendant le premier mois, qui vaut période d'essai : si les systèmes n'atteignent pas les résultats annoncés lors de l'audit, vous arrêtez sans rien payer *(point 11 : « sans rien payer » inclut-il la mise en place ?)*. Au-delà, la garantie de résultat à 90 jours s'applique (question 14).

---

## 12. Doublons de la FAQ et propositions de fusion

### 12.1 Fusions à l'intérieur de la FAQ (et avec la page Tarifs)

| Fusion | Questions actuelles concernées | Recoupement | Question proposée |
|---|---|---|---|
| **F1** | « À qui appartiennent les systèmes ? » · « Si j'arrête, je perds tout ? » · Tarifs : « Que se passe-t-il si j'arrête au bout des 12 mois ? » | Les trois réponses disent la même chose : systèmes sur vos comptes, documentation et accès récupérés, fonctionnement maintenu. | Q9. À qui appartiennent les systèmes, et que se passe-t-il si nous arrêtons ? |
| **F2** | « Mon outil n'est pas dans votre liste. » · « J'ai un logiciel métier très spécifique. » | Même question (compatibilité d'un outil particulier), même réponse (on le signale dès l'audit, avant signature). | Q7. Vos systèmes sont-ils compatibles avec nos outils, y compris un logiciel métier spécifique ? |
| **F3** | « Vous garantissez quoi, exactement ? » · « Je peux partir si ça ne me plaît pas ? » · Tarifs : « Et si je ne gagne pas le temps annoncé ? » · Tarifs : « Que se passe-t-il pendant le premier mois ? » | Deux garanties différentes (premier mois d'essai, garantie à 90 jours), chacune répétée deux fois. | Q14. Quelle garantie de résultat offrez-vous ? + Q19. Pouvons-nous arrêter si les résultats ne sont pas au rendez-vous ? (chacune renvoie à l'autre) |
| **F4** | « Combien de temps avant que ça tourne ? » · « Au bout de combien de temps je vois quelque chose ? » | Deux délais qu'un dirigeant pose ensemble : mise en place, puis premiers résultats. | Q4. Quel est le délai de mise en place, et quand voit-on les premiers résultats ? |
| **F5** | « Il faut former mes équipes ? » · « Qui gère les systèmes au quotidien chez moi ? » | Même préoccupation : la charge interne du projet. | Q5. Quelle charge de travail le projet représente-t-il pour nos équipes ? |
| **F6** | « Je vais devoir tout changer ? » · Tarifs : « Dois-je changer de CRM ou de logiciel de compta ? » | Même question, même réponse (on se connecte à l'existant). | Q6. Devrons-nous changer de logiciels ? |
| **F7** | « Où sont hébergées mes données ? » · « Et le RGPD ? » | Deux facettes de la même préoccupation. | Q11. Où sont hébergées nos données, et comment le RGPD est-il respecté ? |
| **F8** | « Vous allez remplacer des gens ? » · « Mon équipe risque de mal le prendre. » | La seconde réponse reprend l'argument de la première (la crainte d'être remplacé). | Q13. Firmsup vise-t-il à supprimer des postes, et comment présenter le projet à nos équipes ? |
| **F9** | « Combien ça coûte ? » · « Le prix est le même pour 12 ou 90 salariés ? » · Tarifs : « Pourquoi « à partir de » 1 000 € pour la mise en place ? » | Les trois réponses expliquent le même mode de calcul (périmètre, pas effectif). | Q17. Quel est le prix ? |

Bilan : 26 questions dans la FAQ + 5 sur la page Tarifs, soit 31 questions, deviennent **19 questions** dans une FAQ unique.

### 12.2 Doublons entre la FAQ et les autres pages

| Page | Contenu en double | Proposition |
|---|---|---|
| `/tarifs` | Le bloc « Les questions qu'on nous pose » (5 questions) répète la FAQ, et deux de ses réponses répètent aussi les blocs « 30 jours pour changer d'avis » et « La garantie de résultat » de la même page. | Garder sur `/tarifs` les deux blocs de garantie, retirer le bloc de questions et le remplacer par un lien : « Toutes les questions sur les tarifs et l'engagement → /faq#tarifs ». |
| `/comment-ca-marche` | La section « À qui appartiennent les systèmes ? » reprend F1, et « Ce que nous ne faisons pas » reprend Q3 et Q13. | Garder ces sections sur la page Méthode, où elles sont développées, mais avec exactement les mêmes faits et formulations que la FAQ. |
| `/about` | Les 4 étapes sont répétées, avec d'autres noms que sur `/comment-ca-marche` (point 9). | Garder un résumé en 4 lignes identique à la page Méthode, avec un lien vers elle. |

### 12.3 Règle proposée pour la suite

La FAQ (`src/content/faq.ts`) devient la seule référence pour les réponses. Les autres pages peuvent résumer, mais jamais reformuler un fait autrement. Cela garantit aussi que l'assistant FAQ, qui lit la FAQ et les pages, ne reçoit pas deux versions d'une même réponse.

---

## Prochaine étape

Rien n'a été appliqué. Une fois ce document validé, en tout ou en partie, et les 19 points de la section 2 tranchés, j'applique les textes page par page, avec un commit par page. Je mettrai aussi à jour `CLAUDE.md` et le ton de l'assistant (section 0.2), puis je régénérerai l'instantané des pages (`npm run knowledge`).
