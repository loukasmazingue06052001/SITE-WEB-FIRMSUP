import Link from "next/link"
import { Logo } from "./Logo"

const COLONNES = [
  {
    titre: "Le produit",
    liens: [
      { label: "Nos assistants", href: "/assistants" },
      { label: "Le cockpit", href: "/cockpit" },
      { label: "Tarifs et questions", href: "/tarifs" },
      { label: "Réserver un diagnostic", href: "/diagnostic" },
    ],
  },
  {
    titre: "Firmsup",
    liens: [
      { label: "À propos", href: "/about" },
      { label: "Contact", href: "/contact" },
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
            L&apos;équipe spécialiste du processus commercial des sous-traitants industriels. L&apos;IA propose, vous décidez.
          </p>
        </div>
        {COLONNES.map((c) => (
          <div key={c.titre}>
            <p className="mb-4 text-[14px] font-semibold text-encre">{c.titre}</p>
            <ul className="space-y-2.5">
              {c.liens.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[15px] text-doux transition-colors hover:text-encre">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-trait">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-6 text-[13px] text-doux md:flex-row md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} Firmsup. Entreprise française.</p>
          <p>Ce site n&apos;utilise aucun cookie publicitaire ni de mesure d&apos;audience.</p>
        </div>
      </div>
    </footer>
  )
}
