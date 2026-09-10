"use client"
import { useState } from 'react'
import { TestimonialCard } from './TestimonialCard'

const reviews = [
  { id: 1, name: 'Sophie M.',   text: "Firmsup a changé ma façon de travailler. J'envoie mes factures en 30 secondes et je suis mes paiements sans me prendre la tête. Indispensable pour mon activité.",       avatar: '/images/review-avatar-1.webp', verified: true,  hashtags: '#Freelance #Facturation',      stats: ['2.1k', '1.8k', '4.3k'], date: 'Avril 27' },
  { id: 2, name: 'Thomas B.',   text: "On a adopté Firmsup pour toute l'équipe. Le CRM est intuitif et la gestion des devis est vraiment rapide. On ne reviendrait pas en arrière.",                              avatar: '/images/review-avatar-2.webp', verified: true,  hashtags: '#PME #CRM #Productivité',      stats: ['890',  '740',  '2.1k'],  date: 'Avril 12' },
  { id: 3, name: 'Amira K.',    text: "Interface claire, prise en main immédiate. Pour une TPE comme la nôtre, c'est exactement ce dont on avait besoin - simple et puissant à la fois.",                        avatar: '/images/review-avatar-3.webp', verified: false, hashtags: '#TPE #SaaS',                   stats: ['312',  '267',  '891'],   date: 'Mars 18' },
  { id: 4, name: 'Lucas D.',    text: "Le dashboard temps réel m'a permis de voir d'un coup d'œil que j'avais 3 factures impayées depuis 60 jours. Firmsup m'a fait récupérer 4 500 €.",                       avatar: '/images/review-avatar-4.webp', verified: false, hashtags: '#Gestion #Encaissement',       stats: ['178',  '145',  '534'],   date: 'Mars 3' },
  { id: 5, name: 'Chloé R.',    text: "En tant que consultante indépendante, j'avais peur de l'administratif. Avec Firmsup, je passe 10x moins de temps sur la paperasse. Je recommande à tous les freelances.", avatar: '/images/review-avatar-5.webp', verified: true,  hashtags: '#Consultant #GainDeTemps',     stats: ['1.4k', '1.2k', '3.6k'], date: 'Fév. 28' },
  { id: 6, name: 'Karim T.',    text: "Le support est réactif et le produit évolue vite. On sent que l'équipe est à l'écoute. Firmsup, c'est un vrai partenaire de croissance.",                                 avatar: '/images/review-avatar-6.webp', verified: true,  hashtags: '#StartupFr #B2BSaaS',          stats: ['567',  '2.1k', '8.9k'], date: '' },
  { id: 7, name: 'Inès P.',     text: "J'utilisais 4 outils différents avant. Maintenant tout est dans Firmsup. C'est plus rapide, plus clair et ça me coûte moins cher. Aucune raison de ne pas essayer.",     avatar: '/images/review-avatar-7.webp', verified: false, hashtags: '#AllInOne #Firmsup',           stats: ['234',  '189',  '612'],   date: 'Janv. 15' },
]

const POSITIONS = ["front", "middle", "back"] as const

export default function ReviewsSection() {
  const [order, setOrder] = useState([0, 1, 2])

  function handleShuffle() {
    setOrder(prev => {
      const [front, ...rest] = prev
      return front === undefined ? prev : [...rest, front]
    })
  }

  return (
    <section style={{
      background: '#F6F5FC',
      backgroundImage: 'radial-gradient(circle at 50% 100%, rgba(108,60,225,0.1) 0%, transparent 55%)',
      padding: '60px 24px 60px',
    }}>
      <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 13, fontWeight: 600, letterSpacing: '0.18em', color: '#6C3CE1', textTransform: 'uppercase', textAlign: 'center', marginBottom: 16 }}>
        Témoignages
      </p>
      <h2 style={{ fontFamily: 'var(--font-texgyre)', fontWeight: 800, fontSize: 'clamp(40px,5vw,72px)', color: '#16113A', textAlign: 'center', marginBottom: 80 }}>
        Ils nous font confiance
      </h2>

      {/* Draggable testimonial card stack */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 80 }}>
        <div style={{ position: 'relative', height: 320, width: 340 }}>
          {POSITIONS.map((position, i) => {
            const review = reviews[(order[i] ?? 0) % reviews.length]
            if (!review) return null
            return (
              <TestimonialCard
                key={review.id}
                position={position}
                id={review.id}
                testimonial={review.text}
                author={review.name}
                avatar={review.avatar}
                verified={review.verified}
                hashtags={review.hashtags}
                stats={review.stats}
                date={review.date}
                handleShuffle={handleShuffle}
              />
            )
          })}
        </div>
      </div>

      <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 13, color: 'rgba(22,17,58,0.3)', textAlign: 'center', marginTop: -40, marginBottom: 80 }}>
        ← glisse pour changer
      </p>
    </section>
  )
}
