"use client"
import { useState } from 'react'
import Image from 'next/image'
import { LiquidButton } from '@/components/ui/liquid-button'

const LOCK_AVATARS = [
  '/images/why-avatar-1.webp',
  '/images/why-avatar-2.webp',
  '/images/why-avatar-3.webp',
  '/images/why-avatar-4.webp',
  '/images/why-avatar-5.webp',
]

const sectorTags = ['BTP', 'Conseil', 'Retail', 'Santé', 'Formation', 'Immobilier', 'Communication', 'Artisan', 'Restauration', 'Transport', 'Juridique', 'Comptabilité', 'Marketing', 'Informatique', 'Architecture', 'Finance']

function SectorMarquee({ direction }: { direction: 'left' | 'right' }) {
  const tags = [...sectorTags, ...sectorTags]
  return (
    <div style={{ overflow: 'hidden', marginBottom: 8 }}>
      <div style={{
        display: 'flex', gap: 8, width: 'max-content',
        animation: `${direction === 'left' ? 'marqueeLeft' : 'marqueeRight'} 20s linear infinite`,
      }}>
        {tags.map((tag, i) => (
          <span key={i} style={{
            padding: '6px 14px', borderRadius: 9999,
            background: 'rgba(108,60,225,0.1)', color: '#6C3CE1',
            fontSize: 12, fontWeight: 500, fontFamily: 'var(--font-poppins)',
            whiteSpace: 'nowrap', flexShrink: 0,
          }}>{tag}</span>
        ))}
      </div>
    </div>
  )
}

const cards = [
  {
    id: 0,
    title: 'Gestion centralisée',
    body: 'Tes clients, tes devis, tes factures et ton suivi - tout au même endroit. Fini les tableurs et les fichiers éparpillés.',
    bg: '#EDE8FC',
    textColor: '#16113A',
  },
  {
    id: 1,
    title: 'Ton secteur, tes règles',
    body: 'Adapté à tous les corps de métier. Firmsup s\'intègre à ta façon de travailler.',
    bg: '#6C3CE1',
    textColor: '#ffffff',
  },
  {
    id: 2,
    title: 'Encaissement automatisé',
    body: 'Envoie tes factures, reçois des paiements en ligne et suis les encaissements en temps réel.',
    bg: '#2ECC8A',
    textColor: '#16113A',
  },
]

export default function FansSection() {
  const [active, setActive] = useState(2)
  const [unlocked, setUnlocked] = useState(false)

  return (
    <section style={{ background: '#F6F5FC', padding: '60px 24px 60px', overflow: 'hidden' }}>
      {/* Intro */}
      <div style={{ textAlign: 'center', marginBottom: 80 }}>
        <h2 style={{ fontFamily: 'var(--font-texgyre)', fontWeight: 800, fontSize: 'clamp(48px, 7vw, 96px)', color: '#16113A', lineHeight: '105%' }}>
          Conçu pour<br />te faire gagner du temps
        </h2>
        <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 16, color: '#6B6B8A', maxWidth: 560, margin: '20px auto 0', lineHeight: '160%' }}>
          Firmsup te donne le contrôle. Gère tes clients, explore tes métriques, automatise ta facturation - et concentre-toi sur ce qui compte vraiment.
        </p>
      </div>

      {/* Cards row */}
      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', alignItems: 'stretch', maxWidth: 1200, margin: '0 auto', flexWrap: 'wrap' }}>
        {cards.map((card) => (
          <div
            key={card.id}
            onClick={() => setActive(card.id)}
            style={{
              background: card.bg,
              borderRadius: 24, padding: 32,
              width: active === card.id ? 440 : 200,
              minHeight: 480,
              transition: 'all 0.4s ease',
              cursor: 'pointer',
              flexShrink: 0,
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-texgyre)', fontWeight: 700, fontSize: 26, color: card.textColor, lineHeight: '120%', marginBottom: 12 }}>
              {card.title}
            </h3>
            {active === card.id && (
              <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: card.textColor === '#fff' ? 'rgba(255,255,255,0.8)' : 'rgba(22,17,58,0.65)', lineHeight: '160%', marginBottom: 20 }}>
                {card.body}
              </p>
            )}

            {/* Card 1: feature list */}
            {active === card.id && card.id === 0 && (
              <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {['CRM & contacts', 'Devis en 1 clic', 'Suivi paiements', 'Tableau de bord'].map((f) => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ width: 22, height: 22, borderRadius: '50%', background: '#6C3CE1', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="white"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>
                    </span>
                    <span style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: '#16113A', fontWeight: 500 }}>{f}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Card 2: sector marquees */}
            {active === card.id && card.id === 1 && (
              <div style={{ marginTop: 20 }}>
                <SectorMarquee direction="left" />
                <SectorMarquee direction="right" />
              </div>
            )}

            {/* Card 3: interactive unlock visual */}
            {active === card.id && card.id === 2 && (
              <div style={{ position: 'relative', height: 280, marginTop: 16 }}>
                <button
                  onClick={(e) => { e.stopPropagation(); setUnlocked(u => !u) }}
                  className={unlocked ? '' : 'unlock-pulse'}
                  style={{
                    position: 'absolute', top: '50%', left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 90, height: 90, borderRadius: '50%',
                    background: 'rgba(22,17,58,0.6)',
                    border: `2px solid ${unlocked ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.2)'}`,
                    display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
                    cursor: 'pointer', padding: 0,
                    transition: 'all 0.4s ease',
                    boxShadow: unlocked ? '0 0 28px rgba(255,255,255,0.25)' : 'none',
                    zIndex: 2,
                  }}
                >
                  <svg width="54" height="54" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)"><path d="M12 2a5 5 0 1 1 0 10A5 5 0 0 1 12 2zm0 12c5.33 0 8 2.67 8 4v2H4v-2c0-1.33 2.67-4 8-4z"/></svg>
                </button>

                {[
                  { top: 0, left: '50%', transform: 'translateX(-50%)' },
                  { top: '22%', right: 4 },
                  { bottom: '6%', right: '16%' },
                  { bottom: 0, left: '26%' },
                  { top: '22%', left: 4 },
                ].map((pos, i) => (
                  <div key={i} style={{ position: 'absolute', ...pos, width: 56, height: 56 }}>
                    <div style={{
                      width: 56, height: 56, borderRadius: '50%', overflow: 'hidden',
                      border: `2.5px solid ${unlocked ? 'rgba(46,204,138,0.8)' : 'rgba(255,255,255,0.25)'}`,
                      position: 'relative',
                      filter: unlocked ? 'none' : 'grayscale(100%) brightness(0.55)',
                      transform: unlocked ? 'scale(1.1)' : 'scale(1)',
                      transition: `filter 0.45s ease ${i * 70}ms, transform 0.45s ease ${i * 70}ms, border-color 0.45s ease ${i * 70}ms`,
                    }}>
                      <Image src={LOCK_AVATARS[i] ?? LOCK_AVATARS[0]!} alt="" fill style={{ objectFit: 'cover' }} sizes="56px" />
                    </div>
                    <div style={{
                      position: 'absolute', bottom: -3, right: -3,
                      width: 22, height: 22, borderRadius: '50%', background: '#fff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      opacity: unlocked ? 0 : 1,
                      transform: unlocked ? 'scale(0) rotate(180deg)' : 'scale(1) rotate(0deg)',
                      transition: `opacity 0.25s ease ${i * 60}ms, transform 0.3s ease ${i * 60}ms`,
                    }}>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="#333"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>
                    </div>
                    <div style={{
                      position: 'absolute', bottom: -3, right: -3,
                      width: 22, height: 22, borderRadius: '50%', background: '#2ECC8A',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      opacity: unlocked ? 1 : 0,
                      transform: unlocked ? 'scale(1) rotate(0deg)' : 'scale(0) rotate(-180deg)',
                      transition: `opacity 0.3s ease ${i * 70 + 120}ms, transform 0.35s ease ${i * 70 + 120}ms`,
                    }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="white"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>
                    </div>
                  </div>
                ))}

                <p style={{ position: 'absolute', bottom: -28, left: 0, right: 0, textAlign: 'center', fontFamily: 'var(--font-poppins)', fontSize: 11, color: 'rgba(22,17,58,0.55)', transition: 'opacity 0.3s' }}>
                  {unlocked ? 'paiements déverrouillés ✓' : 'appuie pour activer'}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Value image cards */}
      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', maxWidth: 1200, margin: '60px auto 0', flexWrap: 'wrap' }}>
        {[
          { label: 'Pour les\nPME & TPE', img: '/images/why-slide-2.webp', tint: 'rgba(108,60,225,0.35)' },
          { label: 'Gratuit\n14 jours',  img: '/images/why-slide-6.webp', tint: 'rgba(46,204,138,0.3)' },
        ].map(({ label, img, tint }) => (
          <div key={label} style={{ flex: '1 1 440px', maxWidth: 560, borderRadius: 24, overflow: 'hidden', position: 'relative', height: 460, cursor: 'pointer' }}>
            <Image src={img} alt="" fill style={{ objectFit: 'cover' }} sizes="560px" />
            <div style={{ position: 'absolute', inset: 0, background: tint }} />
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
            <div style={{ position: 'absolute', top: 20, left: '50%', transform: 'translateX(-50%)', width: 40, height: 40, borderRadius: '50%', border: '1.5px solid rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 22, fontWeight: 300 }}>+</div>
            <div style={{ position: 'absolute', bottom: 24, left: 28, fontFamily: 'var(--font-texgyre)', fontWeight: 700, fontSize: 'clamp(28px, 3vw, 40px)', color: '#fff', lineHeight: '115%', whiteSpace: 'pre-line' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* CTA buttons */}
      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 48 }}>
        <LiquidButton href="#" variant="primary" style={{ fontSize: 15, padding: '14px 28px' }}>
          Commencer maintenant
        </LiquidButton>
        <LiquidButton href="/demo" variant="secondary" style={{ fontSize: 15, padding: '14px 28px' }}>
          Voir la démo →
        </LiquidButton>
      </div>
    </section>
  )
}
