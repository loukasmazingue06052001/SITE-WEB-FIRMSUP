"use client"

import { useEffect, useRef } from 'react'

const VIDEO_URL = 'https://slateblue-chicken-975930.hostingersite.com/JoyJam-videos/benefits-video.mp4'

// Phone frame dimensions matching the original Webflow site (1728 × 3520 at scale 1.0)
const PHONE_W = 1728
const PHONE_H = 3520
const PHONE_HALF_W = PHONE_W / 2  // 864
const PHONE_HALF_H = PHONE_H / 2  // 1760

// White fill panel (values-screen-pop in original)
// 91.2% of container width, centered; border-radius on top corners only
const WHITE_BR = 115.2
const WHITE_LEFT_PCT = 4.4
const WHITE_W_PCT = 91.2

function WaveformIcon() {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" fill="none" style={{ flexShrink: 0 }}>
      <rect x="0"    y="3"   width="2.4" height="6"  rx="1.2" fill="rgba(255,255,255,0.65)" />
      <rect x="3.5"  y="0"   width="2.4" height="12" rx="1.2" fill="white" />
      <rect x="7"    y="1.5" width="2.4" height="9"  rx="1.2" fill="rgba(255,255,255,0.85)" />
      <rect x="10.5" y="4"   width="2.4" height="4"  rx="1.2" fill="rgba(255,255,255,0.55)" />
      <rect x="13.5" y="2"   width="2.4" height="8"  rx="1.2" fill="rgba(255,255,255,0.75)" />
    </svg>
  )
}

function BenefitPill({ label, color }: { label: string; color: string }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '12px 22px', borderRadius: 9999,
      background: color, color: '#fff',
      fontSize: 14, fontWeight: 600,
      fontFamily: 'var(--font-poppins)',
      whiteSpace: 'nowrap',
    }}>
      <WaveformIcon />
      {label}
    </div>
  )
}

export default function BenefitsSection() {
  const outerRef       = useRef<HTMLDivElement>(null)
  const bgRef          = useRef<HTMLDivElement>(null)
  const headingRef     = useRef<HTMLHeadingElement>(null)
  const phoneAnchorRef = useRef<HTMLDivElement>(null)
  const phoneRef       = useRef<HTMLDivElement>(null)
  const whiteFillRef   = useRef<HTMLDivElement>(null)
  const creatorCardRef = useRef<HTMLDivElement>(null)
  const fanCardRef     = useRef<HTMLDivElement>(null)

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
        // ── Initial states ──────────────────────────────────────────────
        gsap.set(phoneRef.current, { scale: 0.178, transformOrigin: 'center center' })
        gsap.set(whiteFillRef.current, { yPercent: 100 })
        gsap.set(creatorCardRef.current, { y: 200, opacity: 0 })
        gsap.set(fanCardRef.current,     { y: 200, opacity: 0 })

        // ── Timeline (10 units = 4 500 px scroll range, 1 unit ≈ 450 px) ──
        // Positions derived from scroll-position measurements on the original:
        //   cards enter   :   0 →  1.50 (  0 →  675 px)
        //   white slides  :  1.78 → 3.86 (800 → 1736 px)  – linear
        //   bg fades      :  1.78 → 3.86                   – linear
        //   cards exit    :  2.20 → 3.50
        //   phone scales  :  3.86 → 6.67 (1736 → 3000 px) – power2.out
        //   white grows   :  3.86 → 6.67                   – power2.out
        //   pop content   :  4.30 → 5.50
        //   values cards  :  6.50 → 7.50
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: outerRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.5,
          },
        })

        // Phase 1 – Benefit cards slide in from below
        tl.to([creatorCardRef.current, fanCardRef.current], {
          y: 0, opacity: 1, ease: 'power1.out', duration: 1.5, stagger: 0.1,
        }, 0)

        // Phase 2 – White panel slides up (translateY 100 → 0 %, linear)
        tl.to(whiteFillRef.current, { yPercent: 0, ease: 'none', duration: 2.08 }, 1.78)
        // Dark bg + heading fade out simultaneously
        tl.to(bgRef.current, { opacity: 0, ease: 'none', duration: 2.08 }, 1.78)
        tl.to(headingRef.current, { opacity: 0, ease: 'none', duration: 1.5 }, 1.78)
        // Phone anchor drifts down 48 px (3 rem) matching original iphone-position Y shift
        tl.to(phoneAnchorRef.current, { y: 48, ease: 'none', duration: 2.08 }, 1.78)

        // Phase 2b – Side cards exit upward
        tl.to([creatorCardRef.current, fanCardRef.current], {
          y: -120, opacity: 0, ease: 'power1.in', duration: 1.3, stagger: 0.05,
        }, 2.3)

        // Phase 3 – Phone scales 0.178 → 1.0 (power2.out) + white grows 60 % → 100 %
        tl.to(phoneRef.current, { scale: 1.0, ease: 'power2.out', duration: 2.81 }, 3.86)
        tl.to(whiteFillRef.current, { height: '100%', ease: 'power2.out', duration: 2.81 }, 3.86)

        // Pad to just past the last animation so the full-scale state holds briefly
        tl.to({}, { duration: 0.01 }, 7.0)
      })
    })

    return () => {
      mounted = false
      ctx?.revert()
    }
  }, [])

  // Reusable CSS-in-JS for the phone-screen clip mask
  const screenMask: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    WebkitMaskImage: 'url(/images/iphone-screen-mask.png)',
    WebkitMaskSize: 'contain',
    WebkitMaskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center',
    maskImage: 'url(/images/iphone-screen-mask.png)',
    maskSize: 'contain',
    maskRepeat: 'no-repeat',
    maskPosition: 'center',
  } as React.CSSProperties

  return (
    // Outer div provides 5 400 px of scroll space (matching original benefits-subheight)
    <div ref={outerRef} style={{ position: 'relative', height: 4050 }}>

      {/* Sticky viewport-height container */}
      <div style={{
        position: 'sticky', top: 0, height: '100vh',
        overflow: 'hidden', background: '#0c0c0c',
      }}>

        {/* ── Dark radial glow (fades out as white panel rises) ── */}
        <div
          ref={bgRef}
          style={{
            position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
            background: 'radial-gradient(ellipse 55% 40% at 50% 60%, rgba(90,45,5,0.65) 0%, transparent 70%)',
            willChange: 'opacity',
          }}
        />

        {/* ── "The Music App" heading ── */}
        <h2 ref={headingRef} style={{
          position: 'absolute', top: 80, left: 0, right: 0, margin: 0,
          fontFamily: 'var(--font-texgyre)', fontWeight: 700,
          fontSize: 'clamp(56px, 6.5vw, 96px)',
          color: '#fff', textAlign: 'center', lineHeight: '100%', zIndex: 5,
        }}>
          The Music App
        </h2>

        {/* ── MUSIC CREATOR BENEFITS card (left) ── */}
        <div
          ref={creatorCardRef}
          style={{
            position: 'absolute', left: 80, top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 5, width: 310,
            background: '#1a1a1a', borderRadius: 20, padding: '24px 20px',
            willChange: 'transform, opacity',
          }}
        >
          <p style={{
            fontFamily: 'var(--font-poppins)', fontWeight: 700,
            fontSize: 11, letterSpacing: '0.15em',
            color: '#fff', textTransform: 'uppercase', margin: '0 0 16px',
          }}>
            Music Creator Benefits
          </p>
          <div style={{
            background: '#111', borderRadius: 16, padding: '16px',
            display: 'flex', flexDirection: 'column', gap: 10,
          }}>
            {['Visibility', 'Empowerment', 'Collaboration', 'Monetization'].map(label => (
              <BenefitPill key={label} label={label} color="#398afd" />
            ))}
          </div>
        </div>

        {/* ── FAN BENEFITS card (right) ── */}
        <div
          ref={fanCardRef}
          style={{
            position: 'absolute', right: 80, top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 5, width: 310,
            background: '#1a1a1a', borderRadius: 20, padding: '24px 20px',
            willChange: 'transform, opacity',
          }}
        >
          <p style={{
            fontFamily: 'var(--font-poppins)', fontWeight: 700,
            fontSize: 11, letterSpacing: '0.15em',
            color: '#fff', textTransform: 'uppercase', margin: '0 0 16px',
          }}>
            Fan Benefits
          </p>
          <div style={{
            background: '#111', borderRadius: 16, padding: '16px',
            display: 'flex', flexDirection: 'column', gap: 10,
          }}>
            {['Discovery', 'Connection', 'Influence'].map(label => (
              <BenefitPill key={label} label={label} color="#ff9b5c" />
            ))}
          </div>
        </div>

        {/* ── Phone system ── */}
        {/*
          phoneAnchorRef: zero-size absolute div at viewport centre (top:50%, left:50%).
          Drifts down 48 px during the white-slide phase (matching original translate3d 3rem).
        */}
        <div
          ref={phoneAnchorRef}
          style={{
            position: 'absolute', top: '50%', left: '50%',
            width: 0, height: 0, zIndex: 200,
          }}
        >
          {/*
            phoneRef: the 1728 × 3520 phone container, centred on the anchor.
            Starts at scale 0.178 (≈308 × 627 px visible), scales to 1.0.
          */}
          <div
            ref={phoneRef}
            style={{
              position: 'absolute',
              top: -PHONE_HALF_H,
              left: -PHONE_HALF_W,
              width: PHONE_W,
              height: PHONE_H,
              transformOrigin: 'center center',
              willChange: 'transform',
            }}
          >
            {/* Phone frame PNG overlay (sits on top of video + white fill) */}
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: 'url(/images/iphone-frame.png)',
              backgroundSize: 'cover', backgroundRepeat: 'no-repeat',
              zIndex: 3, pointerEvents: 'none',
            }} />

            {/* App video – clipped to the phone screen shape via mask */}
            <div style={{ ...screenMask, zIndex: 1 }}>
              <video
                src={VIDEO_URL}
                autoPlay muted loop playsInline
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Pop area – white fill panel, also clipped to phone screen */}
            <div style={{ ...screenMask, zIndex: 2 }}>
              {/*
                whiteFillRef (values-screen-pop equivalent):
                  • Anchored to bottom of screen (bottom: 0)
                  • Width: 91.2 % of the screen (centred), matching original 1575.94 / 1728
                  • Start: height=60 %, yPercent=100 (fully below)
                  • Phase 2: yPercent slides to 0 (linear)
                  • Phase 3: height grows to 100 % (power2.out) as phone scales
                  • Border-radius top = 115.2 px (phone screen corner radius at scale 1.0)
              */}
              <div
                ref={whiteFillRef}
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: `${WHITE_LEFT_PCT}%`,
                  width: `${WHITE_W_PCT}%`,
                  height: '60%',
                  borderRadius: `${WHITE_BR}px ${WHITE_BR}px 0 0`,
                  background: '#ffffff',
                  willChange: 'transform, height',
                }}
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
