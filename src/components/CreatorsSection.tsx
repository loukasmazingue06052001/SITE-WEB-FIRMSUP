"use client"

import { useState, useEffect, useRef } from 'react'
import { LiquidButton } from '@/components/ui/liquid-button'

interface FeatureCard {
  title: string
  subtitle: string
  content: React.ReactNode
  bg: string
}

const cards: FeatureCard[] = [
  {
    title: 'CRM intégré',
    subtitle: 'Centralisez tous tes clients, prospects et historiques en un seul endroit.',
    bg: '#1c1750',
    content: (
      <div style={{ background: '#EDE8FC', borderRadius: 20, padding: 20, margin: '20px 0' }}>
        <div style={{ background: '#F6F5FC', borderRadius: 16, padding: 16 }}>
          <p style={{ color: '#16113A', fontFamily: 'var(--font-poppins)', fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Clients actifs</p>
          {[
            { name: 'Acme Corp', amount: '1 250 €', tag: 'Payé' },
            { name: 'Studio Bleu', amount: '3 800 €', tag: 'En cours' },
            { name: 'Freelance Dev', amount: '600 €', tag: 'Brouillon' },
          ].map(({ name, amount, tag }, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: i < 2 ? '1px solid rgba(22,17,58,0.06)' : 'none' }}>
              <div>
                <p style={{ color: '#16113A', fontSize: 13, fontFamily: 'var(--font-poppins)', fontWeight: 500 }}>{name}</p>
                <p style={{ color: 'rgba(22,17,58,0.5)', fontSize: 11, fontFamily: 'var(--font-poppins)' }}>{amount}</p>
              </div>
              <span style={{
                padding: '3px 10px', borderRadius: 9999, fontSize: 11, fontFamily: 'var(--font-poppins)', fontWeight: 600,
                background: tag === 'Payé' ? 'rgba(46,204,138,0.15)' : tag === 'En cours' ? 'rgba(108,60,225,0.2)' : 'rgba(255,255,255,0.08)',
                color: tag === 'Payé' ? '#2ECC8A' : tag === 'En cours' ? '#a78bfa' : 'rgba(255,255,255,0.5)',
              }}>{tag}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: 'Facturation express',
    subtitle: 'Crée et envoie une facture professionnelle en moins de 30 secondes.',
    bg: '#6C3CE1',
    content: (
      <div style={{ height: 180, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
        <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 14, padding: '14px 28px', textAlign: 'center' }}>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 11, fontFamily: 'var(--font-poppins)', marginBottom: 4 }}>Facture #2024-089</p>
          <p style={{ color: '#fff', fontSize: 28, fontFamily: 'var(--font-texgyre)', fontWeight: 700 }}>1 250 €</p>
          <p style={{ color: '#2ECC8A', fontSize: 12, fontFamily: 'var(--font-poppins)', marginTop: 4 }}>✓ Envoyée · Payée</p>
        </div>
      </div>
    ),
  },
  {
    title: 'Dashboard unifié',
    subtitle: 'Toutes tes métriques clés en temps réel. Pilote ton activité d\'un coup d\'œil.',
    bg: '#2ECC8A',
    content: (
      <div style={{ height: 180, display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'center' }}>
        {[
          { label: 'Factures', value: '24' },
          { label: 'Encaissé', value: '18k€' },
          { label: 'Clients', value: '12' },
        ].map(({ label, value }) => (
          <div key={label} style={{ background: 'rgba(22,17,58,0.25)', borderRadius: 12, padding: '14px 16px', textAlign: 'center', flex: 1 }}>
            <p style={{ color: '#16113A', fontSize: 22, fontFamily: 'var(--font-texgyre)', fontWeight: 800 }}>{value}</p>
            <p style={{ color: 'rgba(22,17,58,0.7)', fontSize: 11, fontFamily: 'var(--font-poppins)', marginTop: 4 }}>{label}</p>
          </div>
        ))}
      </div>
    ),
  },
]

export default function CreatorsSection() {
  const [activeCard, setActiveCard] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const progress = (-rect.top) / (rect.height - window.innerHeight)
      if (progress > 0.33 && progress <= 0.66) setActiveCard(1)
      else if (progress > 0.66) setActiveCard(2)
      else if (progress <= 0.33) setActiveCard(0)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div ref={sectionRef} style={{ background: '#F6F5FC', position: 'relative' }}>
      {/* Hero banner */}
      <div style={{
        position: 'relative', height: '80vh', overflow: 'hidden',
        background: 'linear-gradient(180deg, #F6F5FC 0%, #9B6EF5 25%, #6C3CE1 55%, #2ECC8A 100%)',
        display: 'flex', alignItems: 'flex-end',
      }}>
        {/* Decorative grid */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
        {/* Glow */}
        <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '60%', height: '40%', background: 'radial-gradient(ellipse, rgba(46,204,138,0.15) 0%, transparent 70%)' }} />
        {/* Gradient to bg */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 50%, #F6F5FC 100%)' }} />

        <div style={{ position: 'relative', zIndex: 1, padding: '0 80px 60px', maxWidth: 1200, margin: '0 auto', left: 0, right: 0, width: '100%' }}>
          <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 13, fontWeight: 600, letterSpacing: '0.18em', color: '#2ECC8A', textTransform: 'uppercase', marginBottom: 16 }}>
            Plateforme tout-en-un
          </p>
          <h2 style={{ fontFamily: 'var(--font-texgyre)', fontWeight: 800, fontSize: 'clamp(40px, 5vw, 72px)', color: '#ffffff', lineHeight: '110%', maxWidth: 600 }}>
            Centralise ton activité.<br />Accélère ta croissance.
          </h2>
        </div>
      </div>

      {/* Two-column content */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 80px', display: 'flex', gap: 80, alignItems: 'flex-start', minHeight: 'auto' }}>
        {/* Left: sticky text */}
        <div style={{ flex: 1, position: 'sticky', top: 100 }}>
          <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 17, color: '#6B6B8A', lineHeight: '160%', maxWidth: 440 }}>
            Que tu sois freelance, dirigeant de TPE ou de PME, Firmsup t&apos;offre les outils pour gérer tes clients, créer tes devis et encaisser tes factures sans prise de tête.
          </p>
          <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 15, color: 'rgba(107,107,138,0.65)', lineHeight: '160%', maxWidth: 440, marginTop: 16 }}>
            Tout est là, rien à installer. Concentre-toi sur ton métier.
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 40, flexWrap: 'wrap' }}>
            <LiquidButton href="#" variant="primary" style={{ fontSize: 15, padding: '14px 28px' }}>
              Essai gratuit
            </LiquidButton>
            <LiquidButton href="/demo" variant="secondary" style={{ fontSize: 15, padding: '14px 28px' }}>
              Voir la démo →
            </LiquidButton>
          </div>
        </div>

        {/* Right: stacked feature cards */}
        <div style={{ width: 420, position: 'relative', height: 520 }}>
          {cards.map((card, i) => {
            const offset = i - activeCard
            const isActive = i === activeCard
            const isBehind = i < activeCard
            return (
              <div
                key={i}
                onClick={() => setActiveCard(i)}
                style={{
                  position: 'absolute', inset: 0,
                  background: isActive ? card.bg : i === 1 ? '#E2DFF5' : '#FFFFFF',
                  borderRadius: 24, padding: 28,
                  transform: isActive ? 'scale(1) translateY(0)' : offset === 1 ? 'scale(0.95) translateY(16px)' : 'scale(0.90) translateY(32px)',
                  opacity: isBehind ? 0 : isActive ? 1 : offset === 1 ? 0.8 : 0.5,
                  zIndex: cards.length - Math.abs(offset),
                  transition: 'all 0.5s ease',
                  cursor: 'pointer',
                  border: isActive ? '1px solid rgba(255,255,255,0.1)' : 'none',
                  overflow: 'hidden',
                }}
              >
                <h3 style={{ fontFamily: 'var(--font-texgyre)', fontWeight: 700, fontSize: 24, color: card.bg === '#2ECC8A' ? '#16113A' : '#fff', marginBottom: 8 }}>
                  {card.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: card.bg === '#2ECC8A' ? 'rgba(22,17,58,0.7)' : 'rgba(255,255,255,0.7)', lineHeight: '150%' }}>
                  {card.subtitle}
                </p>
                {isActive && card.content}
              </div>
            )
          })}

          {/* Navigation dots */}
          <div style={{ position: 'absolute', bottom: -40, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8 }}>
            {cards.map((_, i) => (
              <div key={i} onClick={() => setActiveCard(i)} style={{ width: i === activeCard ? 24 : 8, height: 8, borderRadius: 4, background: i === activeCard ? '#6C3CE1' : 'rgba(22,17,58,0.2)', transition: 'all 0.3s ease', cursor: 'pointer' }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
