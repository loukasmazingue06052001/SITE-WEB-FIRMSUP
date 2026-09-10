@AGENTS.md

# Firmsup - consignes du projet

## Ton de la marque (site et assistant FAQ)

- Vouvoiement, toujours.
- Direct et concret, phrases courtes, sans jargon technique.
- « On » ou « nous » pour parler de Firmsup.
- Pas d'emoji, pas de superlatifs, pas de formules commerciales creuses.
- Jamais de prix, de délai ou d'engagement qui ne figure pas déjà sur le site.

## Assistant FAQ

- Questions de la FAQ : `src/content/faq.ts`, source unique pour la page `/faq` et pour l'assistant.
- Texte des autres pages : instantané `src/lib/assistant/site-content.ts`. Après toute modification du texte d'une page, lancer `npm run knowledge` (site lancé avec `npm run dev`), puis commiter le fichier généré.
- Le ton ci-dessus est recopié dans `src/lib/assistant/prompt.ts` : le modifier aux deux endroits.
- La clé `ANTHROPIC_API_KEY` ne va que dans `.env.local` ou chez l'hébergeur, jamais préfixée `NEXT_PUBLIC_`.
- Tout nouveau prestataire qui reçoit des données de visiteurs doit être ajouté à `docs/rgpd-prestataires.md`.
