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
  title: "Firmsup - Automatisation des tâches administratives et commerciales pour PME",
  description: "Firmsup met en place 9 systèmes d'automatisation sur les outils de votre PME : tri des e-mails, relances, devis, factures, assistance client.",
  icons: {
    icon: "/seo/favicon.png",
    apple: "/seo/apple-touch-icon.png",
  },
  openGraph: {
    title: "Firmsup - Automatisation des tâches administratives et commerciales pour PME",
    description: "Firmsup met en place 9 systèmes d'automatisation sur les outils de votre PME : tri des e-mails, relances, devis, factures, assistance client.",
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
