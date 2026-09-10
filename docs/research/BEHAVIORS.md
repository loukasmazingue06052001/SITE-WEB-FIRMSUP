# JoyJam Behavior Bible

## 1. Navbar
- **Default state**: transparent bg, full-width, links are white
- **Scrolled state** (after ~50px): becomes a centered pill/capsule — gets background `rgba(28,28,28,0.85)`, `backdropFilter: blur(12px)`, `borderRadius: 9999px`, max-width ~780px centered, App Store buttons disappear (or stay as icon-only)
- **Transition**: CSS transition `all 0.3s ease`
- **Implementation**: scroll event listener, add/remove `.scrolled` class

## 2. Hero Section — Floating Cards
- **Interaction model**: time-driven (GSAP)
- **Behavior**: ~25 floating photo cards (`.circle-slide`) orbit/float in sine wave patterns around the headline
- **Each card**: has a `circle-slide-image` (artist photo, diamond/square rotated 45°) and a flip side
- **Card positions**: distributed around center, each animated with GSAP `gsap.to()` using sine/cosine offsets, infinite loop
- **Active card**: has `.active` class, rotates the card to show flip side
- **Implementation**: GSAP sine wave — `y = amplitude * Math.sin(phase + offset)`, different phase per card, infinite timeline
- **Cards rotate**: each is `rotate(-45deg)` to make diamond shape, image inside rotates `+45deg`

## 3. Benefits Section (4500px tall, scroll-driven)
- **Interaction model**: scroll-driven with sticky elements
- **Sub-section A** — "The Music App" (dark bg):
  - Sticky phone mockup (iPhone frame) in center
  - Video inside phone changes based on scroll progress
  - Tag marquees scroll left/right: blue tags (Creator: Visibility, Empowerment, Collaboration, Monetization) and orange tags (Fan: Discovery, Connection, Influence)
  - Tag rows use CSS `animation: moveLeft/moveRight infinite linear`
- **Sub-section B** — "Experience Music Beyond the Screen" (white bg transition):
  - Background transitions from dark (#0c0c0c) to white (#ffffff)
  - Floating video cards appear from left and right sides
  - Card stack with scroll-driven reveal
  - Sub-cards: "Live Shows, Real Opportunities", "Empowering Music Creators to Thrive"
  - Videos: scroll-video-1.mp4, scroll-video-2.mp4, etc.

## 4. Creators Section
- **Interaction model**: scroll-driven
- **Left side**: text content "Empowering Music Creators to Thrive"
- **Right side**: stacked feature cards (slides) that cycle as you scroll
  - Card 1: "Own Your Fan Data" — app screenshot showing "Top fans" with avatars
  - Additional cards cycle on scroll
- **Background**: dark (#0c0c0c) with concert video background (`concert-o.mp4`)
- **Bottom CTA**: App Store + Google Play buttons

## 5. Fan Benefits Section (click-driven tabs)
- **Interaction model**: click-driven (3 tab cards)
- **Cards**: 
  1. "Connect & Engage" — Interact with music creators through live streams, messaging, communities
  2. "Curate Your Experience" — Genre selection with scrolling tag marquees (Christian, Country, Classical, Dance, Folk, etc.)
  3. "Unlock Exclusive Content" — Silhouette man with orbiting avatar circles + lock icons
- **Active card**: larger/highlighted, shows full content; inactive cards are partially visible on sides
- **Implementation**: Embla carousel or click-to-switch with CSS transitions

## 6. CTA Section
- **Interaction model**: static (two panels)
- **Left panel**: "Value for Creators" — description of 3 membership tiers
- **Right panel**: "Free for Fans" — free access description
- **Both panels**: dark card with bordered sections

## 7. Why Us Section
- **Interaction model**: time-driven + static
- **Title**: "What Makes Us Different"
- **Subtitle**: "Other social media apps treat music as just another piece of content, JoyJam treats it as an experience."
- **Center**: 3 video cards stacked — creators video, fans video, community video (why-us-video-1/2/3.mp4)
- **Left/Right columns**: vertical marquees of user avatar photos (`.why-us-trail`)
  - Left column: moves UP (`animation: moveUp 40s linear infinite`)
  - Right column: moves DOWN (`animation: moveDown 40s linear infinite`)
- **Avatar reveal**: avatars start at `opacity: 0, scale(0.5)`, become visible via IntersectionObserver

## 8. Invest Section (Modal)
- **Trigger**: "Join the Beta" button (appears in the Invest section if visible)
- **Content**: "Be more than a creator or fan. Be an Owner."
- **Modal cards**: Creator / Fan choice → then email form
- **Implementation**: overlay with `position: fixed, z-index: 9999`
- **Invest section is hidden** (display: none) — may be triggered by a CTA button elsewhere

## 9. Reviews Carousel
- **Interaction model**: click-driven (Embla carousel)
- **Cards**: Twitter/X-style white cards on dark bg, stacked/rotated
- **Navigation**: left/right arrow buttons
- **Each card**: avatar, name, verified badge (X/Twitter), date, tweet text, hashtags, interaction counts (comments, retweets, likes)
- **Card data**:
  - Anna K. (May 29): "Just discovered JoyJam..." #MusicLovers #FutureOfMusic — 13.1k 11.2k 36.3k
  - Jake W. (April 12): "This is the first time I've seen an app..." #CreatorFirst #MusicInnovation — 13.1k 11.2k 36.3k
  - Mia S. (March 3): "This app is different..." #NextGenMusic — 102 91 253
  - John P. (Feb 17): "Feels like you're part of the come-up..." #MusicJourney — 156 123 448
  - Emily T. (Jan 29): "It's the platform we've been waiting for..." #MusicLoversUnite — 20 19 584
  - Sophie L. (@verifed): "It's still early, but this already feels like the future of music discovery." #FutureOfMusic #MusicTech — 148 3.2k 21.3k
  - Oliver H. (Dec 21): "Didn't expect to get hooked so fast..." (continuation)
  - Plus more
- **Background**: orange/amber radial glow at bottom center

## 10. Footer
- **3D JoyJam "J" logo** (orange/gradient) on the left — large, ~300px
- **Navigation columns**: Company (About, Contact us, Help desk), Product (For creators, For fans), Partners (Sponsors), Legal (Privacy Policy, Terms of Use — All Users, Terms of Use — Creators, Copyright Infringement, DMCA Notice)
- **Social icons**: Instagram, TikTok, LinkedIn (dark pill buttons)
- **Copyright**: © Copyright 2025. All rights reserved
- **Background**: #0c0c0c with dotted orange radial glow

## Global Animations
- **Tag marquees** (Benefits, Fans): CSS `@keyframes moveLeft` with `translateX` infinite
- **Why Us trails**: CSS `@keyframes moveUp/moveDown` with `translateY(-68%)` infinite at 40s
- **Fade in on scroll**: Elements with `.view` class fade in via IntersectionObserver + CSS transition
- **No smooth scroll library** (Lenis/Locomotive not detected)
