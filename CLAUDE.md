@AGENTS.md

# Firmsup - consignes du projet

## Ton de la marque

Cible : dirigeants de PME. Registre 100 % professionnel.

- Vouvoiement, toujours.
- « Nous » pour parler de Firmsup, jamais « on ».
- Aucune tournure familière ou orale (« ça », « top », « pas de prise de tête »…).
- Pas d'anglicisme quand un terme français existe : prospect (pas lead), e-mail (pas mail), assistance (pas support), tâches administratives (pas back-office).
- Phrases courtes et factuelles. Pas de point d'exclamation, pas d'emoji, pas de superlatif creux.
- Un même terme pour une même notion : voir le lexique, section 1 de `REDACTION.md`.
- Jamais de prix, de délai ou d'engagement qui ne figure pas déjà sur le site. Aucun chiffre non sourcé.
- Site en français uniquement.

## Contenu

- Assistants : `src/content/assistants.ts`, source unique pour le menu, l'accueil et les fiches.
- Questions fréquentes : `src/content/faq.ts`, affichées sur la page `/tarifs`.
- Parcours, garanties et chiffres sourcés : `src/content/offre.ts`.
- Exemples chiffrés : toujours marqués « Exemple illustratif, entreprise fictive ». Captures du logiciel : « données de démonstration ».
- Firmsup n'a pas encore de clients : aucun témoignage, aucun logo client, aucun nombre d'utilisateurs.
- Tout nouveau prestataire qui reçoit des données de visiteurs doit être ajouté à `docs/rgpd-prestataires.md` et à la politique de confidentialité.
