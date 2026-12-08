import type { Metadata, Viewport } from "next"
import { Outfit, DM_Sans, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/site/ThemeProvider"
import { Header } from "@/components/site/Header"
import { Footer } from "@/components/site/Footer"

const outfit = Outfit({ weight: ["500", "600", "700"], subsets: ["latin"], variable: "--font-outfit", display: "swap" })
const dmSans = DM_Sans({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--font-dmsans", display: "swap" })
const mono = JetBrains_Mono({ weight: ["500"], subsets: ["latin"], variable: "--font-mono-jb", display: "swap" })

const TITRE = "Firmsup : signez plus des devis que vous chiffrez déjà, sans embaucher"
const DESCRIPTION =
  "Onze assistants spécialisés suivent vos devis, réactivent vos clients dormants et relancent vos factures. Pour les sous-traitants industriels de 20 à 200 salariés. L'IA propose, vous décidez."

export const metadata: Metadata = {
  metadataBase: new URL("https://www.firmsup.fr"),
  title: { default: TITRE, template: "%s · Firmsup" },
  description: DESCRIPTION,
  icons: { icon: "/seo/favicon.png", apple: "/seo/apple-touch-icon.png" },
  openGraph: { title: TITRE, description: DESCRIPTION, type: "website", locale: "fr_FR", siteName: "Firmsup" },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F6FB" },
    { media: "(prefers-color-scheme: dark)", color: "#0D0A22" },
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
          <Header />
          <div id="contenu">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
