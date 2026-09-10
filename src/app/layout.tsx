import type { Metadata, Viewport } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
import AnimatedBackground from "@/components/AnimatedBackground";
import AssistantLauncher from "@/components/assistant/AssistantLauncher";

const syne = Outfit({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-texgyre",
  display: "swap",
});

// DM Sans replaces Poppins for body/UI - keeping same CSS var so all components auto-update
const dmSans = DM_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Firmsup - Gérez. Facturez. Grandissez.",
  description: "9 systèmes IA centralisés sur un socle unique. Firmsup fait gagner du temps et de l'argent aux entreprises.",
  icons: {
    icon: "/seo/favicon.png",
    apple: "/seo/apple-touch-icon.png",
  },
  openGraph: {
    title: "Firmsup - Gérez. Facturez. Grandissez.",
    description: "9 systèmes IA centralisés sur un socle unique. Firmsup fait gagner du temps et de l'argent aux entreprises.",
    type: "website",
    locale: "fr_FR",
    siteName: "Firmsup",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#6C3CE1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="bg-[#F6F5FC] text-[#16113A] antialiased overflow-x-hidden">
        <AnimatedBackground />
        {children}
        <AssistantLauncher />
      </body>
    </html>
  );
}
