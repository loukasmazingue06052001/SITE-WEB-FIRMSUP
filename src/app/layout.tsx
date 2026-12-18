import { FondLueurs } from "@/components/site/FondLueurs"
import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import "./globals.css"
import { ThemeProvider } from "@/components/site/ThemeProvider"
import { Header } from "@/components/site/Header"
import { Footer } from "@/components/site/Footer"

// Polices hébergées avec le site (aucun appel à Google Fonts, ni au build ni chez le visiteur)
const outfit = localFont({ src: "./fonts/outfit-latin-wght-normal.woff2", weight: "100 900", variable: "--font-outfit", display: "swap" })
const dmSans = localFont({ src: "./fonts/dm-sans-latin-wght-normal.woff2", weight: "100 1000", variable: "--font-dmsans", display: "swap" })
const mono = localFont({ src: "./fonts/jetbrains-mono-latin-wght-normal.woff2", weight: "100 800", variable: "--font-mono-jb", display: "swap" })

const TITRE = "Firms'up : assistants IA pour les PME qui vendent sur devis"
const DESCRIPTION =
  "Onze assistants spécialisés relancent vos devis, saisissent vos documents et suivent vos factures. Des heures rendues à chaque poste, sans embaucher."

// Données structurées de l'entreprise, lues par Google, Bing et les moteurs de réponse
const ORGANISATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.firmsup.fr/#organisation",
  name: "Firms'up",
  alternateName: ["Firmsup", "firmsup"],
  url: "https://www.firmsup.fr",
  logo: "https://www.firmsup.fr/seo/apple-touch-icon.png",
  description:
    "Firms'up équipe les PME qui vendent sur devis de onze assistants spécialisés dans le processus commercial, réunis dans un cockpit où l'équipe valide chaque proposition.",
  legalName: "Firmsup",
  telephone: "+33685188084",
  taxID: "131238982",
  vatID: "FR69131238982",
  address: { "@type": "PostalAddress", streetAddress: "173 rue de Courcelles", postalCode: "75017", addressLocality: "Paris", addressCountry: "FR" },
  founder: { "@type": "Person", name: "Loukas Mazingue" },
  areaServed: { "@type": "Country", name: "France" },
  knowsLanguage: "fr",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://www.firmsup.fr"),
  title: { default: TITRE, template: "%s · Firms'up" },
  description: DESCRIPTION,
  icons: { icon: "/seo/favicon.png", apple: "/seo/apple-touch-icon.png" },
  openGraph: { title: TITRE, description: DESCRIPTION, type: "website", locale: "fr_FR", siteName: "Firms'up" },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F6FB" },
    { media: "(prefers-color-scheme: dark)", color: "#060509" },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${outfit.variable} ${dmSans.variable} ${mono.variable}`}>
      <body className="overflow-x-hidden">
        <ThemeProvider>
          <a
            href="#contenu"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-surface focus:px-4 focus:py-2"
          >
            Aller au contenu
          </a>
          <FondLueurs />
          <Header />
          <div id="contenu">{children}</div>
          <Footer />
          <Analytics />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANISATION) }} />
        </ThemeProvider>
      </body>
    </html>
  )
}
