@AGENTS.md

# Firms'up - consignes du projet

## Ton de la marque

Cible : dirigeants de PME. Registre 100 % professionnel.

- Vouvoiement, toujours.
- « Nous » pour parler de Firms'up, jamais « on ».
- Aucune tournure familière ou orale (« ça », « top », « pas de prise de tête »…).
- Pas d'anglicisme quand un terme français existe : prospect (pas lead), e-mail (pas mail), assistance (pas support), tâches administratives (pas back-office).
- Phrases courtes et factuelles. Pas de point d'exclamation, pas d'emoji, pas de superlatif creux.
- Un même terme pour une même notion : voir le lexique, section 1 de `REDACTION.md`.
- Jamais de prix, de délai ou d'engagement qui ne figure pas déjà sur le site. Aucun chiffre non sourcé.
- Site en français uniquement.
- Aucun mot qui dévalorise l'offre aux yeux du visiteur (demande de Loukas, 16/12/2026) : pas « hypothèse », « estimation », « nous démarrons », « jeune entreprise ». Écrire « base de calcul », « calcul issu de notre modèle », « mesuré sur vos chiffres ». L'honnêteté reste la règle : on ne cache pas l'absence de clients, on la formule positivement (« cinq entreprises fondatrices »).
- Nom de la marque : « Firms'up » dans les textes (dans le JSX : Firms&apos;up), « firmsup » pour le domaine et le logo.

## Contenu

- Assistants : `src/content/assistants.ts`, source unique pour le menu, l'accueil et les fiches.
- Questions fréquentes : `src/content/faq.ts`, affichées sur la page `/tarifs`.
- Parcours, garanties et chiffres sourcés : `src/content/offre.ts`.
- Packs et prix par utilisateur (validés le 16/12/2026) : `src/content/packs.ts`. Heures rendues par poste : `src/content/postes.ts`.
- Exemples chiffrés : toujours marqués « Exemple illustratif, entreprise fictive ». Captures du logiciel : « données de démonstration ».
- Firms'up n'a pas encore de clients : aucun témoignage, aucun logo client, aucun nombre d'utilisateurs.
- Tout nouveau prestataire qui reçoit des données de visiteurs doit être ajouté à `docs/rgpd-prestataires.md` et à la politique de confidentialité.

- Durées : toujours en heures et minutes (« 3 h 42 »), jamais en heures décimales (« 3,7 h »). Utiliser `formatHeures` de src/content/postes.ts ou `<Compteur heures />`.
