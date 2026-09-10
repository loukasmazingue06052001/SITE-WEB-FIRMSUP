"use client"
import Image from 'next/image'
import dynamic from 'next/dynamic'
import { useSyncExternalStore } from 'react'

const GridPixelateWipePlayer = dynamic(() => import('./GridPixelateWipePlayer'), { ssr: false })

const GRID_PHOTOS = [
  '/images/why-slide-1.webp',
  '/images/why-slide-2.webp',
  '/images/why-slide-3.webp',
  '/images/why-slide-4.webp',
  '/images/why-slide-5.webp',
  '/images/why-slide-6.webp',
]

const RING1 = [
  { src: '/images/why-avatar-1.webp',  angleDeg:   0, r: 130 },
  { src: '/images/why-avatar-2.webp',  angleDeg:  60, r: 130 },
  { src: '/images/why-avatar-3.webp',  angleDeg: 120, r: 130 },
  { src: '/images/why-avatar-4.webp',  angleDeg: 180, r: 130 },
  { src: '/images/why-avatar-5.webp',  angleDeg: 240, r: 130 },
  { src: '/images/why-avatar-6.webp',  angleDeg: 300, r: 130 },
]
const RING2 = [
  { src: '/images/why-avatar-7.webp',  angleDeg:  20, r: 210 },
  { src: '/images/why-avatar-8.webp',  angleDeg:  75, r: 210 },
  { src: '/images/why-avatar-9.webp',  angleDeg: 130, r: 210 },
  { src: '/images/why-avatar-10.webp', angleDeg: 185, r: 210 },
  { src: '/images/why-avatar-11.webp', angleDeg: 240, r: 210 },
  { src: '/images/why-avatar-12.webp', angleDeg: 295, r: 210 },
  { src: '/images/why-avatar-13.webp', angleDeg: 350, r: 210 },
]

// Pre-compute positions as plain numbers so serialisation is identical on
// server and client (floating-point values are deterministic but React will
// warn when the string template is constructed twice with slight representation
// differences; keeping them outside JSX avoids that entirely).
function buildAvatarPositions(ring: typeof RING1) {
  return ring.map(({ src, angleDeg, r }) => {
    const rad = (angleDeg * Math.PI) / 180
    return {
      src,
      x: Math.round(Math.cos(rad) * r * 1000) / 1000,
      y: Math.round(Math.sin(rad) * r * 1000) / 1000,
    }
  })
}

const RING1_POS = buildAvatarPositions(RING1)
const RING2_POS = buildAvatarPositions(RING2)

// Helpers stables pour useSyncExternalStore (détection d'hydratation)
const subscribeNoop = () => () => {}
const getTrue = () => true
const getFalse = () => false

export default function WhyUsSection() {
  // Defer client-only rendering of the orbit avatars to avoid hydration mismatch.
  // Math.cos / Math.sin produce inline `transform` strings - identical in value
  // between SSR and browser, but React's diffing can still flag them when the
  // element tree differs at that subtree level (e.g. dynamic import resolving).
  // useSyncExternalStore : `false` côté serveur, `true` dès l'hydratation -
  // sans setState dans un effet (pas de re-render en cascade).
  const mounted = useSyncExternalStore(subscribeNoop, getTrue, getFalse)

  return (
    <section style={{
      background: '#F6F5FC',
      padding: 'clamp(40px, 6vw, 80px) clamp(16px, 5vw, 80px) clamp(40px, 6vw, 80px)',
    }}>
      {/* Grid Pixelate Wipe */}
      <div style={{
        position: 'relative', width: '100%',
        height: 'clamp(280px, 35vw, 480px)',
        borderRadius: 28, overflow: 'hidden', marginBottom: 64,
      }}>
        <GridPixelateWipePlayer />
      </div>

      {/* Heading */}
      <div style={{ textAlign: 'center', marginBottom: 72 }}>
        <h2 style={{
          fontFamily: 'var(--font-texgyre)', fontWeight: 700,
          fontSize: 'clamp(36px, 6vw, 88px)',
          color: '#16113A', lineHeight: '106%', marginBottom: 20,
        }}>
          Pourquoi choisir<br />Firmsup ?
        </h2>
        <p style={{
          fontFamily: 'var(--font-poppins)', fontSize: 'clamp(14px, 1.5vw, 17px)',
          color: '#6B6B8A',
          maxWidth: 560, margin: '0 auto', lineHeight: '160%',
        }}>
          Les autres outils sont trop complexes, trop chers ou faits pour les grandes entreprises.
          Firmsup, c&apos;est conçu pour toi.
        </p>
      </div>

      {/* Two columns - stack on mobile */}
      <div style={{
        display: 'flex', gap: 24, flexWrap: 'wrap',
        maxWidth: 1200, margin: '0 auto',
        alignItems: 'stretch',
      }}>

        {/* Left - photo grid */}
        <div style={{
          flex: '1 1 320px', borderRadius: 28,
          overflow: 'hidden', background: '#FFFFFF',
          padding: 16, minHeight: 400,
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridTemplateRows: 'repeat(2, 1fr)',
            gap: 8, height: '100%',
          }}>
            {GRID_PHOTOS.map((src, i) => (
              <div key={i} style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', minHeight: 160 }}>
                <Image src={src} alt="" fill style={{ objectFit: 'cover' }} sizes="200px" />
              </div>
            ))}
          </div>
        </div>

        {/* Right - orbit diagram */}
        <div style={{
          flex: '1 1 320px', borderRadius: 28,
          background: '#FFFFFF',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          minHeight: 480, position: 'relative', overflow: 'hidden',
        }}>
          {/* Concentric ring decorations */}
          {[420, 280].map((diameter, i) => (
            <div key={i} style={{
              position: 'absolute',
              width: diameter, height: diameter,
              borderRadius: '50%',
              border: '1px solid rgba(22,17,58,0.1)',
              top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              pointerEvents: 'none',
            }} />
          ))}

          {/* Center icon */}
          <div style={{
            position: 'relative', zIndex: 2,
            width: 96, height: 96, borderRadius: 22,
            background: '#F6F5FC',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 32px rgba(22,17,58,0.1)',
          }}>
            {/* Firmsup 4-block icon */}
            <svg width="44" height="44" viewBox="0 0 28 28" fill="none">
              <rect x="0" y="0" width="12" height="12" rx="3" fill="#16113A" />
              <rect x="16" y="0" width="12" height="12" rx="3" fill="#16113A" />
              <rect x="0" y="16" width="12" height="12" rx="3" fill="#16113A" />
              <rect x="16" y="16" width="12" height="12" rx="3" fill="#2ECC8A" />
            </svg>
          </div>

          {/* Ring avatars - client-only to prevent hydration mismatch */}
          {mounted && (
            <>
              {RING1_POS.map(({ src, x, y }, i) => (
                <div key={`r1-${i}`} style={{
                  position: 'absolute',
                  top: '50%', left: '50%',
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  width: 48, height: 48,
                  borderRadius: '50%', overflow: 'hidden',
                  border: '2px solid rgba(22,17,58,0.15)',
                  flexShrink: 0,
                }}>
                  <Image src={src} alt="" fill style={{ objectFit: 'cover' }} sizes="48px" />
                </div>
              ))}

              {RING2_POS.map(({ src, x, y }, i) => (
                <div key={`r2-${i}`} style={{
                  position: 'absolute',
                  top: '50%', left: '50%',
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  width: 44, height: 44,
                  borderRadius: '50%', overflow: 'hidden',
                  border: '2px solid rgba(22,17,58,0.1)',
                  flexShrink: 0,
                }}>
                  <Image src={src} alt="" fill style={{ objectFit: 'cover' }} sizes="44px" />
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
