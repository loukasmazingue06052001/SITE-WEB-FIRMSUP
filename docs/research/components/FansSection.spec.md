# FansSection Specification

## Overview
- **Target file:** `src/components/FansSection.tsx`
- **Screenshot:** `docs/design-references/section-8.png`, `section-9.png`
- **Interaction model:** click-driven (3 tab cards + Embla carousel)

## DOM Structure
- Dark background section (#0c0c0c)
- Intro panel: "An Enhanced Fan Experience"
- 3 feature cards (horizontal card switcher): Connect & Engage, Curate Your Experience, Unlock Exclusive Content
- CTA buttons at bottom

## Computed Styles

### Section wrapper
- background: #0c0c0c
- padding: 80px 0 120px
- overflow: hidden

### Intro heading
- Line 1: "An Enhanced" (light weight, large)
- Line 2: "Fan Experience" (bold, very large)
- fontFamily: Texgyreadventor
- fontSize: 96px (6rem)
- color: #ffffff, textAlign: center

### Intro subtitle
- text: "JoyJam puts you in control. Engage with your favorite music creators, explore new talent, access exclusive content, and experience music on your terms."
- fontFamily: Poppins, fontSize: 16px, color: rgba(255,255,255,0.75)
- textAlign: center, maxWidth: 560px, margin: 16px auto 64px

### Card container
- display: flex, gap: 16px
- overflow: visible
- Cards are horizontally arranged; active card is front/center

### Card 1 — "Connect & Engage" (white card)
- background: #ffffff, color: #0c0c0c
- borderRadius: 24px, padding: 32px
- width: ~400px, height: ~500px
- Title: "Connect & Engage" (Texgyreadventor, bold, 28px, black)
- Body: "Interact with music creators and other fans through live streams, direct messaging, and creator-led communities"
- Has app icon buttons at bottom (App Store + Google Play, dark on white)

### Card 2 — "Curate Your Experience" (amber/orange card)
- background: #f5a623 or amber orange
- borderRadius: 24px, padding: 32px
- width: ~400px, height: ~500px
- Title: "Curate Your Experience" (Texgyreadventor, bold, 28px, dark)
- Body: "You decide what to explore, discover, and engage with."
- Contains scrolling genre tag marquees (two rows, opposite directions)

### Genre tags (inside Card 2)
- Small pill-shaped tags: "Christian & Gospel", "Classical", "Country", "Dance/Electronic", "Folk & Acoustic", "Funk & Disco", "Funk", "Rap", "Indie & Alternative", "Instrumental", "Metal", "Rock Jazz", "Latin", "Pop", "R&B", "K-Pop"
- Two rows, opposite directions, CSS marquee animation
- Tags: dark bg, white text, small rounded pills

### Card 3 — "Unlock Exclusive Content" (blue card)
- background: #3b82f6 (or similar blue matching #398afd)
- borderRadius: 24px, padding: 32px
- width: ~400px (active, wider when selected)
- Title: "Unlock Exclusive Content" (Texgyreadventor, bold, 28px, white)
- Body: "Be the first to experience original music, content, live events, and behind-the-scenes"
- Visual: center silhouette of person with orbiting avatar circles with lock icons
  - Orbiting avatars use images: `/images/unlock-1.webp` through `unlock-8.webp`
  - Avatar circles are positioned around a center figure (`/images/fans-figure.webp`)
  - Lock icons are overlaid SVG lock symbols

### CTA buttons (below cards)
- Same style as hero CTA buttons
- "App Store" + "Google Play"
- border: 1.5px solid rgba(255,255,255,0.4)

## States & Behaviors

### Card switching (click or Embla)
- **Interaction model:** click on inactive card → it becomes active
- Active card: full opacity, scale(1), full width shown
- Inactive cards: slightly scaled down scale(0.95), partially visible on sides
- Transition: transform 0.4s ease, opacity 0.3s ease
- Implementation: useState for active card, Embla carousel for swipe support

## Text Content (verbatim)

**Intro:**
- "An Enhanced Fan Experience"
- "JoyJam puts you in control. Engage with your favorite music creators, explore new talent, access exclusive content, and experience music on your terms."

**Card 1 — Connect & Engage:**
- "Connect & Engage"
- "Interact with music creators and other fans through live streams, direct messaging, and creator-led communities"

**Card 2 — Curate Your Experience:**
- "Curate Your Experience"
- "You decide what to explore, discover, and engage with."
- Genre tags: Christian & Gospel, Classical, Country, Dance/Electronic, Folk & Acoustic, Funk & Disco, Funk, Rap, Indie & Alternative, Instrumental, Metal, Rock Jazz, Latin, Pop, R&B, K-Pop

**Card 3 — Unlock Exclusive Content:**
- "Unlock Exclusive Content"
- "Be the first to experience original music, content, live events, and behind-the-scenes"

## Assets
- Unlock avatars: `/images/unlock-1.webp` through `unlock-8.webp`
- Fans figure: `/images/fans-figure.webp`
- Fan trail tags (genre images): `/images/fan-tag-1.webp` through `fan-tag-6.webp`

## Responsive Behavior
- **Desktop:** cards in a row, active card larger
- **Mobile:** cards stack vertically, full-width each

## Implementation Notes
- Use `"use client"` directive
- Use Embla for swipeable card carousel
- Genre tag marquees: CSS animation, duplicated for seamless loop
- Orbit avatars: `position: absolute` in a relative container, manual positioning
- The fans-figure silhouette: centered, ~300px
