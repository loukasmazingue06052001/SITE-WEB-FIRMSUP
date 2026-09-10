# WhyUs + CTA + Reviews + Footer Specification

## Target files:
- `src/components/WhyUsSection.tsx`
- `src/components/CTASection.tsx`
- `src/components/ReviewsSection.tsx`
- `src/components/Footer.tsx`

---

# CTASection

## Overview
- **Interaction model:** static (two info panels)

## Computed Styles

### Section wrapper
- background: #0c0c0c, padding: 80px 24px

### Layout
- display: grid, gridTemplateColumns: 1fr 1fr, gap: 24px
- maxWidth: 1100px, margin: 0 auto

### Left panel — "Value for Creators"
- background: #1d1d1d, borderRadius: 24px, padding: 40px
- border: 1px solid #343434

#### Panel heading
- "Value for Creators"
- fontFamily: Texgyreadventor, bold, fontSize: 40px, color: #ffffff

#### Body text
- "JoyJam offers three powerful membership options for music creators. Start with the freemium plan to explore the platform and experience the value firsthand."
- fontFamily: Poppins, fontSize: 15px, color: rgba(255,255,255,0.75)
- marginTop: 16px

#### Feature callout
- "Monetize through subscriptions, ticketed events, and pay-per-view content—keeping 100% of what you make on a platform designed exclusively for music."
- fontSize: 14px, color: rgba(255,255,255,0.6)

### Right panel — "Free for Fans"
- Same card styling as left
- Heading: "Free for Fans"
- Body: "For fans, JoyJam is 100% free, giving you unlimited access to discover new creators, connect with your favorites, and experience music in a whole new way."
- Body2: "Engage directly with creators through live streams, exclusive content, and interactive communities—creating real connections beyond just listening."

## Text Content (verbatim)

**Left — Value for Creators:**
- "Value for Creators"
- "JoyJam offers three powerful membership options for music creators. Start with the freemium plan to explore the platform and experience the value firsthand. When you're ready to level up, choose from two upgraded plans designed to help you grow, engage, and monetize."
- "Monetize through subscriptions, ticketed events, and pay-per-view content—keeping 100% of what you make on a platform designed exclusively for music."

**Right — Free for Fans:**
- "Free for Fans"
- "For fans, JoyJam is 100% free, giving you unlimited access to discover new creators, connect with your favorites, and experience music in a whole new way."
- "Engage directly with creators through live streams, exclusive content, and interactive communities—creating real connections beyond just listening."

---

# WhyUsSection

## Overview
- **Interaction model:** time-driven (vertical photo marquees) + static (3 video cards)

## DOM Structure
- Dark background (#0c0c0c)
- Title + subtitle (centered)
- Center: 3 stacked video cards (Creators, Fans, Community)
- Left column: vertical marquee of artist photos (moves UP)
- Right column: vertical marquee of artist photos (moves DOWN)

## Computed Styles

### Section wrapper
- background: #0c0c0c, padding: 80px 24px, overflow: hidden
- position: relative

### Title
- "What Makes Us Different"
- fontFamily: Texgyreadventor, bold, fontSize: 64px, color: #ffffff
- textAlign: center

### Subtitle
- "Other social media apps treat music as just another piece of content, JoyJam treats it as an experience."
- fontFamily: Poppins, fontSize: 17px, color: rgba(255,255,255,0.75)
- textAlign: center, maxWidth: 600px, margin: 16px auto 64px

### Center video card layout
- display: flex, gap: 16px, justifyContent: center

### Each video card
- width: 360px, height: 480px
- borderRadius: 24px, overflow: hidden
- position: relative

#### Card label overlay (top of video)
- position: absolute, top: 0, left: 0, right: 0
- background: linear-gradient(to bottom, rgba(0,0,0,0.6), transparent)
- padding: 20px 24px
- Title: "Creators" or "Fans" or "Community"
- fontFamily: Texgyreadventor, bold, fontSize: 32px, color: #ffffff

#### Video inside card
- width: 100%, height: 100%, objectFit: cover

### Vertical photo trail columns

#### Left column (moves up)
- position: absolute, left: 0, top: 0
- width: ~180px
- display: flex, flexDirection: column, gap: 16px
- animation: moveUp 40s linear infinite
- Contains 2x the images for seamless loop

#### Right column (moves down)
- position: absolute, right: 0, top: 0
- animation: moveDown 40s linear infinite
- Same sizing

### Avatar photo card
- width: 160px, height: 160px (or 120px×120px for smaller screens)
- borderRadius: 20px, overflow: hidden
- objectFit: cover

## Assets
- Videos: `why-us-video-1.mp4`, `why-us-video-2.mp4`, `why-us-video-3.mp4` (base URL: https://slateblue-chicken-975930.hostingersite.com/JoyJam-videos/)
- Left column photos: `/images/why-avatar-1.webp` through `why-avatar-10.webp`
- Right column photos: `/images/why-avatar-11.webp` through `why-avatar-19.webp`
- Trail slide cards: `/images/why-slide-1.webp` through `why-slide-9.webp`

## Text Content (verbatim)
- Heading: "What Makes Us Different"
- Subtitle: "Other social media apps treat music as just another piece of content, JoyJam treats it as an experience."
- Card labels: "Creators", "Fans" (for video card 1 and 2)

---

# ReviewsSection

## Overview
- **Interaction model:** click-driven (Embla carousel)

## DOM Structure
- Dark background with orange radial glow at bottom
- Title: "What People Are Saying"
- Center: stacked tweet cards (rotated deck visual)
- Left/Right navigation arrows

## Computed Styles

### Section wrapper
- background: #0c0c0c
- background-image: radial-gradient(circle at 50% 100%, rgba(255,92,2,0.25) 0%, transparent 60%)
- padding: 80px 24px

### Title
- "What People Are Saying"
- fontFamily: Texgyreadventor, bold, fontSize: 64px, color: #ffffff
- textAlign: center, marginBottom: 64px

### Tweet card
- background: #ffffff
- borderRadius: 24px, padding: 32px 36px
- width: 520px, maxWidth: 90vw
- boxShadow: 0 8px 40px rgba(0,0,0,0.3)
- position: relative

#### Stack effect
- Deck of 3 cards: front is fully visible
- Behind card 1: slightly rotated right ~3deg, scaled slightly smaller, grey toned
- Behind card 2: rotated left ~2deg, even smaller, lighter grey
- Uses CSS `transform: rotate(Xdeg) scale(Y)` + `z-index`

#### Card header
- Avatar: 48px circle (user photo)
- Name: fontFamily: Poppins, bold, 16px, black
- Verified badge: X/Twitter blue checkmark icon (16px SVG)
- X/Twitter logo: top-right corner, black X icon

#### Tweet body
- fontFamily: Poppins, 16px, color: #0c0c0c
- Hashtags: color: #1d9bf0 (Twitter blue), same size
- marginTop: 16px

#### Interaction counts (bottom)
- Icons + counts: comment (bubble icon), retweet, heart
- fontFamily: Poppins, 14px, color: #536471
- display: flex, gap: 24px

### Navigation arrows
- position: absolute or side-mounted
- Circular buttons: 48px×48px, borderRadius: 50%
- background: #1d1d1d, border: 1px solid #343434
- Left arrow: ← icon
- Right arrow: → icon

## Review data (all reviews verbatim)

```
1. Anna K. — May 29
   "Just discovered JoyJam and wow, this app is next level! 🚀 So many ways to discover music based on mood, genre, and even specific tracks I love. 🎶 This is the future of music apps. #MusicLovers #FutureOfMusic"
   Stats: 13.1k | 11.2k | 36.3k

2. Jake W. — April 12
   "This is the first time I've seen an app actually prioritize creators and connection over clout. 👏 It's about time! 🙌 #CreatorFirst #MusicInnovation"
   Stats: 13.1k | 11.2k | 36.3k

3. Mia S. — March 3
   "This app is different, in the best way. It's everything I've been looking for in a music platform! 🌟 #NextGenMusic"
   Stats: 102 | 91 | 253

4. John P. — February 17
   "Feels like you're part of the come-up, not just watching it happen. That's what makes JoyJam special. 🔥 #MusicJourney #JoinTheMovement"
   Stats: 156 | 123 | 448

5. Emily T. — January 29
   "It's the platform we've been waiting for. Finally, a place where real music lovers can connect. 🎧 #MusicLoversUnite"
   Stats: 20 | 19 | 584

6. Sophie L. (verified) — shown in screenshot
   "It's still early, but this already feels like the future of music discovery. 🚀 #FutureOfMusic #MusicTech"
   Stats: 148 | 3.2k | 21.3k

7. Oliver H. — December 21
   "Didn't expect to get hooked so fast. But here I am, sharing and discovering non-stop."
```

Avatars: `/images/review-avatar-1.webp` through `review-avatar-8.webp`
Verification badge: `/images/verification-badge.webp` (35×35)

---

# Footer

## Overview
- **Interaction model:** static

## DOM Structure
- Left: large 3D "J" logo image
- Center/Right: 4-column navigation grid
- Bottom: Social icons + copyright

## Computed Styles

### Footer wrapper
- background: #0c0c0c
- background-image: radial-gradient(ellipse at 50% 100%, rgba(255,92,2,0.2) 0%, transparent 50%)
- dotted pattern texture overlay (CSS background-image: radial-gradient dots)
- padding: 60px 80px 40px
- display: flex, alignItems: flex-start, gap: 80px

### 3D Logo
- Image: `/images/footer-logo.png`
- width: 240px, height: 240px (square, 1440×1440 source)
- The logo is the large orange 3D "J" shield icon

### Nav columns (Company, Product, Partners, Legal)
- display: grid, gridTemplateColumns: repeat(4, 1fr), gap: 40px

#### Column heading
- fontFamily: Poppins, bold, fontSize: 15px, color: #ffffff
- marginBottom: 20px

#### Nav link
- fontFamily: Poppins, 400, fontSize: 14px
- color: rgba(255,255,255,0.7)
- display: block, marginBottom: 12px
- hover: color: #ffffff

### Social icons row
- display: flex, gap: 12px, marginTop: 40px
- Each icon: 40px×40px, borderRadius: 50%, background: #1d1d1d
- Icons: Instagram, TikTok, LinkedIn (white SVG)

### Copyright
- fontFamily: Poppins, fontSize: 13px, color: rgba(255,255,255,0.4)
- textAlign: center or left
- "© Copyright 2025. All rights reserved"

## Text Content (verbatim)

**Company:** About, Contact us, Help desk
**Product:** For creators, For fans
**Partners:** Sponsors
**Legal:** Privacy Policy, Terms of Use – All Users, Terms of Use – Creators, Copyright Infringement, DMCA Notice

## Assets
- Footer logo: `/images/footer-logo.png`

## Responsive Behavior
- **Desktop:** horizontal layout, logo left, columns right
- **Mobile:** stacked, logo top-center, columns in 2×2 grid
