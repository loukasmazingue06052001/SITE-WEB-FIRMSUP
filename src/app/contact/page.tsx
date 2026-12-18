import type { Metadata } from "next"
import { Mail, MapPin, Phone } from "lucide-react"
import { Formulaire } from "@/components/site/Formulaire"
import { CONTACT_EMAIL } from "@/lib/forms"

export const metadata: Metadata = {
  title: "Contact et prise de rendez-vous",
  alternates: { canonical: "/contact" },
  description: "Une question sur les assistants, le cockpit ou les tarifs : écrivez-nous, nous répondons sous un jour ouvré.",
}

export default function PageContact() {
  return (
    <main>
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 pb-24 pt-14 md:px-8 md:pt-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="entree">
          <p className="surtitre">Contact</p>
          <h1 className="mt-3 text-[clamp(34px,4.4vw,50px)] font-semibold">Écrivez-nous.</h1>
          <p className="mt-5 text-[18px] leading-relaxed text-doux">
            Une question sur les assistants, le cockpit ou les tarifs : nous répondons sous un jour ouvré.
          </p>
          <ul className="mt-10 space-y-5 border-t border-trait pt-8 text-[16px]">
            <li className="flex gap-4">
              <Mail className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
              <span>{CONTACT_EMAIL}</span>
            </li>
            <li className="flex gap-4">
              <Phone className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
              <a href="tel:+33685188084" className="hover:text-accent-encre">06 85 18 80 84</a>
            </li>
            <li className="flex gap-4">
              <MapPin className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
              <span>Hauts-de-France</span>
            </li>
          </ul>
        </div>
        <div className="entree entree-2">
          <Formulaire type="contact" />
        </div>
      </div>
    </main>
  )
}
