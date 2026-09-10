# BenefitsSection Specification

## Overview
- **Target file:** `src/components/BenefitsSection.tsx`
- **Screenshot:** `docs/design-references/section-2.png`, `section-3.png`, `section-4.png`
- **Interaction model:** scroll-driven (tall section = 4500px, sticky phone mockup)

## Section Structure (3 sub-sections within one tall scroll container)

### Sub-section A: "The Music App" (dark background, ~1500px)
- Background: #0c0c0c with warm brown/orange radial glow at center
- Sticky iPhone mockup in the center showing the app
- Title: "The Music App" (above phone, large heading)
- Two rows of scrolling benefit tags

### Sub-section B: Creator/Fan Benefits tags (dark, ~1500px)
- Still dark background
- Two marquee rows of pill-shaped tags:
  - Row 1 (blue pills): "Visibility", "Empowerment", "Collaboration", "Monetization"
  - Row 2 (orange pills): "Discovery", "Connection", "Influence"
- Each tag has a small waveform icon on the left
- Tags scroll in opposite directions (row 1 scrolls left, row 2 scrolls right)
- Section labels: "MUSIC CREATOR BENEFITS" (blue text) and "FAN BENEFITS" (orange text)

### Sub-section C: "Experience Music Beyond the Screen" (transitions to white bg, ~1500px)
- Background transitions from dark → white
- Huge heading: "Experience Music Beyond the Screen"
- Subtitle: "JoyJam goes beyond digital engagement—we bring music creators and fans together in real life."
- Floating video cards appear from sides as you scroll:
  - Left: dark rounded card "Live Shows, Real Opportunities" with concert video
  - Center: another card with concert footage
  - Right: dark card appears too
- Videos: scroll-video-1.mp4, scroll-video-2.mp4, scroll-video-3.mp4, scroll-video-4.mp4

## Computed Styles

### Section wrapper
- position: relative
- background: #0c0c0c (transitions to white)

### iPhone mockup container (sticky)
- position: sticky, top: 80px (below navbar)
- width: 280px, height: ~570px
- The phone frame is a CSS-drawn iPhone shape or image
- Video inside: autoplay, muted, loop — `benefits-video.mp4`
- borderRadius: 40px, overflow: hidden
- background: #000

### Title "The Music App"
- fontFamily: Texgyreadventor, bold
- fontSize: 96px (6rem)
- color: #ffffff
- textAlign: center
- position: relative (scrolls with page, phone stays sticky)

### Benefits tag pill (blue)
- height: 48px, padding: 0 20px
- borderRadius: 9999px
- background: rgba(57, 138, 253, 0.15)
- border: 1px solid #398afd
- color: #ffffff (text), fontSize: 15px, fontWeight: 500
- display: flex, alignItems: center, gap: 8px
- Icon: small waveform SVG in blue (#398afd)

### Benefits tag pill (orange)
- Same as blue but background: rgba(255, 92, 2, 0.15), border: 1px solid #ff5c02
- Icon: small waveform SVG in orange (#ff5c02)

### Tag marquee row
- display: flex, gap: 16px
- width: max-content (wider than viewport)
- animation: marqueeLeft 30s linear infinite (row 1)
- animation: marqueeRight 30s linear infinite (row 2)
- Each row is duplicated (original + clone) for seamless loop

### Section label text
- "MUSIC CREATOR BENEFITS": color: #398afd, fontSize: 12px, fontWeight: 600, letterSpacing: 0.15em, textTransform: uppercase
- "FAN BENEFITS": color: #ff5c02, fontSize: 12px, fontWeight: 600, letterSpacing: 0.15em, textTransform: uppercase

### "Experience Music Beyond the Screen" heading
- fontFamily: Texgyreadventor, bold
- fontSize: 96px desktop → 56px mobile
- color: #0c0c0c (dark text on white background)
- textAlign: center

### Video cards (floating, scroll-triggered)
- borderRadius: 24px, overflow: hidden
- width: ~420px, height: ~480px
- background: #1d1d1d
- Each card has a label at top: "Live Shows, Real Opportunities"
- Label style: color: #ffffff, fontFamily: Texgyreadventor, fontSize: 22px, textAlign: center, padding: 20px

## States & Behaviors

### Phone sticky scroll
- Phone mockup stays sticky while the text section scrolls past it
- Implementation: `position: sticky; top: 80px` on the phone container

### Tag marquee animation
- Row 1 (blue): scrolls left continuously
- Row 2 (orange): scrolls right continuously
- Both rows contain duplicated tags for seamless loop
- CSS: `animation: marqueeLeft 30s linear infinite`

### Background transition (dark → white)
- At sub-section C, background transitions from #0c0c0c to #ffffff
- Implemented via: a white div positioned at start of sub-section C
- Text color inverts (dark text on white bg)

### Video cards reveal
- Cards start off-screen (left/right) and slide in as user scrolls into view
- Implementation: IntersectionObserver + CSS translate transition, or CSS scroll-driven animation

## Assets
- Video in phone: `https://slateblue-chicken-975930.hostingersite.com/JoyJam-videos/benefits-video.mp4`
- Scroll videos: scroll-video-1.mp4, scroll-video-2.mp4, scroll-video-3.mp4, scroll-video-4.mp4 (same base URL)

## Text Content (verbatim)
**Sub-section A:**
- Title: "The Music App"

**Sub-section B:**
- Label: "MUSIC CREATOR BENEFITS"
- Blue tags: "Visibility", "Empowerment", "Collaboration", "Monetization"
- Label: "FAN BENEFITS"
- Orange tags: "Discovery", "Connection", "Influence"

**Sub-section C:**
- Heading: "Experience Music Beyond the Screen"
- Subtitle: "JoyJam goes beyond digital engagement—we bring music creators and fans together in real life."
- Card 1 label: "Live Shows, Real Opportunities"
- Card 1 body: "We host in-person events featuring music creators, giving them a stage to showcase their talent and connect with fans."

## Responsive Behavior
- **Desktop (1440px):** sticky phone centered, tag rows full-width scrolling
- **Mobile (390px):** phone hidden or smaller, tags still scroll, heading text ~56px
- **Breakpoint:** 768px

## Implementation Notes
- Use `"use client"` directive
- The sticky layout: outer div is `relative`, phone is `sticky top-20`
- For the phone mockup, use a `div` with CSS border-radius to simulate iPhone frame
- The video inside the phone: `<video autoPlay muted loop playsInline>`
- Tag marquees: duplicate the tag list to create seamless loop
- The white section transition: use a `div` with `bg-white` that starts after the dark content
