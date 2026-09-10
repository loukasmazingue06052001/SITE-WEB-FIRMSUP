# CreatorsSection Specification

## Overview
- **Target file:** `src/components/CreatorsSection.tsx`
- **Screenshot:** `docs/design-references/section-7.png`
- **Interaction model:** scroll-driven (video background + feature card slider)

## DOM Structure
- Full dark section (~2084px tall)
- Background: dark with blurred concert video (`concert-o.mp4`) at top portion
- Left half: text content (sticky during scroll)
- Right half: stacked feature cards that reveal as user scrolls

## Computed Styles

### Section wrapper
- background: #0c0c0c
- position: relative, overflow: hidden

### Background video area
- height: ~600px at top
- video: `concert-o.mp4`, autoplay, muted, loop
- objectFit: cover
- overlaid with gradient: `linear-gradient(to bottom, rgba(0,0,0,0.3), #0c0c0c)`

### Left content (sticky)
- position: sticky, top: 80px
- width: 50%

### Main heading (on dark bg with concert photo)
- text: "Empowering Music Creators to Thrive."
- fontFamily: Texgyreadventor, bold
- fontSize: 64px (4rem) → wraps to 2 lines
- color: #ffffff
- lineHeight: 110%

### Sub-description
- text: "Whether you're a new or established music creator, we provide the tools to engage with fans, earn from your music, and grow a sustainable career."
- fontFamily: Poppins, 400
- fontSize: 17px
- color: rgba(255,255,255,0.75)
- maxWidth: 480px, marginTop: 20px

### CTA buttons (below description)
- Same pill-shaped buttons as hero: "App Store" + "Google Play"
- border: 1.5px solid rgba(255,255,255,0.4)
- background: rgba(255,255,255,0.1)
- color: #ffffff

### Feature card (right side) — "Own Your Fan Data"
- width: ~420px
- background: #1d1d1d
- borderRadius: 24px
- padding: 28px
- position: relative

#### Card header
- Title: "Own Your Fan Data"
- fontFamily: Texgyreadventor, bold, fontSize: 24px, color: #ffffff
- Subtitle: "Gain insights into your top fans, demographics, engagement, and more."
- fontFamily: Poppins, fontSize: 14px, color: rgba(255,255,255,0.7)

#### Card app screenshot
- iPhone frame mockup showing "Top fans" screen
- Shows: avatar grid with names (Courtney, Esther, Soham, Arlene, Gladys) with "Message" buttons
- Drawn as a CSS iPhone frame with dark background
- Width: ~300px centered in card

#### Card stacking
- Multiple cards exist; the active (current) card is front-most
- Navigation dots at bottom: 3 dots (white active, grey inactive)
- Orange/amber colored card behind active (visible as peeking card)
- White card further back

### Navigation dots
- display: flex, gap: 8px, justifyContent: center, marginTop: 16px
- Active dot: width 24px, height 8px, borderRadius: 4px, background: #ffffff
- Inactive dot: width: 8px, height: 8px, borderRadius: 50%, background: rgba(255,255,255,0.3)

## States & Behaviors

### Card slider (scroll-driven)
- As user scrolls, the next card slides in from the right
- Implementation: IntersectionObserver or scroll position tracking
- 3 cards total, cycling via scroll position in the section

### "Empowering" section transition
- Section starts with dark bg + concert video at top
- Video area has a gradient fade to black at bottom

## Text Content (verbatim)

**Main heading:** "Empowering Music Creators to Thrive."

**Sub-text:** "Whether you're a new or established music creator, we provide the tools to engage with fans, earn from your music, and grow a sustainable career."

**Card 1 — Own Your Fan Data:**
- Title: "Own Your Fan Data"
- Subtitle: "Gain insights into your top fans, demographics, engagement, and more."

**Card 2 (implied from context):** Additional feature cards visible as dots

**Intro heading (above main content):**
- "Empowering Music Creators" (larger, partial — visible as user enters section)
- "Build, connect, and monetize all in one place — on your terms."

## Assets
- Concert video: `https://slateblue-chicken-975930.hostingersite.com/JoyJam-videos/concert-o.mp4`
- No specific images needed — app screenshots are drawn in CSS

## Responsive Behavior
- **Desktop:** two-column (left sticky text, right cards)
- **Mobile:** single column, video at top, text below, cards below

## Implementation Notes
- Use `"use client"` directive
- Feature cards use a `useState` for active card index
- Cards are stacked using `position: absolute` with transforms
- Use `useEffect` + IntersectionObserver to advance card on scroll
- The "stacked deck" effect: card behind has `transform: scale(0.95) translateY(10px)`
