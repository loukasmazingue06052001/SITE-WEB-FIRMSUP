import Link from "next/link"
import { Logo } from "./Logo"

const COLONNES = [
  {
    titre: "Le produit",
    liens: [
      { label: "Nos assistants", href: "/assistants" },
      { label: "Par poste", href: "/postes" },
      { label: "Le logiciel", href: "/cockpit" },
      { label: "Rentabilité", href: "/rentabilite" },
      { label: "Intégrations", href: "/integrations" },
      { label: "Tarifs et questions", href: "/tarifs" },
      { label: "Réserver un diagnostic", href: "/diagnostic" },
    ],
  },
  {
    titre: "Firms'up",
    liens: [
      { label: "Firms'up en bref", href: "/firmsup-en-bref" },
      { label: "Notre méthode", href: "/methode" },
      { label: "Secteurs", href: "/secteurs" },
      { label: "Comparatifs", href: "/comparatifs" },
      { label: "Ressources", href: "/ressources" },
      { label: "Sécurité et données", href: "/securite" },
      { label: "À propos", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Suivre Firms'up dans Google", href: "https://www.google.com/preferences/favorites?q=firmsup.fr" },
    ],
  },
  {
    titre: "Informations légales",
    liens: [
      { label: "Mentions légales", href: "/mentions-legales" },
      { label: "Politique de confidentialité", href: "/politique-de-confidentialite" },
      { label: "Conditions d'utilisation", href: "/cgu" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-trait">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-[300px] text-[15px] text-doux">
            Onze assistants spécialisés et un cockpit pour les PME qui vendent sur devis. L&apos;IA propose, votre équipe décide.
          </p>
          <address className="mt-5 text-[14px] not-italic leading-relaxed text-doux">
            Firmsup SASU
            <br />
            173 rue de Courcelles, 75017 Paris
            <br />
            <a href="tel:+33685188084" className="hover:text-encre">06 85 18 80 84</a>
            <br />
            <Link href="/contact" className="underline underline-offset-4 hover:text-encre">Nous écrire</Link>
          </address>
        </div>
        {COLONNES.map((c) => (
          <div key={c.titre}>
            <p className="mb-4 text-[14px] font-semibold text-encre">{c.titre}</p>
            <ul className="space-y-2.5">
              {c.liens.map((l) => (
                <li key={l.href}>
                  {l.href.startsWith("http") ? (
                    <a href={l.href} target="_blank" rel="noopener" className="text-[15px] text-doux transition-colors hover:text-encre">
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href} className="text-[15px] text-doux transition-colors hover:text-encre">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-trait">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-6 text-[13px] text-doux md:flex-row md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} Firms&apos;up. Entreprise française.</p>
          <p>Ce site n&apos;utilise aucun cookie publicitaire. Sa mesure d&apos;audience est anonyme et sans cookie.</p>
        </div>
      </div>
    </footer>
  )
}
