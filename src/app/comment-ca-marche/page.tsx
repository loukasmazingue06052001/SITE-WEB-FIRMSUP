"use client"

import { useEffect, useRef } from "react"
import Navbar from "@/components/Navbar"
import { LiquidButton } from "@/components/ui/liquid-button"
import Footer from "@/components/Footer"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

/* ── Hauteur du header fixe : les ancres doivent atterrir dessous, titre visible. ── */
const SCROLL_MARGIN = 110

/* ── Bloc 1 : les 4 étapes ── */
const STEPS = [
  {
    num: "01",
    title: "Audit",
    subtitle: "30 minutes pour identifier les 3 tâches qui vous coûtent le plus. Le diagnostic vous est remis, que vous travailliez avec nous ou non.",
    body: "Nous analysons vos processus et identifions les 3 tâches qui mobilisent le plus de temps. Sans engagement.",
    detail: "Durée : 30 minutes · Format : visioconférence ou téléphone · Résultat : un diagnostic et les 3 automatisations prioritaires.",
    color: "#2ECC8A",
  },
  {
    num: "02",
    title: "Le plan de mise en place",
    subtitle: "Vous savez précisément ce qui sera mis en place, sur quels outils, et le gain attendu, avant toute signature.",
    body: "À l'issue de l'audit, vous disposez d'un plan écrit : l'ordre de mise en place des 9 systèmes, le socle retenu, la liste des outils à connecter, le gain de temps chiffré et le prix. Rien n'est laissé à préciser plus tard. Vous décidez ensuite de valider ou non.",
    detail: "Durée : 3 à 5 jours · Format : un document écrit, sans jargon · Résultat : un plan chiffré, validé par vous.",
    color: "#6C3CE1",
  },
  {
    num: "03",
    title: "La mise en place",
    subtitle: "Les systèmes sont connectés à vos outils existants. Votre activité se poursuit normalement pendant la mise en place.",
    body: "Nous configurons, connectons et testons les systèmes sur vos dossiers réels. Rien n'est mis en service avant d'avoir fonctionné correctement devant vous. Aucun logiciel à apprendre, aucune équipe à former, aucune habitude à changer.",
    detail: "Durée : 2 à 4 semaines selon le nombre de systèmes · Format : vous validez chaque étape · Résultat : vos systèmes fonctionnent sur vos outils, avec vos données.",
    color: "#4A22B0",
  },
  {
    num: "04",
    title: "Le suivi",
    subtitle: "Une fois les systèmes en service, nous les surveillons, les corrigeons et les améliorons.",
    body: "Un système d'automatisation demande un suivi : vos processus évoluent, vos outils sont mis à jour, vos volumes changent. Nous surveillons les erreurs et ajustons les réglages pour que vos 9 systèmes restent adaptés à votre activité.",
    detail: "Durée : en continu · Format : rapport mensuel et interlocuteur unique · Résultat : des systèmes adaptés à votre activité dans la durée.",
    color: "#2ECC8A",
  },
]

/* ── Bloc 2 : quel socle pour qui ── */
const SOCLES = [
  { name: "Notion", who: "Petites structures, artisans, indépendants", why: "Souple, économique, adapté précisément à votre métier" },
  { name: "HubSpot", who: "PME dotées d'une équipe commerciale", why: "Bon équilibre entre fonctionnalités et simplicité, version gratuite complète" },
  { name: "Salesforce", who: "Entreprises déjà équipées, ou volumes importants", why: "Très complet ; nous utilisons votre installation existante" },
  { name: "Airtable · Odoo · Pipedrive", who: "Si vous en utilisez déjà un", why: "Pas de migration : il devient votre socle" },
]

/* ── Bloc 3 : bandeau logos ── */
const LOGOS = ["Gmail", "Outlook", "HubSpot", "Salesforce", "Notion", "Slack", "WhatsApp", "Stripe", "Qonto", "Pennylane", "Google Drive", "Airtable", "Calendly", "Sage", "Shopify"]

/* ── Bloc 4 : la liste des outils ── */
const TOOL_CATEGORIES = [
  { cat: "CRM & gestion", tools: ["HubSpot", "Salesforce", "Pipedrive", "Notion", "Airtable", "Odoo", "Monday", "Zoho", "Sellsy", "Axonaut", "Teamleader"] },
  { cat: "E-mail et agenda", tools: ["Gmail", "Outlook", "Google Agenda", "Calendly", "Cal.com"] },
  { cat: "Messagerie et téléphonie", tools: ["WhatsApp Business", "Slack", "Microsoft Teams", "Aircall", "Ringover", "SMS", "LinkedIn"] },
  { cat: "Devis, facturation et comptabilité", tools: ["Pennylane", "Sellsy", "Axonaut", "Sage", "EBP", "Cegid", "Tiime", "Indy", "QuickBooks"] },
  { cat: "Paiement et banque", tools: ["Stripe", "Qonto", "GoCardless", "PayPal", "Shine"] },
  { cat: "Documents et signature", tools: ["Yousign", "DocuSign", "Google Drive", "Dropbox", "SharePoint", "OneDrive"] },
  { cat: "Assistance client", tools: ["Zendesk", "Intercom", "Crisp", "Freshdesk"] },
  { cat: "Logiciels métier et commerce en ligne", tools: ["Batigest", "Obat", "Shopify", "WooCommerce", "Prestashop"] },
]

/* ── Bloc 5 : propriété ── */
const OWNERSHIP = [
  { strong: "Tout fonctionne sur vos comptes.", text: "Gmail, HubSpot, Notion, Stripe : rien n'est installé sur une plateforme Firmsup dont vous deviendriez dépendant." },
  { strong: "Vos données vous appartiennent.", text: "Elles ne transitent pas par un serveur Firmsup, ne sont ni revendues ni réutilisées. Vous contrôlez tous les accès et pouvez nous les retirer à tout moment." },
  { strong: "Si vous arrêtez, les systèmes continuent de fonctionner.", text: "Vous récupérez leur documentation complète et les accès administrateur." },
]

/* ── Bloc 6 : périmètre ── */
const NOT_DOING = [
  { strong: "Pas de publicité en ligne.", text: "Ni Google Ads, ni Meta, ni LinkedIn Ads." },
  { strong: "Pas de référencement naturel ni de création de contenu.", text: "Ces prestations relèvent d'autres spécialistes." },
  { strong: "Pas de prospection de masse.", text: "Aucun envoi d'e-mails à des fichiers d'adresses achetés." },
  { strong: "Aucun remplacement de personnel.", text: "Vos équipes conservent leur poste et sont déchargées des tâches répétitives." },
]

/* ── Styles factorisés ── */
const eyebrowStyle: React.CSSProperties = { fontFamily: "var(--font-poppins)", fontSize: 13, fontWeight: 600, letterSpacing: "0.18em", color: "#2ECC8A", textTransform: "uppercase", marginBottom: 16 }
const h2Style: React.CSSProperties = { fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(28px, 3.6vw, 48px)", color: "#16113A", lineHeight: "112%", marginBottom: 20 }
const bodyStyle: React.CSSProperties = { fontFamily: "var(--font-poppins)", fontSize: "clamp(14.5px, 1.5vw, 16px)", color: "#6B6B8A", lineHeight: "170%" }

export default function CommentCaMarchePage() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".ccm-header-child", { y: 28, opacity: 0, duration: 0.75, stagger: 0.13, ease: "power2.out", delay: 0.15 })

      gsap.from(".ccm-line", {
        scaleY: 0,
        transformOrigin: "top center",
        ease: "none",
        scrollTrigger: { trigger: ".ccm-steps-list", start: "top 70%", end: "bottom 55%", scrub: 0.8 },
      })

      gsap.utils.toArray<HTMLElement>(".ccm-step").forEach((step) => {
        gsap.from(step.querySelector(".ccm-circle"), {
          scale: 0, opacity: 0, duration: 0.55, ease: "back.out(1.8)",
          scrollTrigger: { trigger: step, start: "top 76%" },
        })
        gsap.from([step.querySelector(".ccm-step-title"), step.querySelector(".ccm-step-sub"), step.querySelector(".ccm-step-desc"), step.querySelector(".ccm-step-detail")], {
          x: 36, opacity: 0, duration: 0.65, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: step, start: "top 74%" },
        })
      })

      gsap.utils.toArray<HTMLElement>(".ccm-reveal").forEach((el) => {
        gsap.from(el, {
          y: 32, opacity: 0, duration: 0.7, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 82%" },
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <>
      <Navbar />
      <main ref={containerRef} style={{ background: "#F6F5FC", minHeight: "100vh" }}>

        {/* ═══ HERO ═══ */}
        <section style={{ maxWidth: 860, margin: "0 auto", padding: "clamp(100px, 10vw, 140px) clamp(16px, 5vw, 80px) clamp(32px, 4vw, 48px)", textAlign: "center" }}>
          <p className="ccm-header-child" style={eyebrowStyle}>Notre méthode</p>
          <h1 className="ccm-header-child" style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(32px, 4.5vw, 64px)", color: "#16113A", lineHeight: "108%", marginBottom: 20 }}>
            De l&apos;audit au suivi,<br />en 4 étapes
          </h1>
          <p className="ccm-header-child" style={{ ...bodyStyle, maxWidth: 520, margin: "0 auto" }}>
            Une méthode claire, sans jargon technique. Vous savez à tout moment où en est le projet.
          </p>
        </section>

        {/* ═══ BLOC 1 - LES 4 ÉTAPES ═══ */}
        <section id="etapes" style={{ scrollMarginTop: SCROLL_MARGIN, maxWidth: 860, margin: "0 auto", padding: "clamp(48px, 6vw, 80px) clamp(16px, 5vw, 80px) clamp(60px, 7vw, 100px)", position: "relative" }}>
          <div className="ccm-line" style={{ position: "absolute", left: "clamp(16px, 5vw, 80px)", top: 90, bottom: 40, width: 2, background: "linear-gradient(to bottom, rgba(108,60,225,0.5) 0%, rgba(108,60,225,0.08) 100%)", marginLeft: 35, pointerEvents: "none", borderRadius: 2 }} />

          <div className="ccm-steps-list" style={{ display: "flex", flexDirection: "column" }}>
            {STEPS.map(({ num, title, subtitle, body, detail, color }, i) => (
              <div key={num} className="ccm-step" style={{ display: "grid", gridTemplateColumns: "72px 1fr", gap: 32, padding: "48px 0", borderBottom: i < STEPS.length - 1 ? "1px solid #E2DFF5" : "none", alignItems: "flex-start", position: "relative" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", position: "relative", zIndex: 1 }}>
                  <div className="ccm-circle" style={{ width: 48, height: 48, borderRadius: "50%", background: "#F6F5FC", border: `2px solid ${color}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: `0 0 0 6px ${color}18` }}>
                    <span style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: 14, color }}>{num}</span>
                  </div>
                </div>
                <div style={{ paddingTop: 8 }}>
                  <h2 className="ccm-step-title" style={{ fontFamily: "var(--font-texgyre)", fontWeight: 700, fontSize: "clamp(22px, 3vw, 30px)", color: "#16113A", marginBottom: 10, lineHeight: "115%" }}>{title}</h2>
                  <p className="ccm-step-sub" style={{ fontFamily: "var(--font-poppins)", fontSize: 15.5, fontWeight: 500, color: "#16113A", lineHeight: "160%", marginBottom: 12 }}>{subtitle}</p>
                  <p className="ccm-step-desc" style={{ ...bodyStyle, marginBottom: 20 }}>{body}</p>
                  <div className="ccm-step-detail" style={{ background: "#FFFFFF", borderRadius: 12, padding: "14px 18px", border: "1px solid #E2DFF5", display: "inline-block" }}>
                    <p style={{ fontFamily: "var(--font-poppins)", fontSize: 13, color: "#6B6B8A", lineHeight: "155%", margin: 0 }}>{detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ BLOC 2 - L'ADAPTATION À VOS OUTILS ═══ */}
        <section id="vos-outils" style={{ scrollMarginTop: SCROLL_MARGIN, background: "#FFFFFF", borderTop: "1px solid #E2DFF5", borderBottom: "1px solid #E2DFF5" }}>
          <div style={{ maxWidth: 860, margin: "0 auto", padding: "clamp(60px, 8vw, 110px) clamp(16px, 5vw, 80px)" }}>
            <div className="ccm-reveal">
              <p style={eyebrowStyle}>Vos outils, pas les nôtres</p>
              <h2 style={h2Style}>Vous gardez vos outils.<br />Les systèmes s&apos;y adaptent.</h2>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 16.5, fontStyle: "italic", color: "#16113A", lineHeight: "165%", marginBottom: 20 }}>
                La plupart des projets d&apos;automatisation échouent pour une raison simple : ils imposent à l&apos;entreprise de changer d&apos;outils. Notre approche est inverse.
              </p>
              <p style={{ ...bodyStyle, marginBottom: 14 }}>
                Vos outils fonctionnent, vos équipes les maîtrisent et votre historique s&apos;y trouve. Les remplacer n&apos;apporte rien et met le projet en risque.
              </p>
              <p style={{ ...bodyStyle, marginBottom: 0 }}>
                <strong style={{ color: "#16113A" }}>Nous conservons vos outils et y connectons les systèmes,</strong> en arrière-plan. Personne ne change ses habitudes.
              </p>
            </div>

            {/* Le socle */}
            <div className="ccm-reveal" style={{ marginTop: 56 }}>
              <h3 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 700, fontSize: "clamp(21px, 2.4vw, 28px)", color: "#16113A", marginBottom: 16 }}>
                Le socle : un point central pour vos données
              </h3>
              <p style={{ ...bodyStyle, marginBottom: 14 }}>
                Vos outils ne sont pas en cause : ils ne communiquent pas entre eux. Un client dans Gmail, son devis dans un tableur, sa facture dans le logiciel comptable, ses échanges dans WhatsApp : personne n&apos;a de vue d&apos;ensemble.
              </p>
              <p style={{ ...bodyStyle, marginBottom: 20 }}>
                Nous choisissons avec vous <strong style={{ color: "#16113A" }}>un socle</strong>, souvent <strong style={{ color: "#16113A" }}>Notion</strong>, <strong style={{ color: "#16113A" }}>HubSpot</strong> ou <strong style={{ color: "#16113A" }}>Salesforce</strong> selon votre taille et votre budget, qui centralise les informations de l&apos;entreprise. Tous vos outils l&apos;alimentent, et les systèmes travaillent à partir de lui.
              </p>
              <div style={{ background: "#EDE8FC", borderLeft: "3px solid #6C3CE1", borderRadius: "0 12px 12px 0", padding: "16px 20px" }}>
                <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14.5, color: "#16113A", lineHeight: "165%", margin: 0 }}>
                  <strong>Concrètement,</strong> vous continuez à envoyer vos e-mails depuis Gmail et vos devis depuis votre logiciel habituel. Toutes les informations sont réunies au même endroit, à jour, sans ressaisie.
                </p>
              </div>
            </div>

            {/* Quel socle pour qui */}
            <div className="ccm-reveal" style={{ marginTop: 56 }}>
              <h3 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 700, fontSize: "clamp(21px, 2.4vw, 28px)", color: "#16113A", marginBottom: 24 }}>
                Quel socle pour quelle entreprise
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {SOCLES.map((s) => (
                  <div key={s.name} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "8px 24px", background: "#F6F5FC", border: "1px solid #E2DFF5", borderRadius: 16, padding: "18px 22px", alignItems: "center" }}>
                    <p style={{ fontFamily: "var(--font-texgyre)", fontWeight: 700, fontSize: 17, color: "#6C3CE1", margin: 0 }}>{s.name}</p>
                    <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14, color: "#16113A", fontWeight: 500, margin: 0 }}>{s.who}</p>
                    <p style={{ fontFamily: "var(--font-poppins)", fontSize: 13.5, color: "#6B6B8A", margin: 0 }}>{s.why}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ BLOC 3 + 4 - LOGOS + LISTE DES OUTILS ═══ */}
        <section id="outils-compatibles" style={{ scrollMarginTop: SCROLL_MARGIN, maxWidth: 1100, margin: "0 auto", padding: "clamp(60px, 8vw, 110px) clamp(16px, 5vw, 80px)" }}>

          {/* Bandeau logos - défilement continu */}
          <div className="ccm-reveal" style={{ textAlign: "center", marginBottom: 24 }}>
            <p style={{ ...eyebrowStyle, marginBottom: 8 }}>Exemples d&apos;outils compatibles</p>
          </div>
          <div className="ccm-reveal" style={{ overflow: "hidden", position: "relative", marginBottom: "clamp(48px, 6vw, 72px)", maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)", WebkitMaskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)" }}>
            <div className="animate-marquee-left" style={{ display: "flex", gap: 14, width: "max-content", animationDuration: "38s" }}>
              {[...LOGOS, ...LOGOS].map((logo, i) => (
                <span
                  key={`${logo}-${i}`}
                  className="ccm-logo-chip"
                  style={{
                    fontFamily: "var(--font-texgyre)",
                    fontWeight: 700,
                    fontSize: 16,
                    color: "#9A96B5",
                    background: "#FFFFFF",
                    border: "1px solid #E2DFF5",
                    borderRadius: 12,
                    padding: "12px 22px",
                    whiteSpace: "nowrap",
                    transition: "color 0.25s ease, border-color 0.25s ease",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => { const el = e.currentTarget; el.style.color = "#6C3CE1"; el.style.borderColor = "#6C3CE1" }}
                  onMouseLeave={(e) => { const el = e.currentTarget; el.style.color = "#9A96B5"; el.style.borderColor = "#E2DFF5" }}
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>

          {/* Liste complète */}
          <div className="ccm-reveal" style={{ textAlign: "center", marginBottom: 40 }}>
            <h2 style={h2Style}>Plus de 100 outils compatibles</h2>
          </div>

          <div className="ccm-reveal" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {TOOL_CATEGORIES.map(({ cat, tools }) => (
              <div key={cat} style={{ background: "#FFFFFF", border: "1px solid #E2DFF5", borderRadius: 18, padding: "22px 24px" }}>
                <p style={{ fontFamily: "var(--font-poppins)", fontWeight: 700, fontSize: 12.5, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6C3CE1", marginBottom: 14 }}>{cat}</p>
                <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14, color: "#6B6B8A", lineHeight: "195%", margin: 0 }}>
                  {tools.join(" · ")}
                </p>
              </div>
            ))}
          </div>

          {/* Encadré : outil pas dans la liste */}
          <div className="ccm-reveal" style={{ marginTop: 32, background: "#EDE8FC", borderRadius: 20, padding: "clamp(24px, 4vw, 40px)", border: "1px solid rgba(108,60,225,0.18)" }}>
            <h3 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 700, fontSize: "clamp(19px, 2.2vw, 24px)", color: "#16113A", marginBottom: 14 }}>
              Votre outil n&apos;est pas dans la liste ?
            </h3>
            <p style={{ ...bodyStyle, marginBottom: 12 }}>
              La liste n&apos;est pas exhaustive. Nous connectons tout outil disposant d&apos;une interface de programmation (API). Pour les autres, une solution existe presque toujours : export automatisé, connecteur sur mesure ou passerelle.
            </p>
            <p style={{ ...bodyStyle, marginBottom: 20 }}>
              Si un outil est réellement fermé, nous vous le signalons dès l&apos;audit, avant toute signature.
            </p>
            <LiquidButton href="/contact" variant="secondary" style={{ fontSize: 14.5, padding: "13px 28px" }}>
              Indiquez-nous vos outils : réponse sous 24h
            </LiquidButton>
          </div>
        </section>

        {/* ═══ BLOC 5 - LA PROPRIÉTÉ ═══ */}
        <section id="propriete" style={{ scrollMarginTop: SCROLL_MARGIN, background: "#16113A" }}>
          <div style={{ maxWidth: 860, margin: "0 auto", padding: "clamp(60px, 8vw, 110px) clamp(16px, 5vw, 80px)" }}>
            <div className="ccm-reveal">
              <p style={eyebrowStyle}>Propriété et réversibilité</p>
              <h2 style={{ ...h2Style, color: "#FFFFFF" }}>À qui appartiennent les systèmes ?</h2>
              <p style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(22px, 2.6vw, 30px)", color: "#2ECC8A", marginBottom: 20 }}>
                À vous, entièrement.
              </p>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 15.5, color: "rgba(255,255,255,0.72)", lineHeight: "170%", marginBottom: 36 }}>
                C&apos;est une inquiétude légitime face à tout prestataire : que se passe-t-il si vous arrêtez ? Voici la réponse.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {OWNERSHIP.map((o) => (
                <div key={o.strong} className="ccm-reveal" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 18, padding: "22px 26px" }}>
                  <p style={{ fontFamily: "var(--font-poppins)", fontSize: 15, color: "rgba(255,255,255,0.75)", lineHeight: "170%", margin: 0 }}>
                    <strong style={{ color: "#FFFFFF" }}>{o.strong}</strong> {o.text}
                  </p>
                </div>
              ))}
            </div>

            {/* RGPD */}
            <div className="ccm-reveal" style={{ marginTop: 28, background: "rgba(46,204,138,0.10)", border: "1px solid rgba(46,204,138,0.35)", borderRadius: 18, padding: "22px 26px" }}>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14.5, fontWeight: 600, color: "#2ECC8A", marginBottom: 8 }}>
                Conformité RGPD · Hébergement européen privilégié lorsque c&apos;est possible
              </p>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14, color: "rgba(255,255,255,0.65)", lineHeight: "165%", margin: 0 }}>
                Chaque mission est encadrée par un accord de traitement des données (DPA) signé au démarrage. Nous privilégions les outils hébergés en Europe lorsque c&apos;est possible et vous fournissons, sur demande, la liste des outils utilisés et leur lieu d&apos;hébergement.
              </p>
            </div>

            <p className="ccm-reveal" style={{ fontFamily: "var(--font-poppins)", fontSize: 15, fontStyle: "italic", color: "rgba(255,255,255,0.55)", marginTop: 32, marginBottom: 0, textAlign: "center" }}>
              Nous souhaitons que vous restiez pour les résultats obtenus, pas par contrainte.
            </p>
          </div>
        </section>

        {/* ═══ BLOC 6 - LE PÉRIMÈTRE ═══ */}
        <section id="perimetre" style={{ scrollMarginTop: SCROLL_MARGIN, maxWidth: 860, margin: "0 auto", padding: "clamp(60px, 8vw, 110px) clamp(16px, 5vw, 80px)" }}>
          <div className="ccm-reveal">
            <p style={eyebrowStyle}>Notre périmètre</p>
            <h2 style={h2Style}>Ce que nous ne faisons pas</h2>
            <p style={{ ...bodyStyle, marginBottom: 32 }}>
              Voici précisément où s&apos;arrête notre travail, pour que vous ne payiez que ce qui vous est utile.
            </p>
          </div>

          <div className="ccm-reveal" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginBottom: 56 }}>
            {NOT_DOING.map((n) => (
              <div key={n.strong} style={{ background: "#FFFFFF", border: "1px solid #E2DFF5", borderRadius: 16, padding: "20px 24px", display: "flex", gap: 14, alignItems: "flex-start" }}>
                <span aria-hidden="true" style={{ width: 24, height: 24, borderRadius: "50%", background: "#FDECEC", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="#E5484D" strokeWidth="3" strokeLinecap="round" /></svg>
                </span>
                <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14.5, color: "#6B6B8A", lineHeight: "165%", margin: 0 }}>
                  <strong style={{ color: "#16113A" }}>{n.strong}</strong> {n.text}
                </p>
              </div>
            ))}
          </div>

          <div className="ccm-reveal">
            <h3 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 700, fontSize: "clamp(21px, 2.4vw, 28px)", color: "#16113A", marginBottom: 16 }}>
              Ce que nous faisons
            </h3>
            <p style={{ fontFamily: "var(--font-poppins)", fontSize: 16.5, fontWeight: 600, color: "#6C3CE1", marginBottom: 14 }}>
              Tout ce qui suit l&apos;arrivée d&apos;un prospect.
            </p>
            <p style={{ ...bodyStyle, marginBottom: 14 }}>
              Le trier, le qualifier en moins de 5 minutes, le relancer sans oubli, envoyer le devis le jour même et le relancer jusqu&apos;à la signature, accueillir le nouveau client, répondre à ses questions, classer les documents et vous adresser chaque lundi une synthèse de votre activité.
            </p>
            <p style={{ ...bodyStyle, marginBottom: 20 }}>
              Nous ne créons pas la demande : <strong style={{ color: "#16113A" }}>nous faisons en sorte qu&apos;aucune ne soit perdue.</strong> Le gain se trouve dans le traitement des prospects qui vous contactent déjà, plus que dans un budget publicitaire supplémentaire.
            </p>
            <div style={{ background: "#EDE8FC", borderLeft: "3px solid #6C3CE1", borderRadius: "0 12px 12px 0", padding: "16px 20px" }}>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14.5, color: "#16113A", lineHeight: "165%", margin: 0 }}>
                Si votre difficulté principale est le manque de prospects, nous vous le dirons dès l&apos;audit et vous orienterons vers les bons interlocuteurs. Nous ne vendons pas un système qui ne répond pas à votre besoin.
              </p>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
