# JoyJam Page Topology

## Target: https://joyjam-dev.webflow.io
## Page Height: 11,433px | Width: 1440px

## Section Order (top → bottom)

| # | Name | Class | Top | Height | Interaction Model |
|---|------|-------|-----|--------|-------------------|
| 0 | Navbar | `.navbar` | fixed overlay | — | scroll-driven (pill morph) |
| 1 | Hero | `.hero-sc` | 0 | 835px | time-driven (GSAP sine wave cards) |
| 2 | Benefits/MusicApp | `.benefits-sc` | 835 | 4500px | scroll-driven (sticky phone + cards) |
| 3 | Creators | `.creators-sc` | 5335 | 2084px | scroll-driven (video area + cards slider) |
| 4 | Fans Intro | `.creators-end` | 6808 | 611px | static |
| 5 | Fan Benefits | `.fans-benefits-sc` | 7419 | 760px | click-driven (card tabs) |
| 6 | CTA | `.cta-sc` | 8179 | 866px | static (two-panel) |
| 7 | Why Us | `.why-us-sc` | 9045 | 962px | time-driven (vertical marquees + 3 videos) |
| 8 | Invest | `.invest-sc` | hidden | modal | click-triggered modal |
| 9 | Reviews | `.reviews-sc` | 10007 | 870px | click-driven (Embla carousel) |
| 10 | Footer | `footer` | 10877 | 556px | static |

## Z-Index Layers
- Navbar: z-index 1000, `position: sticky` (becomes pill on scroll)
- Hero: normal flow
- All other sections: normal flow

## Background Transitions
- Hero → Benefits: #0c0c0c → dark radial glow (#1d1d1d center)
- Benefits (scrolled): dark → white (#ffffff) for "Experience Music Beyond the Screen"
- Creators: white → dark (concert video bg)
- WhyUs: #0c0c0c
- Reviews: #0c0c0c with orange radial glow at bottom
- Footer: #0c0c0c with orange radial glow

## Key Dependencies
- Navbar pill: requires scroll listener (appears when scroll > 50px)
- Benefits section: requires IntersectionObserver for sticky phone/progress
- Invest modal: triggered by "Join the Beta" button in invest section
- Hero cards: GSAP sine wave, each card at different phase offset

## Global Patterns
- No Lenis/Locomotive scroll detected — native browser scroll
- Font: Texgyreadventor (headings), Poppins (body)
- Brand orange: #ff5c02 | Brand blue: #398afd | BG: #0c0c0c
