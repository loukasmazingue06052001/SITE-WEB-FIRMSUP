"use client"

import React, { useRef, useEffect } from 'react'
import { RippleButton } from '@/components/ui/multi-type-ripple-buttons'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// --- Internal helpers --- //

const CheckIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16" height="16" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="3"
    strokeLinecap="round" strokeLinejoin="round"
    className={className}
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

const AnimatedLogo = () => {
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!wrapperRef.current) return
    const ctx = gsap.context(() => {
      gsap.to(wrapperRef.current, {
        y: -180,
        scale: 0.7,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <>
      <style>{`
        @keyframes logo-spin {
          from { transform: rotate(0deg) scale(1); }
          50%  { transform: rotate(180deg) scale(1.06); }
          to   { transform: rotate(360deg) scale(1); }
        }
        @keyframes logo-green-pulse {
          0%, 100% { opacity: 0.55; }
          50%       { opacity: 0.80; }
        }
      `}</style>
      <div
        ref={wrapperRef}
        className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center"
        style={{ paddingTop: '30vh' }}
      >
        <svg
          width="460" height="460" viewBox="0 0 28 28" fill="none"
          style={{ animation: 'logo-spin 18s linear infinite' }}
        >
          <rect x="0"  y="0"  width="12" height="12" rx="3" fill="#16113A" opacity="0.25" />
          <rect x="16" y="0"  width="12" height="12" rx="3" fill="#6C3CE1" opacity="0.30" />
          <rect x="0"  y="16" width="12" height="12" rx="3" fill="#6C3CE1" opacity="0.30" />
          <rect x="16" y="16" width="12" height="12" rx="3" fill="#2ECC8A"
            style={{ animation: 'logo-green-pulse 3s ease-in-out infinite' }} />
        </svg>
      </div>
    </>
  )
}

// --- Exported types & components --- //

export interface PricingCardProps {
  planName: string
  description: string
  price: string
  priceSuffix?: string
  features: string[]
  buttonText: string
  isPopular?: boolean
  buttonVariant?: 'primary' | 'secondary'
  onButtonClick?: () => void
}

export const PricingCard = ({
  planName, description, price, priceSuffix, features,
  buttonText, isPopular = false, buttonVariant = 'primary', onButtonClick,
}: PricingCardProps) => {
  const buttonClasses = `
    mt-auto w-full py-2.5 rounded-xl font-semibold text-[14px] transition
    ${buttonVariant === 'primary'
      ? 'bg-firmsup-green hover:bg-firmsup-green/80 text-white'
      : 'bg-black/10 hover:bg-black/20 text-foreground border border-black/20'
    }
  `

  return (
    <div
      className="relative flex-1 max-w-xs px-7 py-8 flex flex-col rounded-2xl transition-all duration-300"
      style={{
        background: isPopular ? 'rgba(46,204,138,0.04)' : 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(32px) saturate(180%) brightness(1.05)',
        WebkitBackdropFilter: 'blur(32px) saturate(180%) brightness(1.05)',
        border: 'none',
        boxShadow: [
          '0 8px 40px rgba(0,0,0,0.08)',
          '0 2px 8px rgba(0,0,0,0.04)',
          'inset 0 1px 0 rgba(255,255,255,0.80)',
          'inset 0 -1px 0 rgba(255,255,255,0.06)',
          'inset 1px 0 rgba(255,255,255,0.42)',
          'inset -1px 0 rgba(255,255,255,0.06)',
        ].join(', '),
        transform: isPopular
          ? 'scale(1.05) perspective(700px) rotateX(2deg)'
          : 'perspective(700px) rotateX(2deg)',
      }}
    >
      {/* Gradient border liseret */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          padding: '1px',
          background: isPopular
            ? 'linear-gradient(135deg, #2ECC8A 0%, #6C3CE1 60%, #16113A 100%)'
            : 'linear-gradient(135deg, #6C3CE1 0%, #16113A 50%, #2ECC8A 100%)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Liquid glass reflection overlay */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 35%, transparent 55%, rgba(108,60,225,0.05) 100%)',
        }}
      />

      {isPopular && (
        <div className="absolute -top-4 right-4 px-3 py-1 text-[12px] font-semibold rounded-full bg-firmsup-green text-white">
          Recommandé
        </div>
      )}

      <div className="relative z-10 flex flex-col flex-1">
        <div className="mb-3">
          <h2 className="text-[40px] font-extralight tracking-[-0.03em] text-foreground font-heading">{planName}</h2>
          <p className="text-[15px] text-foreground/70 mt-1">{description}</p>
        </div>
        <div className="my-6 flex items-baseline gap-2">
          <span className="text-[48px] font-extralight text-foreground font-heading">{price}</span>
          {priceSuffix && <span className="text-[14px] text-foreground/60">{priceSuffix}</span>}
        </div>
        <div className="w-full mb-5 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.08), transparent)' }} />
        <ul className="flex flex-col gap-2 text-[14px] text-foreground/85 mb-6 flex-1">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2">
              <CheckIcon className="text-firmsup-green w-4 h-4 shrink-0" /> {feature}
            </li>
          ))}
        </ul>
        <RippleButton className={buttonClasses.trim()} onClick={onButtonClick}>{buttonText}</RippleButton>
      </div>
    </div>
  )
}

interface ModernPricingPageProps {
  title: React.ReactNode
  subtitle: React.ReactNode
  plans: PricingCardProps[]
  showAnimatedBackground?: boolean
}

export const ModernPricingPage = ({
  title,
  subtitle,
  plans,
  showAnimatedBackground = true,
}: ModernPricingPageProps) => {
  return (
    <div className="bg-white text-foreground min-h-screen w-full overflow-x-hidden">
      {showAnimatedBackground && <AnimatedLogo />}
      <main className="relative w-full min-h-screen flex flex-col items-center justify-center px-4 py-8 pt-28">
        <div className="w-full max-w-5xl mx-auto text-center mb-14">
          <h1 className="text-[48px] md:text-[64px] font-extralight leading-tight tracking-[-0.03em] bg-clip-text text-transparent bg-gradient-to-r from-firmsup-night via-firmsup-violet to-firmsup-green font-heading">
            {title}
          </h1>
          <p className="mt-3 text-[16px] md:text-[20px] text-foreground/70 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-8 md:gap-16 justify-center items-center w-full max-w-4xl">
          {plans.map((plan) => <PricingCard key={plan.planName} {...plan} />)}
        </div>
      </main>
    </div>
  )
}
