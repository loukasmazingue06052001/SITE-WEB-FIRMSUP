"use client"

import { useEffect, useRef, useState } from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { LiquidButton } from "@/components/ui/liquid-button"

/* ═══════════════════════════════════════════════════════════
   FAQ - 6 catégories, accordéon accessible, ancres par question
   Chaque question est adressable : /faq#<slug>
   ═══════════════════════════════════════════════════════════ */

/* Hauteur header fixe + barre de filtres sticky */
const SCROLL_MARGIN = 160

interface FaqItem {
  slug: string
  q: string
  a: string
  tarifLink?: boolean // question « ↗ » : renvoie vers /tarifs
}

interface FaqCategory {
  id: string
  title: string
  note?: string
  items: FaqItem[]
}

const CATEGORIES: FaqCategory[] = [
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

/* Balisage FAQPage schema.org - résultats enrichis Google */
const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: CATEGORIES.flatMap((c) =>
    c.items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    }))
  ),
}

const FILTER_LABELS: Record<string, string> = {
  fonctionnement: "Fonctionnement",
  outils: "Vos outils",
  confiance: "Confiance",
  equipes: "Vos équipes",
  resultats: "Résultats",
  tarifs: "Tarifs",
}

export default function FaqPage() {
  const listRef = useRef<HTMLDivElement>(null)
  const [activeCat, setActiveCat] = useState<string>("fonctionnement")

  /* Question adressable par URL : ouvre le <details> ciblé par le hash */
  useEffect(() => {
    const openFromHash = () => {
      const slug = window.location.hash.slice(1)
      if (!slug) return
      const el = document.getElementById(slug)
      if (el instanceof HTMLDetailsElement) {
        el.open = true
        el.scrollIntoView({ block: "start" })
      }
    }
    openFromHash()
    window.addEventListener("hashchange", openFromHash)
    return () => window.removeEventListener("hashchange", openFromHash)
  }, [])

  /* Scroll-spy sur les catégories pour le filtre sticky */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        const first = visible[0]
        if (first) setActiveCat(first.target.id)
      },
      { rootMargin: `-${SCROLL_MARGIN}px 0px -55% 0px`, threshold: 0 }
    )
    CATEGORIES.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  /* Une seule question ouverte à la fois */
  const handleToggle = (e: React.SyntheticEvent<HTMLDetailsElement>) => {
    const current = e.currentTarget
    if (!current.open || !listRef.current) return
    listRef.current.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((d) => {
      if (d !== current) d.open = false
    })
  }

  return (
    <>
      {/* SEO - FAQPage schema.org (résultats enrichis Google) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }}
      />

      <Navbar />
      <main style={{ background: "#F6F5FC", minHeight: "100vh" }}>

        {/* ═══ HERO ═══ */}
        <section style={{ maxWidth: 760, margin: "0 auto", padding: "clamp(160px, 15vw, 200px) clamp(16px, 5vw, 40px) clamp(28px, 3vw, 44px)", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--font-poppins)", fontSize: 13, fontWeight: 600, letterSpacing: "0.18em", color: "#2ECC8A", textTransform: "uppercase", marginBottom: 16 }}>
            FAQ
          </p>
          <h1 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(30px, 4.2vw, 56px)", color: "#16113A", lineHeight: "110%", marginBottom: 20 }}>
            Les questions qu&apos;on<br />nous pose vraiment
          </h1>
          <p style={{ fontFamily: "var(--font-poppins)", fontSize: "clamp(14.5px, 1.5vw, 16px)", color: "#6B6B8A", lineHeight: "170%", maxWidth: 520, margin: "0 auto" }}>
            Y compris celles qui fâchent. Si la vôtre n&apos;y est pas,{" "}
            <a href="/contact" style={{ color: "#6C3CE1", fontWeight: 600 }}>écrivez-nous</a>
            {" "}- on répond en moins de 12h.
          </p>
        </section>

        {/* ═══ FILTRE PAR CATÉGORIE - capsule flottante collée sous la navbar ═══ */}
        <nav
          aria-label="Catégories de questions"
          className="no-scrollbar"
          style={{
            position: "fixed",
            top: 80,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 900,
            display: "flex",
            gap: 4,
            maxWidth: "calc(100vw - 32px)",
            overflowX: "auto",
            whiteSpace: "nowrap",
            padding: 5,
            background: "rgba(255,255,255,0.55)",
            backdropFilter: "blur(18px) saturate(160%)",
            WebkitBackdropFilter: "blur(18px) saturate(160%)",
            border: "1px solid rgba(255,255,255,0.45)",
            borderRadius: 999,
            boxShadow: "0 4px 24px rgba(0,0,0,0.08), 0 1px 0 rgba(255,255,255,0.90) inset",
          }}
        >
          {CATEGORIES.map(({ id }) => {
            const isActive = activeCat === id
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? "true" : undefined}
                style={{
                  fontFamily: "var(--font-poppins)",
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: isActive ? "#FFFFFF" : "rgba(22,17,58,0.7)",
                  background: isActive ? "#6C3CE1" : "transparent",
                  borderRadius: 999,
                  padding: "8px 16px",
                  textDecoration: "none",
                  transition: "background 0.2s ease, color 0.2s ease",
                  flexShrink: 0,
                }}
              >
                {FILTER_LABELS[id]}
              </a>
            )
          })}
        </nav>

        {/* ═══ LES 6 CATÉGORIES ═══ */}
        <div ref={listRef} style={{ maxWidth: 860, margin: "0 auto", padding: "clamp(32px, 4vw, 56px) clamp(16px, 5vw, 40px) clamp(48px, 6vw, 72px)" }}>
          <style>{`
            .faq-item summary { cursor: pointer; list-style: none; display: flex; justify-content: space-between; align-items: center; gap: 16px; }
            .faq-item summary::-webkit-details-marker { display: none; }
            .faq-item summary::after { content: '+'; font-family: var(--font-texgyre); font-size: 22px; font-weight: 700; color: #6C3CE1; flex-shrink: 0; transition: transform 0.25s ease; }
            .faq-item[open] summary::after { transform: rotate(45deg); }
            .faq-item summary:focus-visible { outline: 2px solid #6C3CE1; outline-offset: 4px; border-radius: 8px; }
            .faq-item[open] { border-color: rgba(108,60,225,0.4) !important; }
            @media (prefers-reduced-motion: reduce) {
              .faq-item summary::after { transition: none; }
            }
          `}</style>

          {CATEGORIES.map((cat) => (
            <section key={cat.id} id={cat.id} style={{ scrollMarginTop: SCROLL_MARGIN, marginBottom: "clamp(40px, 5vw, 64px)" }}>
              <h2 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(22px, 2.8vw, 32px)", color: "#16113A", lineHeight: "115%", marginBottom: cat.note ? 8 : 20 }}>
                {cat.title}
              </h2>
              {cat.note && (
                <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14, fontStyle: "italic", color: "#6B6B8A", marginBottom: 20 }}>
                  {cat.note}
                </p>
              )}

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {cat.items.map((item) => (
                  <details
                    key={item.slug}
                    id={item.slug}
                    className="faq-item"
                    onToggle={handleToggle}
                    style={{ scrollMarginTop: SCROLL_MARGIN, background: "#FFFFFF", border: "1px solid #E2DFF5", borderRadius: 16, padding: "18px 22px", transition: "border-color 0.2s ease" }}
                  >
                    <summary style={{ fontFamily: "var(--font-poppins)", fontWeight: 600, fontSize: 15, color: "#16113A", lineHeight: "150%" }}>
                      <span>
                        {item.q}
                        {item.tarifLink && <span aria-hidden="true" style={{ color: "#6C3CE1", marginLeft: 6 }}>↗</span>}
                      </span>
                    </summary>
                    <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14.5, color: "#6B6B8A", lineHeight: "170%", marginTop: 12, marginBottom: item.tarifLink ? 10 : 0 }}>
                      {item.a}
                    </p>
                    {item.tarifLink && (
                      <a href="/tarifs" style={{ fontFamily: "var(--font-poppins)", fontSize: 13.5, fontWeight: 600, color: "#6C3CE1", textDecoration: "none" }}>
                        Le détail sur la page Tarifs →
                      </a>
                    )}
                  </details>
                ))}
              </div>

              {cat.id === "tarifs" && (
                <div style={{ marginTop: 24, textAlign: "center" }}>
                  <LiquidButton href="/tarifs" variant="secondary" style={{ fontSize: 15, padding: "14px 32px" }}>
                    Voir le détail des tarifs
                  </LiquidButton>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* ═══ CTA FINAL ═══ */}
        <section style={{ maxWidth: 720, margin: "0 auto", padding: "0 clamp(16px, 5vw, 40px) clamp(72px, 9vw, 120px)", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(26px, 3.4vw, 44px)", color: "#16113A", lineHeight: "112%", marginBottom: 16 }}>
            Votre question n&apos;y est pas ?
          </h2>
          <p style={{ fontFamily: "var(--font-poppins)", fontSize: "clamp(14.5px, 1.5vw, 16px)", color: "#6B6B8A", lineHeight: "170%", maxWidth: 480, margin: "0 auto 32px" }}>
            Posez-la à l&apos;audit. 30 minutes, sans engagement - et on répond aussi aux questions gênantes.
          </p>
          <LiquidButton href="/audit" variant="primary" style={{ fontSize: 16, padding: "17px 40px" }}>
            Réserver mon audit
          </LiquidButton>
        </section>

      </main>
      <Footer />
    </>
  )
}
