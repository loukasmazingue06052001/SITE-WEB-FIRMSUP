export default function CTASection() {
  return (
    <section style={{ background: '#0c0c0c', padding: '80px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* Creators panel */}
        <div style={{ background: '#1d1d1d', borderRadius: 24, padding: 40, border: '1px solid #343434' }}>
          <h3 style={{ fontFamily: 'var(--font-texgyre)', fontWeight: 700, fontSize: 40, color: '#fff', marginBottom: 20, lineHeight: '110%' }}>Value for Creators</h3>
          <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 15, color: 'rgba(255,255,255,0.75)', lineHeight: '160%', marginBottom: 16 }}>
            JoyJam offers three powerful membership options for music creators. Start with the freemium plan to explore the platform and experience the value firsthand. When you&apos;re ready to level up, choose from two upgraded plans designed to help you grow, engage, and monetize.
          </p>
          <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: '160%' }}>
            Monetize through subscriptions, ticketed events, and pay-per-view content-keeping 100% of what you make on a platform designed exclusively for music.
          </p>
        </div>
        {/* Fans panel */}
        <div style={{ background: '#1d1d1d', borderRadius: 24, padding: 40, border: '1px solid #343434' }}>
          <h3 style={{ fontFamily: 'var(--font-texgyre)', fontWeight: 700, fontSize: 40, color: '#fff', marginBottom: 20, lineHeight: '110%' }}>Free for Fans</h3>
          <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 15, color: 'rgba(255,255,255,0.75)', lineHeight: '160%', marginBottom: 16 }}>
            For fans, JoyJam is 100% free, giving you unlimited access to discover new creators, connect with your favorites, and experience music in a whole new way.
          </p>
          <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: '160%' }}>
            Engage directly with creators through live streams, exclusive content, and interactive communities-creating real connections beyond just listening.
          </p>
        </div>
      </div>
    </section>
  )
}
