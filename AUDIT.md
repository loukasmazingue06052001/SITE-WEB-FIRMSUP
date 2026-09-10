# AUDIT — Site Firmsup (état au 10/09/2026)

Méthode : lecture du code (`~/Firmsup/src`), captures sur `localhost:3000` en desktop 1440 px et mobile 390 px, tests réseau et console. Aucune modification effectuée.

Périmètre observé : accueil, /audit, /tarifs, /produits, /ce-que-ca-vous-rapporte, /comment-ca-marche, navbar, footer.

---

## Note globale : 4 / 10

Le site est propre, cohérent visuellement et le fond (copy des pages Produits / Tarifs / Audit) est bon. Mais la page d'accueil ne vend rien, il n'y a aucune preuve, et **le formulaire d'audit n'envoie rien** : aujourd'hui un dirigeant convaincu ne peut pas vous contacter depuis le site. Le « wouah » manque parce que l'animation ne raconte rien, et la lisibilité manque parce que l'accueil ne dit pas ce que fait Firmsup.

| Critère | Note | Verdict en une ligne |
|---|---|---|
| 1. Clarté (offre comprise en 5 s) | **4/10** | On comprend « logiciel B2B », pas « qui, quoi, pour qui, combien » |
| 2. Hiérarchie visuelle & lisibilité | **6/10** | Typo et espacements bons ; surtitres verts illisibles, fond animé qui parasite |
| 3. Impact visuel | **4/10** | Dégradé violet + cartes blanches + icônes = template SaaS ; roue d'illustrations décorative |
| 4. Preuves & crédibilité | **1/10** | Zéro logo, zéro témoignage, zéro chiffre sourcé, zéro visage |
| 5. CTA & parcours vers le RDV | **3/10** | CTA unique et flou, formulaire mort, pas d'agenda |
| 6. Expérience mobile | **5/10** | Fonctionne, mais 40 % du premier écran est un aplat violet vide |
| 7. Performance & SEO | **4/10** | 1 seule balise title pour tout le site, 3 images 404, 12 composants morts d'un autre projet |

---

## 1. Clarté — 4/10

**Ce qu'un dirigeant pressé voit en 5 secondes sur l'accueil :**
- Surtitre : « SaaS B2B · Pour les entreprises » (illisible : vert #2ECC8A sur violet)
- H1 : « Gérez. Automatisez. Grandissez. »
- Sous-titre : une liste de 7 fonctionnalités en une phrase
- Bouton : « Mon audit »

**Ce qu'il ne sait toujours pas après 5 secondes :**
- Firmsup est-il un logiciel, une agence, un cabinet ? (En réalité : installation et pilotage de 9 systèmes d'automatisation IA branchés sur les outils existants — ça n'apparaît nulle part sur l'accueil.)
- Pour quelle taille d'entreprise ? (Le formulaire audit parle de 20–50 salariés, la page Tarifs de « 12 ou 90 salariés », l'accueil ne dit rien.)
- Combien ça coûte, combien ça rapporte ? (La page Tarifs dit « à partir de 1 000 € » et « ≈ 10 000 €/mois perdus pour une PME de 40 » — invisible depuis l'accueil.)
- « Mon audit » = audit de quoi ? Gratuit ? Combien de temps ? (Tout ça est écrit… sur la page /audit, une fois qu'on a déjà cliqué.)

**Incohérences de message :**
- H1 accueil : « Gérez. **Automatisez.** Grandissez. » / `<title>` et footer : « Gérez. **Facturez.** Grandissez. » / footer : « La plateforme tout-en-un pour les **entrepreneurs** » alors que la cible est la PME de 10–150 salariés.
- Le sous-titre de l'accueil vend des features (« devis, factures, triage des mails ») ; les pages intérieures vendent un résultat (« heures gagnées », « factures payées plus vite »). C'est le second discours qui est le bon.

**Point fort à conserver :** la page /produits (« Le problème / La solution » par système, avec des chiffres concrets : « 80 mails par jour pour en traiter 6 », « le devis à 12 000 € enterré ») est la copy la plus convaincante du site. Elle devrait alimenter l'accueil.

## 2. Hiérarchie visuelle & lisibilité — 6/10

**Bien :**
- Couple Outfit (titres 800) / DM Sans (texte) : lisible, moderne, cohérent partout.
- Tailles fluides (`clamp`), interlignage 160–170 %, largeurs de lecture 520–640 px : confortable.
- Un seul H1 par page, structure H1 > H2 > H3 respectée.
- Focus visible et `prefers-reduced-motion` gérés.

**Problèmes constatés :**
- **Surtitres verts illisibles** : « SAAS B2B · POUR LES ENTREPRISES » en #2ECC8A sur dégradé violet — contraste ~2:1 (norme : 4,5:1). Sur mobile c'est une bande floue. Même surtitre vert sur fond clair (« NOTRE OBJECTIF », « TARIFS ») : contraste ~2,4:1, en dessous du seuil.
- **Le fond animé passe au-dessus du contenu** : `AnimatedBackground` est en `position: fixed; z-index: 1` sur toutes les pages. Les 14 carrés violets lumineux se superposent au texte des cartes (visible sur « Les 9 systèmes, centralisés sur… » en desktop et mobile) et aux curseurs du simulateur.
- **Premier écran vide sur /comment-ca-marche** : à l'ouverture, le titre et le paragraphe sont invisibles (GSAP en attente), on ne voit qu'un rond « 01 » et le mot « Audit » perdu au milieu d'une page vide. Un dirigeant qui arrive par le menu croit à un bug.
- Footer desktop : « firmsupfrance@gmail.com » chevauche « Support » (colonne trop étroite).
- Texte « Entreprise Française à votre service » à 35 % d'opacité : ni lisible ni utile.

## 3. Impact visuel — 4/10

**Pourquoi ça fait « site banal » :**
1. **Le hero est un dégradé violet → vert avec un H1 centré et un bouton.** C'est le pattern de 80 % des templates SaaS de 2023. Rien n'appartient à Firmsup.
2. **La roue d'illustrations ne raconte rien.** 16 vignettes (8 illustrations dupliquées) tournent à l'infini, sans légende, coupées sur les bords, inclinées. Un dirigeant ne saura jamais que chaque vignette est un des 9 systèmes. C'est du mouvement pour du mouvement. Et sur les 9 illustrations produites, seules 8 sont utilisées — et **3 pointent vers des fichiers qui n'existent pas** (voir § 7).
3. **La section « Notre objectif » = 3 cartes blanches + icône + trait de couleur.** C'est le bloc « features » de n'importe quel kit UI. Les titres (« Vous faire gagner du temps ») sont des généralités.
4. **Les effets ne servent pas le message** : navbar qui s'incline en 3D sous la souris, logo qui tourne en boucle, 14 carrés qui flottent, particules qui montent, ligne néon en bas du hero. Beaucoup de gadgets, aucune animation qui montre le produit ou un résultat.
5. **Aucune image réelle** : pas d'écran du produit, pas de dashboard, pas de visage, pas de logo client. Le site pourrait vendre n'importe quoi.

**Ce qui a du potentiel :**
- La charte violet #6C3CE1 / vert #2ECC8A / nuit #16113A est distinctive et bien tenue.
- Le logo 4 blocs (3 violets + 1 vert) est une vraie identité, exploitable comme motif.
- Les 9 illustrations sont propres et dans la charte — mal exploitées, pas mauvaises.
- Le simulateur (/ce-que-ca-vous-rapporte) est le seul élément « interactif utile » du site : c'est lui qui devrait produire le wouah, en accueil.
- La page Tarifs (grande carte unique, « Tout est dedans » en 2 colonnes) est la page la plus aboutie visuellement.

## 4. Preuves & crédibilité — 1/10

Inventaire de ce qui existe : le chiffre « jusqu'à 10 h par semaine » (sans source), « PME de 40 salariés ≈ 10 000 €/mois » sur /tarifs (sans source), un badge « Entreprise Française », un email Gmail dans le footer.

Ce qui manque, dans l'ordre d'importance pour un dirigeant :
1. **Aucun client nommé, aucun logo** — pas même « ils nous font confiance ».
2. **Aucun témoignage** avec nom, fonction, entreprise.
3. **Aucun cas concret chiffré** (« PME X, 35 salariés : 14 h/semaine récupérées, 3 semaines de mise en place »).
4. **Aucun visage** : qui est derrière Firmsup ? La page /about liste 3 étapes, pas une équipe.
5. **Aucune garantie visible en accueil** alors qu'elles existent sur /tarifs : réversibilité, support < 12 h, hébergement européen RGPD, rapport mensuel chiffré. C'est de la réassurance forte, cachée en bas d'une page secondaire.
6. **Email de contact en @gmail.com** dans le footer et sur /contact : pour une offre à 1 000 € + abonnement, c'est un signal négatif immédiat.
7. Liens sociaux vers `x.com/firmsup` et `linkedin.com/company/firmsup` : à vérifier qu'ils existent, sinon ce sont des 404 publiques.

Le composant `ReviewsSection.tsx` / `TestimonialCard.tsx` existe dans le code mais n'est branché nulle part (et contient encore le contenu JoyJam).

## 5. Appels à l'action & parcours vers le rendez-vous — 3/10

**Bloquant : le formulaire d'audit ne transmet rien.**
`src/app/audit/page.tsx` : `handleSubmit` valide l'email, passe `sent` à `true` et affiche « Demande bien reçue ! On vous recontacte sous 24 h ». **Aucun `fetch`, aucun email, aucun stockage.** La donnée est perdue à l'instant où le dirigeant clique. `CALENDLY_URL` est vide, donc pas d'agenda non plus. Même chose sur /contact (`onSubmit={(e) => e.preventDefault()}`). Aujourd'hui le site a un taux de conversion de 0 % par construction.

**Le CTA lui-même :**
- Un seul libellé partout : « Mon audit » (navbar, hero, section objectif, mobile). C'est possessif et vague. La promesse qui convertit est écrite… sur la page suivante : « 30 minutes, sans engagement, vous repartez avec vos heures perdues chiffrées et vos 3 automatisations prioritaires ». Elle devrait être sur le bouton ou juste à côté.
- Pas de CTA secondaire pour ceux qui ne sont pas prêts (voir la démo, calculer mes pertes, voir les tarifs).
- La page /demo existe (56 lignes) et n'est reliée que par un lien footer.

**Le parcours :**
- Accueil → clic → **formulaire de 7 champs, 5 obligatoires** (nom, entreprise, email, taille, demande libre en textarea) → « on vous recontacte sous 24 h ». Pour un RDV de 30 min c'est trop lourd et trop lent : le dirigeant veut choisir un créneau maintenant.
- Le menu « Comment ça marche » ne navigue pas au clic : il ouvre un sous-menu (il faut cliquer « Voir la page complète »). Friction inutile sur un lien principal.
- L'accueil fait 1 928 px de haut : hero, 3 cartes, footer. Il n'y a pas de parcours de conviction (problème → solution → preuve → prix → CTA) : on demande le RDV avant d'avoir argumenté.

**Bug visuel sur le CTA de nav :** le hamburger mobile est affiché en permanence sur desktop, à côté du bouton « Mon audit » (le `display: flex` inline écrase la classe `md:hidden`). Vérifié à 1440 px et 992 px.

## 6. Expérience mobile — 5/10

Capture à 390 × 844 :
- **Hero** : 3 vignettes minuscules coupées en haut, puis **~300 px d'aplat violet vide**, puis le titre. Le premier écran mobile est à 40 % vide. Le CTA « Mon audit » n'apparaît qu'à 750 px, juste au bord du pli.
- Surtitre vert : totalement illisible sur mobile.
- Le fond animé (14 carrés + orbes + particules avec 4 `drop-shadow` empilés chacun, en boucle infinie) tourne aussi sur mobile : coût GPU et batterie pour un effet invisible sur petit écran.
- Bon : les 3 cartes s'empilent proprement, le menu hamburger fonctionne (accordéon « Comment ça marche » inclus), pas de débordement horizontal, tailles de texte lisibles (H1 39 px), zones tactiles correctes.
- Pas de bouton d'appel direct (`tel:`) alors que la cible est un dirigeant sur mobile.

## 7. Performance & SEO — 4/10

**Bugs bloquants avant mise en ligne :**
- **3 images du hero sont en 404** : `HeroSection.tsx` demande `6-support-intelligent.png`, `7-back-office-invisible.png`, `8-reporting-interne.png`, mais les fichiers s'appellent `7-support-intelligent.png`, `8-back-office-invisible.png`, `9-reporting-interne.png` (renumérotés quand `6-relance-impayes.png` a été ajouté). En local elles s'affichent grâce au cache `.next` ; en production ce seront des cases vides.
- **Une seule balise `<title>` pour tout le site** : toutes les pages sauf les 3 pages légales sont en `"use client"` sans `export const metadata`. /tarifs, /produits, /audit, /faq… s'affichent toutes sous « Firmsup - Gérez. Facturez. Grandissez. » avec la même description. C'est le point SEO le plus grave : Google ne peut pas indexer « tarifs automatisation PME » ou « audit back-office ».
- Pas de `canonical`, pas d'`og:image` (un partage LinkedIn affichera un lien nu), pas de `sitemap.xml`, pas de `robots.txt`.

**Poids et code mort :**
- `package.json` embarque `three`, `@remotion/player`, `@tsparticles`, `gsap`, `framer-motion`, `embla-carousel` : 5 bibliothèques d'animation pour un site de 6 pages. 22 scripts chargés sur l'accueil, 113 Ko de HTML pour deux sections.
- **12 composants jamais importés**, tous hérités du clone JoyJam (`docs/research/PAGE_TOPOLOGY.md`) : BenefitsSection, CreatorsSection, FansSection, ReviewsSection, CTASection (« Value for Creators », « Free for Fans »), WhyUsSection, ExperienceSection, TimeSavedSection, IntroAnimation, Waves, BetaModal, modern-pricing.
- `public/images` : 98 fichiers, 1,5 Mo, dont ~85 images JoyJam (why-avatar-*, flip-photo-*, fan-tag-*, hero-slider-*) inutilisées. `public/fonts/texgyreadventor-*.otf` inutilisés (la variable s'appelle encore `--font-texgyre` mais charge Outfit).
- Le fond animé fixe : 14 éléments avec 4 filtres `drop-shadow` empilés + `mix-blend-mode` + animations infinies, plus `backdrop-filter` sur la nav. Sur un portable moyen, c'est le premier suspect si le scroll saccade.

**Bien :**
- En-têtes de sécurité complets dans `next.config.ts` (CSP, HSTS, X-Frame-Options, Permissions-Policy). Rare et sérieux.
- Polices via `next/font` (auto-hébergées, `display: swap`).
- `next/image` avec `sizes` et `priority` sur le hero.
- JSON-LD `Offer` sur /tarifs.
- `lang="fr"`, un H1 par page, `alt` sur les images décoratives.
- Aucune erreur console.

**Hors site mais critique :** le dépôt git de `~/Firmsup` ne contient que le commit initial de Create Next App. Tout le travail est non commité.

---

## Classement par impact sur la conversion

### À REFAIRE

1. **Le formulaire d'audit et la prise de RDV** (`/audit`, `/contact`) — aucune donnée n'est envoyée ; brancher Calendly (ou équivalent) en direct et un vrai envoi (email/CRM). Sans ça, tout le reste est inutile.
2. **Le hero de l'accueil** — message (dire ce qu'est Firmsup, pour qui, avec quel résultat, en une phrase), CTA avec la promesse (« Réserver mon audit gratuit de 30 min »), et remplacer la roue décorative par un visuel qui montre quelque chose (le produit, le simulateur, ou les 9 systèmes nommés).
3. **La structure de la page d'accueil** — passer de 2 sections à un vrai parcours : problème chiffré → les 9 systèmes (reprendre la copy de /produits) → preuve → comment ça marche en 4 étapes → tarif transparent → garanties → CTA final. Tout ce contenu existe déjà sur les pages intérieures.
4. **La preuve** — au minimum : 2–3 témoignages nommés, un cas chiffré, les visages de l'équipe, un email sur domaine propre. Remonter les garanties de /tarifs en accueil.

### À AMÉLIORER

5. **Les CTA** — libellé orienté bénéfice, CTA secondaire (« Calculer ce que je perds » → simulateur), bouton d'appel sur mobile, lien direct vers /comment-ca-marche au clic dans la nav.
6. **Le hero mobile** — supprimer les 300 px de vide, faire remonter le CTA au-dessus du pli.
7. **Le fond animé** — le passer sous le contenu (`z-index`), le désactiver sur mobile, réduire à 3–4 éléments.
8. **Les surtitres verts** — utiliser le vert uniquement sur fond nuit, ou passer au violet #4A22B0 sur fond clair.
9. **SEO** — `metadata` (title + description) par page, `og:image`, canonical, sitemap, robots.
10. **Bugs visibles** — 3 images 404 du hero, hamburger affiché sur desktop, chevauchement email/Support dans le footer, premier écran vide sur /comment-ca-marche, cohérence « Automatisez » vs « Facturez ».
11. **Nettoyage** — supprimer les 12 composants JoyJam, ~85 images inutilisées, polices `texgyre`, dépendances non utilisées. Puis commit git.

### À GARDER

- La charte (violet / vert / nuit) et le logo 4 blocs.
- Le couple typographique Outfit / DM Sans et les échelles fluides.
- La page **/produits** : structure « problème / solution » par système, copy concrète.
- La page **/tarifs** : offre unique, « à partir de 1 000 € » assumé, liste « Tout est dedans », garanties, schéma Offer.
- Le **simulateur** de /ce-que-ca-vous-rapporte (à promouvoir en accueil).
- La promesse de l'audit (« 30 minutes, sans engagement, vous repartez avec… ») — à faire remonter partout.
- La navbar en verre (sans l'inclinaison 3D) et le menu mobile.
- Les en-têtes de sécurité, `next/font`, `next/image`, focus visible, `prefers-reduced-motion`.
- Les 9 illustrations (à utiliser avec une légende, pas en roue).
