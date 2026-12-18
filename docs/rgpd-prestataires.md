# RGPD — Prestataires qui reçoivent des données du site

Registre des services tiers par lesquels passent les données des visiteurs de firmsup.io, avec les justificatifs. À tenir à jour à chaque ajout ou changement d'outil, et à transmettre au juriste pour la politique de confidentialité.

**Dernière vérification des sources : 10 septembre 2026.** Les politiques des prestataires évoluent : revérifiez les liens avant chaque mise à jour de la politique de confidentialité.

---

## Vue d'ensemble

| Prestataire | Rôle | Données reçues | Où | Hors UE ? | Contrat (DPA) |
|---|---|---|---|---|---|
| **Form.taxi** | Envoie par email les formulaires `/audit` et `/contact` | Tous les champs des deux formulaires | Allemagne (Dresde) | Non | ⚠️ À demander |
| **Mailjet** | Transmet les emails pour le compte de Form.taxi | Contenu des emails de notification | Allemagne (Francfort) et Belgique | Non | Via Form.taxi |
| **Calendly** | Prise de rendez-vous pour l'audit | Nom, email, créneau choisi | États-Unis | **Oui** — encadré | ⚠️ À récupérer |
| **Google (Gmail)** | Boîte qui reçoit les demandes | Tous les champs des formulaires | États-Unis | **Oui** | ❌ Aucun (compte Gmail personnel) |
| **Anthropic** | Assistant FAQ (réponses générées par IA) | Questions posées dans le chat et échanges précédents de la conversation | Non précisé sur la page consultée (société américaine) | **Oui, probablement** — à documenter | ⚠️ À vérifier |
| **Vercel Web Analytics** | Mesure d'audience sans cookie (ajoutée le 18/12/2026) | Page consultée, provenance, type d'appareil, pays ; aucun cookie, aucun identifiant conservé d'une visite à l'autre | Vercel Inc. (États-Unis) | **Oui** — à documenter | ⚠️ DPA Vercel à récupérer |
| **Hébergeur du site** | Sert le site | Adresses IP, journaux techniques | À choisir | À vérifier | À vérifier |

---

## Détail par prestataire

### Form.taxi — envoi des formulaires

- **Société :** wrkt\*biz Reinhard Söllradl, 4070 Eferding, Autriche
- **Serveurs :** ALL-INKL.COM, datacenter de Dresde (Allemagne)
- **Transferts hors UE :** aucun. Citation de leur politique : *« Data is not transferred to third countries and there are no plans to do so. »*
- **Conservation :** contenu des formulaires gardé **1 an maximum**
- **Sous-traitants de Form.taxi :** Mailjet (envoi des emails) ; FriendlyCaptcha (uniquement si le captcha est activé dans les réglages)
- **Plan utilisé :** gratuit — 40 envois/mois, 3 formulaires. Au-delà, les demandes sont conservées mais consultables seulement avec le plan Standard (15 €/mois, 1 000 envois).
- **DPA :** aucun document téléchargeable trouvé sur leur site → **à demander à support@form.taxi**
- **Espace administrateur :** https://form.taxi/panel (demandes reçues, réglages du formulaire)
- **Sources :**
  - Politique de confidentialité : https://form.taxi/en/privacy
  - Tarifs : https://form.taxi/en/plans
  - Champs fonctionnels (`_subject`, `_replyto`, `_lang`) : https://docs.form.taxi/en/functional-fields
  - Envoi en JavaScript : https://docs.form.taxi/en/javascript

### Mailjet — transmission des emails (via Form.taxi)

- **Groupe :** Sinch
- **Serveurs :** Google Cloud Platform, Francfort (Allemagne) et Saint-Ghislain (Belgique). Citation : *« Your data is stored in our secure data centers with Google Cloud Platform in Frankfurt (Germany) and Saint-Ghislain (Belgium). »*
- **Relation :** sous-traitant de Form.taxi, pas de contrat direct avec Firmsup
- **Source :** https://www.mailjet.com/security-privacy/

### Calendly — prise de rendez-vous

- **Société :** Calendly LLC, États-Unis
- **Serveurs :** États-Unis (ou autres pays où Calendly opère)
- **Encadrement du transfert :** certifié **EU-U.S. Data Privacy Framework**, plus clauses contractuelles types et UK Addendum. Citation : *« We rely on the EU-U.S. Data Privacy Framework, Standard Contractual Clauses and the UK Addendum to legally transfer Personal Data. »*
- **Données reçues :** nom et email (pré-remplis depuis le formulaire d'audit), créneau choisi, réponses aux éventuelles questions de l'événement
- **DPA :** à récupérer dans la section « Legal » du site Calendly (non consulté lors de la vérification)
- **Source :** https://calendly.com/legal/privacy-notice

### Google (Gmail) — réception des demandes

- **Adresse :** firmsupfrance@gmail.com
- **Problème :** un compte Gmail personnel ne donne **pas de contrat de traitement des données** avec Google. Les demandes des prospects y arrivent pourtant en clair.
- **Certification Data Privacy Framework de Google :** non vérifiée lors de cette revue — à confirmer avant de la citer dans la politique.
- **Recommandation :** passer à une adresse sur votre domaine (ex. contact@firmsup.io) via une offre professionnelle qui inclut un DPA. Cela règle aussi le signal « @gmail.com » relevé dans `AUDIT.md`.

### Anthropic — assistant FAQ (API Claude)

- **Rôle :** génère les réponses de l'assistant FAQ affiché sur toutes les pages (bouton en bas à droite)
- **Modèle :** `claude-haiku-4-5-20251001`, appelé uniquement depuis la route serveur `/api/assistant`
- **Données transmises :** les messages du visiteur et les réponses précédentes de la conversation en cours (10 derniers échanges au maximum), plus le contenu public du site. Ni l'adresse IP ni l'identité du visiteur ne sont transmises à Anthropic.
- **Conservation chez Anthropic :** *« For Anthropic API users, we automatically delete inputs and outputs on our backend within 30 days of receipt or generation »* — sauf accord de conservation plus longue, violation des règles d'usage ou obligation légale
- **Localisation et encadrement du transfert :** non précisés sur la page consultée → à vérifier dans le DPA / Trust Center d'Anthropic avant de les citer
- **Côté Firmsup :** aucune conversation stockée (ni serveur, ni navigateur). Seuls des compteurs de limite sont gardés en mémoire du serveur : empreinte hachée de l'IP, effacée au bout de 24 h.
- **Information du visiteur :** le panneau indique dès l'ouverture qu'il s'agit d'un assistant IA et demande de ne pas saisir d'informations personnelles
- **Alternative si le « tout en Europe » devient impératif :** le même modèle via un fournisseur cloud en région européenne (à vérifier)
- **Source :** https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data

### Hébergeur du site — à choisir

- Toujours marqué `[À compléter]` dans les mentions légales et la politique de confidentialité.
- Il reçoit au minimum les adresses IP et les journaux de connexion des visiteurs.
- À vérifier au moment du choix : pays des serveurs, région d'exécution (UE si possible), DPA.

---

## Prestataire écarté

### Web3Forms — remplacé par Form.taxi le 10/09/2026

- **Société :** Web3Creative, Kerala, Inde
- **Serveurs :** États-Unis (région US-East)
- **Conservation :** ne stocke pas les demandes ; journaux techniques supprimés environ tous les 2 mois
- **Motif du rejet :** aucun mécanisme de transfert hors UE identifiable, incompatible avec le positionnement « vos données restent en Europe »
- **Source :** https://docs.web3forms.com/getting-started/faq

---

## Données collectées par les formulaires

| Formulaire | Champs |
|---|---|
| `/audit` | nom, entreprise, email professionnel, téléphone (facultatif), taille de l'entreprise, outils actuels, demande |
| `/contact` | nom, email, sujet, message |

Les deux contiennent aussi un champ caché anti-robots (`botcheck`) : s'il est coché, rien n'est envoyé.

## Où c'est configuré dans le code

| Réglage | Fichier |
|---|---|
| Code du formulaire Form.taxi (`FORMTAXI_CODE`) | `src/lib/forms.ts` |
| Lien Calendly (`CALENDLY_URL`) | `src/app/audit/page.tsx` |
| Domaines autorisés (Content-Security-Policy) | `next.config.ts` — `connect-src` pour Form.taxi, `frame-src` pour Calendly |
| Clé API Anthropic (`ANTHROPIC_API_KEY`) | `.env.local` en local (exclu de git), variables d'environnement chez l'hébergeur |
| Assistant FAQ : modèle, limites, garde-fou | `src/app/api/assistant/route.ts`, `src/lib/assistant/` |
| Texte affiché aux visiteurs | `src/app/politique-de-confidentialite/page.tsx` |

---

## À faire

- [ ] Créer le compte Form.taxi et renseigner `FORMTAXI_CODE`
- [ ] Demander le DPA à support@form.taxi
- [ ] Créer le compte Calendly, renseigner `CALENDLY_URL`, récupérer le DPA
- [ ] Choisir l'hébergeur et compléter mentions légales + politique de confidentialité
- [ ] Passer à une adresse email sur le domaine firmsup.io avec DPA
- [ ] Créer la clé API Anthropic, fixer un plafond de dépenses mensuel, récupérer le DPA d'Anthropic
- [ ] Mentionner l'assistant FAQ (Anthropic) dans la politique de confidentialité
- [ ] Mettre à jour la politique de confidentialité à partir de ce registre : retirer « hébergées en Europe » de l'intro et « aucun transfert hors UE » de « Ce que nous ne faisons pas », lister les prestataires ci-dessus, ajouter une section « Transferts hors de l'Union européenne » (Calendly, Google). Faire relire par un juriste.
