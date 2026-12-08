"use client"

import { useState } from "react"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"
import { CONTACT_EMAIL, formFields, sendForm } from "@/lib/forms"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const champ =
  "mt-1.5 block w-full rounded-[10px] border border-trait bg-fond px-4 py-3 text-[16px] text-encre outline-none transition-colors placeholder:text-doux/60 focus:border-accent"
const etiquette = "block text-[14px] font-semibold"

type Props = { type: "diagnostic" | "contact" }

export function Formulaire({ type }: Props) {
  const [etat, setEtat] = useState<"saisie" | "envoi" | "envoye" | "echec">("saisie")
  const [erreur, setErreur] = useState("")
  const diagnostic = type === "diagnostic"

  async function envoyer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const champs = formFields(e.currentTarget)
    if (!EMAIL_RE.test(champs.email ?? "")) {
      setErreur("Veuillez indiquer une adresse e-mail valide.")
      return
    }
    setErreur("")
    setEtat("envoi")
    const ok = await sendForm(diagnostic ? "Demande de diagnostic" : "Message depuis le site", champs)
    setEtat(ok ? "envoye" : "echec")
  }

  if (etat === "envoye") {
    return (
      <div className="rounded-xl border border-trait bg-surface p-8" role="status">
        <CheckCircle2 className="size-8 text-succes" aria-hidden="true" />
        <h2 className="mt-4 text-[24px] font-semibold">Votre demande est bien arrivée.</h2>
        <p className="mt-3 text-[16px] leading-relaxed text-doux">
          {diagnostic
            ? "Nous vous répondons sous un jour ouvré pour fixer le premier échange de 30 minutes."
            : "Nous vous répondons sous un jour ouvré."}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={envoyer} noValidate className="rounded-xl border border-trait bg-surface p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={etiquette}>
          Nom et prénom
          <input name="nom" type="text" required maxLength={100} autoComplete="name" className={champ} />
        </label>
        <label className={etiquette}>
          Entreprise
          <input name="entreprise" type="text" required maxLength={120} autoComplete="organization" className={champ} />
        </label>
        <label className={etiquette}>
          E-mail professionnel
          <input name="email" type="email" required maxLength={254} autoComplete="email" className={champ} aria-describedby={erreur ? "erreur-email" : undefined} />
        </label>
        <label className={etiquette}>
          Téléphone <span className="font-normal text-doux">(facultatif)</span>
          <input name="telephone" type="tel" maxLength={20} autoComplete="tel" className={champ} />
        </label>
        {diagnostic && (
          <>
            <label className={etiquette}>
              Effectif
              <select name="effectif" required defaultValue="" className={champ}>
                <option value="" disabled>Sélectionner</option>
                <option>Moins de 20 salariés</option>
                <option>20 à 49 salariés</option>
                <option>50 à 99 salariés</option>
                <option>100 à 200 salariés</option>
                <option>Plus de 200 salariés</option>
              </select>
            </label>
            <label className={etiquette}>
              Devis chiffrés par mois
              <select name="devis_par_mois" required defaultValue="" className={champ}>
                <option value="" disabled>Sélectionner</option>
                <option>Moins de 30</option>
                <option>30 à 60</option>
                <option>60 à 120</option>
                <option>Plus de 120</option>
              </select>
            </label>
            <label className={`${etiquette} sm:col-span-2`}>
              Votre logiciel de gestion ou de devis <span className="font-normal text-doux">(facultatif)</span>
              <input name="erp" type="text" maxLength={120} placeholder="Sage, EBP, Cegid, Sellsy, Excel…" className={champ} />
            </label>
          </>
        )}
        <label className={`${etiquette} sm:col-span-2`}>
          {diagnostic ? "Ce que vous souhaitez mesurer" : "Votre message"}{" "}
          {diagnostic && <span className="font-normal text-doux">(facultatif)</span>}
          <textarea name="message" rows={4} required={!diagnostic} maxLength={3000} className={champ} />
        </label>
      </div>
      {/* Piège à robots, invisible pour les visiteurs */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {erreur && <p id="erreur-email" role="alert" className="mt-4 text-[14px] font-medium text-[#D63B3B]">{erreur}</p>}
      {etat === "echec" && (
        <p role="alert" className="mt-4 text-[14px] font-medium text-[#D63B3B]">
          L&apos;envoi n&apos;a pas abouti. Vous pouvez nous écrire directement à {CONTACT_EMAIL}.
        </p>
      )}

      <button
        type="submit"
        disabled={etat === "envoi"}
        className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-[10px] bg-violet px-6 text-[15px] font-semibold text-white transition-colors hover:bg-violet-deep disabled:opacity-60 sm:w-auto"
      >
        {etat === "envoi" ? "Envoi en cours…" : diagnostic ? "Demander mon premier échange" : "Envoyer le message"}
      </button>
      <p className="mt-4 text-[13px] leading-relaxed text-doux">
        Ces informations servent uniquement à répondre à votre demande. Elles ne sont ni revendues ni utilisées à d&apos;autres fins.{" "}
        <Link href="/politique-de-confidentialite" className="underline">Politique de confidentialité</Link>.
      </p>
    </form>
  )
}
