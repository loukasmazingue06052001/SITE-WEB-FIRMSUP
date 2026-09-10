"use client"

const navCols = [
  { heading: 'Produit',     links: [{ label: 'Solution', href: '/produits' }, { label: 'Comment ça marche', href: '/comment-ca-marche' }, { label: 'Ce que ça vous rapporte', href: '/ce-que-ca-vous-rapporte' }, { label: 'Tarifs', href: '/tarifs' }] },
  { heading: 'Coordonnées', links: [{ label: 'À propos', href: '/about' }, { label: 'Contact', href: '/contact' }, { label: 'firmsupfrance@gmail.com', href: 'mailto:firmsupfrance@gmail.com' }] },
  { heading: 'Ressources',  links: [{ label: 'FAQ', href: '/faq' }, { label: 'Démo', href: '/demo' }, { label: 'Support', href: '/contact' }] },
  { heading: 'Légal',       links: [{ label: 'Politique de confidentialité', href: '/politique-de-confidentialite' }, { label: 'CGU', href: '/cgu' }, { label: 'Mentions légales', href: '/mentions-legales' }] },
]

function InstagramIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
}
function LinkedInIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
}
function XIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
}

export default function Footer() {
  return (
    <footer style={{
      background: '#1E1A4A',
      backgroundImage: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(108,60,225,0.30) 0%, transparent 65%)',
      padding: 'clamp(40px,6vw,60px) clamp(20px,6vw,80px) clamp(24px,4vw,40px)',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Dotted texture */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle, rgba(108,60,225,0.10) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }} />

      {/* Animated logo watermark */}
      <style>{`
        @keyframes footer-spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
      <div style={{ position: 'absolute', right: -30, top: '50%', transform: 'translateY(-50%)', opacity: 0.07, pointerEvents: 'none' }}>
        <svg width="280" height="280" viewBox="0 0 28 28" fill="none"
          style={{ animation: 'footer-spin 22s linear infinite' }}>
          <rect x="0"  y="0"  width="12" height="12" rx="3" fill="#ffffff" />
          <rect x="16" y="0"  width="12" height="12" rx="3" fill="#6C3CE1" />
          <rect x="0"  y="16" width="12" height="12" rx="3" fill="#6C3CE1" />
          <rect x="16" y="16" width="12" height="12" rx="3" fill="#2ECC8A" />
        </svg>
      </div>

      <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', gap: 'clamp(32px,6vw,80px)', maxWidth: 1200, margin: '0 auto', flexWrap: 'wrap' }}>

        {/* Brand */}
        <div style={{ flexShrink: 0, minWidth: 180, maxWidth: 220 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <svg width="30" height="30" viewBox="0 0 28 28" fill="none">
              <rect x="0"  y="0"  width="12" height="12" rx="3" fill="white" />
              <rect x="16" y="0"  width="12" height="12" rx="3" fill="white" />
              <rect x="0"  y="16" width="12" height="12" rx="3" fill="white" />
              <rect x="16" y="16" width="12" height="12" rx="3" fill="#2ECC8A" />
            </svg>
            <span style={{ fontFamily: 'var(--font-texgyre)', fontWeight: 700, fontSize: 21, color: '#fff', letterSpacing: '-0.02em' }}>
              firmsup
            </span>
          </div>
          <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 13, color: 'rgba(255,255,255,0.42)', lineHeight: '160%', marginBottom: 24 }}>
            Gérez, facturez, grandissez. La plateforme tout-en-un pour les entrepreneurs.
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            {[
              { Icon: InstagramIcon, label: 'Instagram', href: 'https://www.instagram.com/firmsup_france/' },
              { Icon: XIcon, label: 'X (Twitter)', href: 'https://x.com/firmsup' },
              { Icon: LinkedInIcon, label: 'LinkedIn', href: 'https://linkedin.com/company/firmsup' },
            ].map(({ Icon, label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="jj-btn jj-btn-glow-white" style={{
                width: 38, height: 38, borderRadius: '50%',
                background: 'rgba(108,60,225,0.20)',
                border: '1px solid rgba(108,60,225,0.35)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Nav columns */}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 'clamp(20px,3vw,40px)' }}>
          {navCols.map((col) => (
            <div key={col.heading}>
              <p style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, fontSize: 13, color: '#6C3CE1', letterSpacing: '0.10em', textTransform: 'uppercase', marginBottom: 18 }}>
                {col.heading}
              </p>
              {col.links.map((link) => (
                <a
                  key={link.label} href={link.href}
                  style={{ display: 'block', fontFamily: 'var(--font-poppins)', fontSize: 14, color: 'rgba(255,255,255,0.50)', marginBottom: 12, textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => { (e.target as HTMLAnchorElement).style.color = '#6C3CE1' }}
                  onMouseLeave={e => { (e.target as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.50)' }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12,
        marginTop: 'clamp(32px,5vw,56px)', paddingTop: 24,
        borderTop: '1px solid rgba(108,60,225,0.18)',
        maxWidth: 1200, margin: 'clamp(32px,5vw,56px) auto 0',
      }}>
        <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 13, color: 'rgba(255,255,255,0.28)', margin: 0 }}>
          © 2025 Firmsup. Tous droits réservés.
        </p>
        <a href="/mentions-legales" style={{ fontFamily: 'var(--font-poppins)', fontSize: 13, color: 'rgba(255,255,255,0.28)', textDecoration: 'underline' }}>
          Mentions légales
        </a>
      </div>
    </footer>
  )
}
