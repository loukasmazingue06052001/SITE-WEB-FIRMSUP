@AGENTS.md

# Firmsup - consignes du projet

## Ton de la marque (site et assistant FAQ)

Cible : dirigeants de PME. Registre 100 % professionnel.

- Vouvoiement, toujours.
- « Nous » pour parler de Firmsup, jamais « on ».
- Aucune tournure familière ou orale (« ça », « top », « pas de prise de tête »…).
- Pas d'anglicisme quand un terme français existe : prospect (pas lead), e-mail (pas mail), assistance (pas support), tâches administratives (pas back-office).
- Phrases courtes et factuelles. Pas de point d'exclamation, pas d'emoji, pas de superlatif creux.
- Un même terme pour une même notion : voir le lexique, section 1 de `REDACTION.md`.
- Jamais de prix, de délai ou d'engagement qui ne figure pas déjà sur le site. Aucun chiffre non sourcé.
- Site en français uniquement, assistant FAQ compris.

## Assistant FAQ

- Questions de la FAQ : `src/content/faq.ts`, source unique pour la page `/faq` et pour l'assistant.
- Texte des autres pages : instantané `src/lib/assistant/site-content.ts`. Après toute modification du texte d'une page, lancer `npm run knowledge` (site lancé avec `npm run dev`), puis commiter le fichier généré.
- Le ton ci-dessus est recopié dans `src/lib/assistant/prompt.ts` : le modifier aux deux endroits.
- La clé `ANTHROPIC_API_KEY` ne va que dans `.env.local` ou chez l'hébergeur, jamais préfixée `NEXT_PUBLIC_`.
- Tout nouveau prestataire qui reçoit des données de visiteurs doit être ajouté à `docs/rgpd-prestataires.md` et à la politique de confidentialité.
