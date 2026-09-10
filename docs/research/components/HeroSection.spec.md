# HeroSection Specification

## Overview
- **Target file:** `src/components/HeroSection.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** time-driven (GSAP sine wave animation)

## DOM Structure
- Full-viewport section, background: #0c0c0c (pure black)
- Center: headline + subtitle + CTA buttons
- Surrounding: ~8 floating photo cards positioned around the center text

## Computed Styles

### Section container
- minHeight: 100vh (835px)
- display: flex, alignItems: center, justifyContent: center
- position: relative, overflow: hidden
- background: #0c0c0c

### Headline (h1)
- text: "Built for Creators.\nPowered by Fans."
- fontFamily: Texgyreadventor, bold (700)
- fontSize: 96px (6rem) on desktop
- fontWeight: 700
- lineHeight: 100% (96px)
- color: #ffffff
- textAlign: center
- maxWidth: 760px

### Subtitle (p)
- text: "A Direct-to-Fan Music Platform for Discovery, Community, and Culture."
- fontFamily: Poppins
- fontSize: 18px (1.125rem)
- fontWeight: 400
- color: #ffffff
- textAlign: center
- marginTop: 16px
- maxWidth: 560px

### CTA Buttons (row)
- display: flex, gap: 16px, marginTop: 40px
- justifyContent: center

### Each CTA button
- height: 52px, padding: 0 28px
- borderRadius: 9999px
- border: 1.5px solid rgba(255,255,255,0.5)
- background: transparent
- color: #ffffff
- fontSize: 16px, fontWeight: 500
- display: flex, alignItems: center, gap: 10px
- "App Store" has Apple icon (white SVG)
- "Google Play" has Play triangle icon (white SVG)

## Floating Photo Cards

### Card structure
Each card is a diamond shape (rotated 45°) containing an artist photo:
- outer container: `width: 160px, height: 160px, borderRadius: 24px, transform: rotate(45deg) scale(1.0)`
- inner image: `transform: rotate(-45deg) scale(1.35)` to counteract rotation and fill diamond
- `overflow: hidden, borderRadius: 18px`

### Card positions (8 visible cards, approximately)
Cards are absolutely positioned around the center content. Initial positions:
1. Top-center: x=0, y=-280 (stacked group of 3, showing app mockup)
2. Left-upper: x=-420, y=-120
3. Left-lower: x=-380, y=220
4. Right-upper: x=420, y=-100
5. Right-lower: x=380, y=200
6. Bottom-left: x=-200, y=320 (partially visible)
7. Bottom-right: x=200, y=310 (partially visible)
8. Far left: x=-600, y=100 (partially visible, orange/warm toned)

### GSAP Sine Wave Animation
Each card floats using a sine wave pattern:
```js
// For each card at index i:
gsap.to(card, {
  y: `+=${amplitude}`,    // amplitude 15-30px per card
  duration: 2.5 + (i * 0.3), // staggered durations
  ease: "sine.inOut",
  yoyo: true,
  repeat: -1,
})
// Also slight x drift:
gsap.to(card, {
  x: `+=${xAmplitude}`,  // amplitude 8-15px
  duration: 3.5 + (i * 0.4),
  ease: "sine.inOut",
  yoyo: true,
  repeat: -1,
})
```

### Card images (use CDN URLs directly)
1. `/images/hero-slider-1.webp` — young man with headphones
2. `/images/hero-slider-2.webp` — artist at event
3. `/images/hero-slider-3.webp` — duo/band photo
4. `/images/hero-slider-4.webp` — solo artist
5. `/images/hero-slider-5.webp` — female artist
6. `/images/hero-slider-6.webp` — artist performing
7. `/images/hero-slider-7.webp` — concert crowd
8. `/images/hero-slider-8.webp` — artist closeup

### Top-center card group (special)
The top-center shows a phone-like group of 2-3 overlapping cards with a subtle glow/shadow. These have a slightly different appearance — more rounded, lighter edge.

## Assets
- 8 hero slider images: `/images/hero-slider-1.webp` through `hero-slider-8.webp`
- No background image (pure black)

## Text Content (verbatim)
- H1: "Built for Creators. Powered by Fans."
- P: "A Direct-to-Fan Music Platform for Discovery, Community, and Culture."
- Button 1: "App Store"
- Button 2: "Google Play"

## Responsive Behavior
- **Desktop (1440px):** full layout with all floating cards
- **Mobile (390px):** fewer cards visible (4-5), smaller cards (~100px), headline font ~48px
- **Breakpoint:** simplify at 768px

## Implementation Notes
- Use GSAP for the floating animation. Import from `gsap` package.
- Use `"use client"` directive since this needs GSAP
- Use `useRef` for the card refs and `useEffect` for GSAP initialization
- Cards should be `position: absolute` inside a `position: relative` container
- The center content (text + buttons) should be at `position: relative, z-index: 10`
- Cards should be behind the text on mobile but can overlap on desktop
- Use `gsap.registerPlugin()` if needed
