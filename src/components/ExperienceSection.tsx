"use client"

import { useEffect, useRef } from 'react'
import Image from 'next/image'

// Left card: Live Shows / Real Opportunities
// Right card: Direct Artist-Fan Connections

export default function ExperienceSection() {
  const outerRef     = useRef<HTMLDivElement>(null)
  const leftCardRef  = useRef<HTMLDivElement>(null)
  const rightCardRef = useRef<HTMLDivElement>(null)
  const headingRef   = useRef<HTMLDivElement>(null)
  const subtitleRef  = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    let mounted = true
    let ctx: { revert: () => void } | null = null

    Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (!mounted) return
      gsap.registerPlugin(ScrollTrigger)

      ctx = gsap.context(() => {
        // Initial states: cards off-screen left/right, subtitle invisible
        gsap.set(leftCardRef.current,  { x: '-110vw', opacity: 0 })
        gsap.set(rightCardRef.current, { x:  '110vw', opacity: 0 })
        gsap.set(subtitleRef.current,  { opacity: 0, y: 20 })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: outerRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.2,
          },
        })

        // Phase 1 - subtitle fades in
        tl.to(subtitleRef.current, { opacity: 1, y: 0, ease: 'none', duration: 1 }, 0.5)

        // Phase 2 - cards slide in from sides
        tl.to(leftCardRef.current,  { x: 0, opacity: 1, ease: 'power2.out', duration: 2.5 }, 1)
        tl.to(rightCardRef.current, { x: 0, opacity: 1, ease: 'power2.out', duration: 2.5 }, 1)

        // Hold
        tl.to({}, { duration: 1 }, 4)
      })
    })

    return () => {
      mounted = false
      ctx?.revert()
    }
  }, [])

  return (
    <div ref={outerRef} style={{ position: 'relative', height: 3600, background: '#ffffff' }}>
      <div style={{
        position: 'sticky', top: 0, height: '100vh',
        overflow: 'hidden', background: '#ffffff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* Giant background heading */}
        <div
          ref={headingRef}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '100%',
            textAlign: 'center',
            padding: '0 40px',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          <h2 style={{
            fontFamily: 'var(--font-texgyre)',
            fontWeight: 700,
            fontSize: 'clamp(56px, 8.5vw, 122px)',
            color: '#0c0c0c',
            lineHeight: '100%',
            margin: 0,
          }}>
            Experience Music
            <br />
            Beyond the Screen
          </h2>
          <p
            ref={subtitleRef}
            style={{
              fontFamily: 'var(--font-poppins)',
              fontSize: 18,
              color: 'rgba(12,12,12,0.5)',
              maxWidth: 480,
              margin: '28px auto 0',
              lineHeight: '160%',
            }}
          >
            JoyJam goes beyond digital engagement-we bring music creators and fans together in real life.
          </p>
        </div>

        {/* Left card - Live Shows */}
        <div
          ref={leftCardRef}
          style={{
            position: 'absolute',
            left: 80,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 370,
            borderRadius: 28,
            overflow: 'hidden',
            background: '#1a1a1a',
            zIndex: 10,
            willChange: 'transform, opacity',
          }}
        >
          <div style={{ padding: '22px 24px 14px' }}>
            <p style={{
              fontFamily: 'var(--font-texgyre)', fontWeight: 700,
              fontSize: 22, color: '#fff', lineHeight: '125%', margin: 0,
            }}>
              Live Shows,<br />Real Opportunities
            </p>
          </div>

          {/* Concert images */}
          <div style={{ display: 'flex', gap: 6, padding: '0 14px 14px', height: 200 }}>
            <div style={{ flex: 1, position: 'relative', borderRadius: 14, overflow: 'hidden' }}>
              <Image src="/images/values-artist-tag-1.webp" alt="" fill style={{ objectFit: 'cover' }} sizes="180px" />
            </div>
            <div style={{ flex: 1, position: 'relative', borderRadius: 14, overflow: 'hidden' }}>
              <Image src="/images/values-artist-tag-2.webp" alt="" fill style={{ objectFit: 'cover' }} sizes="180px" />
            </div>
          </div>

          <p style={{
            fontFamily: 'var(--font-poppins)', fontSize: 14,
            color: 'rgba(255,255,255,0.7)',
            padding: '0 20px 22px', margin: 0, lineHeight: '160%',
          }}>
            We host in-person events featuring music creators, giving them a stage to showcase their talent and connect with fans.
          </p>
        </div>

        {/* Right card - Direct Artist-Fan Connections */}
        <div
          ref={rightCardRef}
          style={{
            position: 'absolute',
            right: 80,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 370,
            borderRadius: 28,
            overflow: 'hidden',
            background: '#161622',
            zIndex: 10,
            willChange: 'transform, opacity',
          }}
        >
          <div style={{ padding: '22px 24px 16px', textAlign: 'center' }}>
            <p style={{
              fontFamily: 'var(--font-texgyre)', fontWeight: 700,
              fontSize: 22, color: '#fff', lineHeight: '125%', margin: 0,
            }}>
              Direct Artist-Fan<br />Connections
            </p>
          </div>

          {/* App UI mockup */}
          <div style={{ position: 'relative', margin: '0 16px 14px', borderRadius: 16, overflow: 'hidden', height: 240, background: '#0f0f1a' }}>
            <Image src="/images/values-artist-tag-3.webp" alt="" fill style={{ objectFit: 'cover' }} sizes="340px" />

            {/* Overlay UI elements */}
            <div style={{ position: 'absolute', inset: 0, padding: 16 }}>
              {/* Tip button */}
              <div style={{
                position: 'absolute', top: 16, right: 16,
                background: '#f5c842', borderRadius: 20,
                padding: '6px 14px', display: 'flex', alignItems: 'center', gap: 6,
                fontFamily: 'var(--font-poppins)', fontWeight: 600, fontSize: 13, color: '#000',
              }}>
                <span style={{ fontSize: 10 }}>●</span> Tip
              </div>

              {/* Lily Hayes bubble */}
              <div style={{
                position: 'absolute', bottom: 60, left: 16,
                background: 'rgba(0,0,0,0.85)', borderRadius: 16,
                padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#555', overflow: 'hidden', position: 'relative', flexShrink: 0 }}>
                  <Image src="/images/review-avatar-1.webp" alt="" fill style={{ objectFit: 'cover' }} sizes="32px" />
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-poppins)', fontWeight: 600, fontSize: 12, color: '#fff', margin: 0 }}>Lily Hayes</p>
                  <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 11, color: 'rgba(255,255,255,0.6)', margin: 0 }}>Message</p>
                </div>
              </div>

              {/* "That sounds great!" bubble */}
              <div style={{
                position: 'absolute', bottom: 20, right: 16,
                background: '#ff5c02', borderRadius: 16, borderBottomRightRadius: 4,
                padding: '8px 14px',
                fontFamily: 'var(--font-poppins)', fontSize: 12, fontWeight: 500, color: '#fff',
              }}>
                That sounds great!
              </div>
            </div>
          </div>

          <p style={{
            fontFamily: 'var(--font-poppins)', fontSize: 14,
            color: 'rgba(255,255,255,0.7)',
            padding: '0 20px 22px', margin: 0, lineHeight: '160%', textAlign: 'center',
          }}>
            Fans don&apos;t just watch, they meet, interact, and support their favorite music creators in a way social media can&apos;t offer.
          </p>
        </div>
      </div>
    </div>
  )
}
