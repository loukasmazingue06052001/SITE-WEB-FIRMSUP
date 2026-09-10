"use client"
import { useEffect, useRef, useState } from 'react'
import { LiquidButton } from '@/components/ui/liquid-button'

interface BetaModalProps {
  isOpen: boolean
  onClose: () => void
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function BetaModal({ isOpen, onClose }: BetaModalProps) {
  const [step, setStep] = useState<'select' | 'form' | 'success'>('select')
  const [role, setRole] = useState<'Moins de 20 salariés' | '20 salariés et plus' | null>(null)
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const dialogRef = useRef<HTMLDivElement>(null)

  // Escape pour fermer + scroll-lock + focus initial
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  // Réinitialise le parcours à chaque ouverture (pattern "adjust state during render")
  const [prevOpen, setPrevOpen] = useState(isOpen)
  if (isOpen !== prevOpen) {
    setPrevOpen(isOpen)
    if (isOpen) { setStep('select'); setRole(null); setEmail(''); setError('') }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const cleaned = email.trim().toLowerCase()
    if (!EMAIL_RE.test(cleaned)) {
      setError('Merci de saisir une adresse email valide.')
      return
    }
    setError('')
    setStep('success')
  }

  if (!isOpen) return null

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <style>{`
        @keyframes modalBackdropIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes modalPanelIn {
          from { opacity: 0; transform: translateY(16px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .beta-backdrop { animation: modalBackdropIn 0.25s ease both; }
        .beta-panel    { animation: modalPanelIn 0.3s cubic-bezier(0.23,1,0.32,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .beta-backdrop, .beta-panel { animation: none; }
        }
      `}</style>

      {/* Backdrop */}
      <div className="beta-backdrop" onClick={onClose} aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(22,17,58,0.72)', backdropFilter: 'blur(4px)' }} />

      {/* Modal */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="beta-modal-title"
        tabIndex={-1}
        className="beta-panel"
        style={{ position: 'relative', background: '#FFFFFF', borderRadius: 24, padding: 'clamp(24px, 5vw, 40px)', width: '100%', maxWidth: 480, maxHeight: 'calc(100dvh - 32px)', overflowY: 'auto', border: '1px solid #E2DFF5', zIndex: 1, boxShadow: '0 20px 60px rgba(22,17,58,0.15)', outline: 'none' }}
      >
        <button onClick={onClose} aria-label="Fermer" style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', color: '#16113A', cursor: 'pointer', fontSize: 24, lineHeight: 1, padding: 8 }}>×</button>

        {step === 'select' && (
          <>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: '#6C3CE1', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
              <svg width="20" height="20" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <rect x="0" y="0" width="11" height="11" rx="3" fill="white" />
                <rect x="17" y="0" width="11" height="11" rx="3" fill="white" />
                <rect x="0" y="17" width="11" height="11" rx="3" fill="white" />
                <rect x="17" y="17" width="11" height="11" rx="3" fill="#2ECC8A" />
              </svg>
            </div>
            <h2 id="beta-modal-title" style={{ fontFamily: 'var(--font-texgyre)', fontWeight: 800, fontSize: 'clamp(24px, 5vw, 28px)', color: '#16113A', marginBottom: 8, lineHeight: '115%' }}>
              Réservez votre<br />audit.
            </h2>
            <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: '#6B6B8A', marginBottom: 32, lineHeight: '160%' }}>
              Rejoignez des centaines d&apos;entreprises qui pilotent leur activité avec Firmsup. Votre entreprise, c&apos;est…
            </p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {(['Moins de 20 salariés', '20 salariés et plus'] as const).map((r) => (
                <LiquidButton
                  key={r}
                  onClick={() => { setRole(r); setStep('form') }}
                  variant="white"
                  style={{ flex: '1 1 140px', padding: '20px 16px', fontSize: 15, borderRadius: 16 }}
                >
                  {r}
                </LiquidButton>
              ))}
            </div>
          </>
        )}

        {step === 'form' && (
          <>
            {role && (
              <span style={{ display: 'inline-block', background: '#EDE8FC', color: '#6C3CE1', fontFamily: 'var(--font-poppins)', fontSize: 12, fontWeight: 600, padding: '4px 12px', borderRadius: 99, marginBottom: 12 }}>
                {role}
              </span>
            )}
            <h2 id="beta-modal-title" style={{ fontFamily: 'var(--font-texgyre)', fontWeight: 700, fontSize: 'clamp(22px, 5vw, 26px)', color: '#16113A', marginBottom: 8 }}>
              Bienvenue 👋
            </h2>
            <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: '#6B6B8A', marginBottom: 24 }}>
              Renseignez votre email - on vous recontacte sous 24h pour planifier votre audit. 30 minutes, sans engagement.
            </p>
            <form onSubmit={handleSubmit} noValidate>
              <input
                type="email"
                required
                autoFocus
                autoComplete="email"
                maxLength={254}
                value={email}
                onChange={e => { setEmail(e.target.value); if (error) setError('') }}
                placeholder="votre@email.com"
                aria-invalid={!!error}
                aria-describedby={error ? 'beta-email-error' : undefined}
                style={{ width: '100%', padding: '14px 16px', borderRadius: 12, background: '#F6F5FC', border: error ? '1px solid #E5484D' : '1px solid #E2DFF5', color: '#16113A', fontSize: 15, fontFamily: 'var(--font-poppins)', marginBottom: error ? 8 : 16, boxSizing: 'border-box', outline: 'none', transition: 'border-color 0.2s ease' }} />
              {error && (
                <p id="beta-email-error" role="alert" style={{ fontFamily: 'var(--font-poppins)', fontSize: 13, color: '#E5484D', marginBottom: 12 }}>{error}</p>
              )}
              <LiquidButton type="submit" variant="primary" style={{ width: '100%', fontSize: 15, padding: '14px 20px' }}>
                Réserver mon audit
              </LiquidButton>
            </form>
            <button onClick={() => setStep('select')} style={{ marginTop: 12, background: 'none', border: 'none', color: 'rgba(22,17,58,0.4)', cursor: 'pointer', fontFamily: 'var(--font-poppins)', fontSize: 13, padding: 4 }}>← Retour</button>
          </>
        )}

        {step === 'success' && (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }} aria-hidden="true">🚀</div>
            <h2 id="beta-modal-title" style={{ fontFamily: 'var(--font-texgyre)', fontWeight: 700, fontSize: 26, color: '#16113A', marginBottom: 12 }}>C&apos;est parti !</h2>
            <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 15, color: '#6B6B8A', lineHeight: '160%' }}>
              Votre demande d&apos;audit est bien enregistrée. On vous recontacte sous 24h pour fixer le créneau - 30 minutes, sans engagement.
            </p>
            <LiquidButton onClick={onClose} variant="primary" style={{ marginTop: 24, fontSize: 15, padding: '14px 32px' }}>
              Fermer
            </LiquidButton>
          </div>
        )}
      </div>
    </div>
  )
}
