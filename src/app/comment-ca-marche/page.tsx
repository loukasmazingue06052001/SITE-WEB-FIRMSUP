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
    subtitle: "30 minutes pour identifier les 3 tâches qui vous coûtent le plus cher. Vous repartez avec le diagnostic, que vous travailliez avec nous ou non.",
    body: "On analyse vos processus et on identifie les 3 tâches qui vous coûtent le plus de temps. Sans engagement.",
    detail: "Durée : 30 minutes · Format : visio ou téléphone · Résultat : un diagnostic clair avec les 3 automatisations prioritaires.",
    color: "#2ECC8A",
  },
  {
    num: "02",
    title: "Le plan de bataille",
    subtitle: "On vous montre exactement ce qu'on va installer, sur quels outils, et ce que ça vous rapporte - avant que vous ayez signé quoi que ce soit.",
    body: "Vous repartez de l'audit avec un plan écrit : l'ordre d'installation des 9 systèmes, le socle qui va les héberger, la liste de vos outils qu'on branche dessus, le gain de temps chiffré et le prix. Pas de « on verra en route ». Vous validez, ou pas.",
    detail: "Durée : 3 à 5 jours · Format : un document clair, sans jargon · Résultat : un plan validé avec un chiffrage précis et zéro zone d'ombre.",
    color: "#6C3CE1",
  },
  {
    num: "03",
    title: "L'installation",
    subtitle: "On branche les systèmes sur vos outils existants. Vous continuez à travailler normalement pendant qu'on construit.",
    body: "On configure, on connecte, on teste en conditions réelles sur vos vrais dossiers. Rien n'est mis en production tant que ça n'a pas tourné correctement devant vous. Vous n'avez ni logiciel à apprendre, ni équipe à former, ni habitude à changer.",
    detail: "Durée : 2 à 4 semaines selon le nombre de systèmes · Format : on travaille, vous validez à chaque jalon · Résultat : vos systèmes tournent, sur vos outils, avec vos données.",
    color: "#4A22B0",
  },
  {
    num: "04",
    title: "Le pilotage",
    subtitle: "Une fois lancé, on surveille, on corrige et on améliore. Vous, vous regardez les heures revenir.",
    body: "Un système d'automatisation, ce n'est pas un meuble qu'on livre et qu'on oublie. Vos process bougent, vos outils se mettent à jour, vos volumes changent. On surveille les erreurs, on ajuste les réglages, et vos 9 systèmes restent alignés sur votre activité.",
    detail: "Durée : en continu · Format : rapport mensuel + interlocuteur unique · Résultat : des systèmes qui restent alignés sur votre activité, mois après mois.",
    color: "#2ECC8A",
  },
]

/* ── Bloc 2 : quel socle pour qui ── */
const SOCLES = [
  { name: "Notion", who: "Petites structures, artisans, indépendants", why: "Souple, peu cher, on modèle exactement votre métier" },
  { name: "HubSpot", who: "PME avec une équipe commerciale", why: "Le meilleur rapport puissance/simplicité, version gratuite solide" },
  { name: "Salesforce", who: "Structures qui l'ont déjà, ou gros volumes", why: "Ultra-puissant, on se branche sur l'existant" },
  { name: "Airtable · Odoo · Pipedrive", who: "Si vous en avez déjà un qui tourne", why: "On ne migre pas : on l'utilise comme socle" },
]

/* ── Bloc 3 : bandeau logos ── */
const LOGOS = ["Gmail", "Outlook", "HubSpot", "Salesforce", "Notion", "Slack", "WhatsApp", "Stripe", "Qonto", "Pennylane", "Google Drive", "Airtable", "Calendly", "Sage", "Shopify"]

/* ── Bloc 4 : la liste des outils ── */
const TOOL_CATEGORIES = [
  { cat: "CRM & gestion", tools: ["HubSpot", "Salesforce", "Pipedrive", "Notion", "Airtable", "Odoo", "Monday", "Zoho", "Sellsy", "Axonaut", "Teamleader"] },
  { cat: "Mail & agenda", tools: ["Gmail", "Outlook", "Google Agenda", "Calendly", "Cal.com"] },
  { cat: "Messagerie & téléphonie", tools: ["WhatsApp Business", "Slack", "Microsoft Teams", "Aircall", "Ringover", "SMS", "LinkedIn"] },
  { cat: "Devis, facturation & compta", tools: ["Pennylane", "Sellsy", "Axonaut", "Sage", "EBP", "Cegid", "Tiime", "Indy", "QuickBooks"] },
  { cat: "Paiement & banque", tools: ["Stripe", "Qonto", "GoCardless", "PayPal", "Shine"] },
  { cat: "Documents & signature", tools: ["Yousign", "DocuSign", "Google Drive", "Dropbox", "SharePoint", "OneDrive"] },
  { cat: "Support client", tools: ["Zendesk", "Intercom", "Crisp", "Freshdesk"] },
  { cat: "Métier & e-commerce", tools: ["Batigest", "Obat", "Shopify", "WooCommerce", "Prestashop"] },
]

/* ── Bloc 5 : propriété ── */
const OWNERSHIP = [
  { strong: "Tout tourne sur vos comptes.", text: "Votre Gmail, votre HubSpot, votre Notion, votre Stripe. On n'installe rien sur une plateforme à nous dont vous deviendriez dépendant. Les systèmes vivent chez vous, pas chez nous." },
  { strong: "Vos données restent vos données.", text: "Elles ne transitent pas par un serveur Firmsup, on ne les revend pas, on ne les utilise pas ailleurs. Vous gardez la main sur tous les accès, et vous pouvez nous les retirer en un clic." },
  { strong: "Si vous partez, tout continue de tourner.", text: "Vous récupérez la documentation complète de vos systèmes et les accès administrateur. Rien ne s'éteint le jour où on arrête de travailler ensemble - ce serait une prise d'otage, pas un partenariat." },
]

/* ── Bloc 6 : périmètre ── */
const NOT_DOING = [
  { strong: "On ne fait pas de publicité.", text: "Ni Google Ads, ni Meta, ni LinkedIn Ads." },
  { strong: "On ne fait pas de SEO ni de création de contenu.", text: "On ne vous fera pas remonter dans Google." },
  { strong: "On ne fait pas de prospection de masse.", text: "Pas de cold emailing à 10 000 adresses achetées." },
  { strong: "On ne remplace personne.", text: "Vos équipes gardent leur travail - elles arrêtent juste de faire la partie ingrate." },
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
          <p className="ccm-header-child" style={eyebrowStyle}>Notre process</p>
          <h1 className="ccm-header-child" style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(32px, 4.5vw, 64px)", color: "#16113A", lineHeight: "108%", marginBottom: 20 }}>
            De l&apos;audit à l&apos;automatisation<br />en 4 étapes
          </h1>
          <p className="ccm-header-child" style={{ ...bodyStyle, maxWidth: 520, margin: "0 auto" }}>
            Un process clair, sans jargon technique. Vous savez à chaque moment où on en est.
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
              <h2 style={h2Style}>Vous ne changez pas d&apos;outils.<br />On s&apos;adapte aux vôtres.</h2>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 16.5, fontStyle: "italic", color: "#16113A", lineHeight: "165%", marginBottom: 20 }}>
                La plupart des projets d&apos;automatisation échouent pour une raison bête : on demande à l&apos;entreprise de tout migrer. Nous, on fait l&apos;inverse.
              </p>
              <p style={{ ...bodyStyle, marginBottom: 14 }}>
                Vos outils fonctionnent. Vos équipes les connaissent. Votre historique est dedans. Il n&apos;y a aucune raison de tout jeter - et c&apos;est même la meilleure façon de faire capoter un projet.
              </p>
              <p style={{ ...bodyStyle, marginBottom: 0 }}>
                <strong style={{ color: "#16113A" }}>On garde tout, et on connecte.</strong> Vos systèmes viennent se brancher sur ce que vous utilisez déjà, en arrière-plan. Personne ne change ses habitudes.
              </p>
            </div>

            {/* Le socle */}
            <div className="ccm-reveal" style={{ marginTop: 56 }}>
              <h3 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 700, fontSize: "clamp(21px, 2.4vw, 28px)", color: "#16113A", marginBottom: 16 }}>
                Le socle : une seule source de vérité
              </h3>
              <p style={{ ...bodyStyle, marginBottom: 14 }}>
                Le problème n&apos;est pas vos outils. C&apos;est qu&apos;ils ne se parlent pas. Un client dans Gmail, son devis dans un Excel, sa facture dans le logiciel de compta, ses échanges dans WhatsApp - et personne n&apos;a la vue complète.
              </p>
              <p style={{ ...bodyStyle, marginBottom: 20 }}>
                On choisit avec vous <strong style={{ color: "#16113A" }}>un socle central</strong> - souvent <strong style={{ color: "#16113A" }}>Notion</strong>, <strong style={{ color: "#16113A" }}>HubSpot</strong> ou <strong style={{ color: "#16113A" }}>Salesforce</strong> selon votre taille et votre budget - qui devient la mémoire de l&apos;entreprise. Tous vos outils y déversent leurs informations, et les systèmes IA travaillent à partir de là.
              </p>
              <div style={{ background: "#EDE8FC", borderLeft: "3px solid #6C3CE1", borderRadius: "0 12px 12px 0", padding: "16px 20px" }}>
                <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14.5, color: "#16113A", lineHeight: "165%", margin: 0 }}>
                  <strong>Concrètement :</strong> vous continuez à envoyer vos mails depuis Gmail et vos devis depuis votre logiciel habituel. Mais tout arrive au même endroit, à jour, sans que personne ne recopie quoi que ce soit.
                </p>
              </div>
            </div>

            {/* Quel socle pour qui */}
            <div className="ccm-reveal" style={{ marginTop: 56 }}>
              <h3 style={{ fontFamily: "var(--font-texgyre)", fontWeight: 700, fontSize: "clamp(21px, 2.4vw, 28px)", color: "#16113A", marginBottom: 24 }}>
                Quel socle pour qui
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
            <p style={{ ...eyebrowStyle, marginBottom: 8 }}>Ils sont déjà branchés</p>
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
            <h2 style={h2Style}>Plus de 100 outils déjà branchés.<br />Le vôtre est probablement dedans.</h2>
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
              C&apos;est probablement qu&apos;on ne l&apos;a pas encore écrit. On se branche sur tout outil disposant d&apos;une API - et pour les autres, il y a presque toujours une solution : export automatisé, connecteur sur mesure, ou passerelle intermédiaire.
            </p>
            <p style={{ ...bodyStyle, marginBottom: 20 }}>
              Le seul cas où on vous le dira franchement, c&apos;est quand un outil est réellement fermé. Et là, on vous le dit dès l&apos;audit - pas après signature.
            </p>
            <LiquidButton href="/contact" variant="secondary" style={{ fontSize: 14.5, padding: "13px 28px" }}>
              Dites-nous quels outils vous utilisez → réponse sous 24h
            </LiquidButton>
          </div>
        </section>

        {/* ═══ BLOC 5 - LA PROPRIÉTÉ ═══ */}
        <section id="propriete" style={{ scrollMarginTop: SCROLL_MARGIN, background: "#16113A" }}>
          <div style={{ maxWidth: 860, margin: "0 auto", padding: "clamp(60px, 8vw, 110px) clamp(16px, 5vw, 80px)" }}>
            <div className="ccm-reveal">
              <p style={eyebrowStyle}>La question que personne n&apos;ose poser</p>
              <h2 style={{ ...h2Style, color: "#FFFFFF" }}>À qui appartiennent les systèmes ?</h2>
              <p style={{ fontFamily: "var(--font-texgyre)", fontWeight: 800, fontSize: "clamp(22px, 2.6vw, 30px)", color: "#2ECC8A", marginBottom: 20 }}>
                À vous. Entièrement.
              </p>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 15.5, color: "rgba(255,255,255,0.72)", lineHeight: "170%", marginBottom: 36 }}>
                C&apos;est la peur légitime avec n&apos;importe quel prestataire : <em>« et si je pars, je perds tout ? »</em>. Alors autant y répondre tout de suite, avant que vous ayez à demander.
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
                Données hébergées en Europe · RGPD respecté · Aucun transfert hors UE
              </p>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14, color: "rgba(255,255,255,0.65)", lineHeight: "165%", margin: 0 }}>
                Vos données clients ne quittent pas le territoire européen. Sur demande, on vous fournit la liste précise des outils utilisés et leur localisation d&apos;hébergement.
              </p>
            </div>

            <p className="ccm-reveal" style={{ fontFamily: "var(--font-poppins)", fontSize: 15, fontStyle: "italic", color: "rgba(255,255,255,0.55)", marginTop: 32, marginBottom: 0, textAlign: "center" }}>
              On préfère que vous restiez parce que ça marche, pas parce que vous êtes coincé.
            </p>
          </div>
        </section>

        {/* ═══ BLOC 6 - LE PÉRIMÈTRE ═══ */}
        <section id="perimetre" style={{ scrollMarginTop: SCROLL_MARGIN, maxWidth: 860, margin: "0 auto", padding: "clamp(60px, 8vw, 110px) clamp(16px, 5vw, 80px)" }}>
          <div className="ccm-reveal">
            <p style={eyebrowStyle}>Soyons clairs</p>
            <h2 style={h2Style}>Ce qu&apos;on ne fait pas</h2>
            <p style={{ ...bodyStyle, marginBottom: 32 }}>
              La plupart des agences IA vous promettent tout. Nous, on préfère vous dire tout de suite où s&apos;arrête notre travail - ça vous évite de payer pour la mauvaise chose.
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
              Alors on fait quoi, exactement ?
            </h3>
            <p style={{ fontFamily: "var(--font-poppins)", fontSize: 16.5, fontWeight: 600, color: "#6C3CE1", marginBottom: 14 }}>
              Tout ce qui se passe une fois que le lead existe.
            </p>
            <p style={{ ...bodyStyle, marginBottom: 14 }}>
              Le trier, le qualifier en moins de 5 minutes, le relancer sans jamais l&apos;oublier, sortir le devis le jour même, le relancer jusqu&apos;à la signature, accueillir le nouveau client, répondre à ses questions, classer les documents et vous dire chaque lundi où en est votre activité.
            </p>
            <p style={{ ...bodyStyle, marginBottom: 20 }}>
              Autrement dit : on ne crée pas la demande, <strong style={{ color: "#16113A" }}>on fait en sorte que vous n&apos;en perdiez plus une seule</strong>. Aujourd&apos;hui, jusqu&apos;à 40 % des leads qui frappent à votre porte ne sont jamais traités correctement. C&apos;est là qu&apos;est l&apos;argent facile - pas dans un budget pub supplémentaire.
            </p>
            <div style={{ background: "#EDE8FC", borderLeft: "3px solid #6C3CE1", borderRadius: "0 12px 12px 0", padding: "16px 20px" }}>
              <p style={{ fontFamily: "var(--font-poppins)", fontSize: 14.5, color: "#16113A", lineHeight: "165%", margin: 0 }}>
                Si votre vrai problème, c&apos;est de ne pas avoir assez de leads, on vous le dira dès l&apos;audit et on vous orientera vers les bonnes personnes. On ne vous vendra pas un système qui ne réglera pas votre problème.
              </p>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
