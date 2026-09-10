# Navbar Specification

## Overview
- **Target file:** `src/components/Navbar.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** scroll-driven

## DOM Structure
- Outer wrapper: full-width sticky container at top
- Inner `.nav-container`: centered flex row with logo, nav links, app store icons
- Logo: inline SVG (JoyJam wordmark with orange "J" icon)
- Nav links: For creators, For fans, Partners, About, Contact Us
- Right side: Apple icon button + Google Play icon button (dark circle buttons)

## Computed Styles (Default — scroll=0)

### Outer wrapper
- position: sticky, top: 0, zIndex: 1000
- width: 100%, padding: 16px 0

### `.nav-container`
- display: flex, alignItems: center, justifyContent: space-between
- width: 100%, maxWidth: 1200px, margin: 0 auto
- padding: 12px 24px
- background: transparent
- borderRadius: 0
- transition: all 0.35s ease

### Nav links
- color: #ffffff
- fontSize: 15px (0.94rem), fontWeight: 500
- fontFamily: Poppins
- gap: 32px between links

### App store buttons (right side)
- width: 44px, height: 44px
- borderRadius: 50%
- background: #1d1d1d
- display: flex, alignItems: center, justifyContent: center
- gap: 8px between them

## States & Behaviors

### Scrolled state (after 50px scroll)
- **Trigger:** window.scrollY > 50
- **Before:** background: transparent, borderRadius: 0, width: 100%, padding: 12px 24px
- **After:** background: rgba(28,28,28,0.85), backdropFilter: blur(12px), borderRadius: 9999px, maxWidth: 780px, margin: 0 auto, padding: 10px 20px
- **Transition:** transition: all 0.35s ease
- **Implementation:** scroll event listener, toggle `.scrolled` class on nav-container

### Nav link hover
- opacity changes from 1 → 0.7
- transition: opacity 0.2s ease

## Assets
- Logo: inline SVG (JoyJam wordmark). The "J" icon is orange (#ff5c02), text "JOYJAM" is white
- Apple icon: inline SVG white apple symbol
- Play icon: inline SVG white triangle

## SVG Logo (exact, extracted from DOM)
The JoyJam logo is a compound SVG with:
- An orange bracket/J icon on the left (like a shield with notch)
- "JOYJAM" text in white, bold, caps

## Text Content (verbatim)
- For creators
- For fans
- Partners
- About
- Contact Us

## Responsive Behavior
- **Desktop (1440px):** full nav bar, all links visible
- **Mobile (390px):** hamburger menu or simplified layout, links hidden
- **Breakpoint:** collapses at ~768px

## Implementation Notes
- Use `useEffect` + `useState` for scroll detection
- The nav-container gets a `.scrolled` class which applies pill styling via Tailwind conditional classes
- Keep the outer wrapper `position: sticky top-0 z-[1000]`
- The pill morph: when scrolled, add `max-w-[780px] mx-auto rounded-full bg-[#1c1c1c]/85 backdrop-blur-md`
