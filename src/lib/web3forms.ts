/* ═══════════════════════════════════════════════════════════
   ENVOI DES FORMULAIRES PAR EMAIL - via Web3Forms (web3forms.com)

   👉 Renseigner WEB3FORMS_KEY avec la clé reçue par email après
   inscription sur web3forms.com (adresse : firmsupfrance@gmail.com).
   La clé est publique par conception : elle permet seulement d'envoyer
   vers l'adresse enregistrée chez Web3Forms. Tant qu'elle est vide,
   les formulaires affichent un message d'erreur avec l'email de contact.
   La CSP autorise déjà https://api.web3forms.com (next.config.ts).
   ═══════════════════════════════════════════════════════════ */

export const WEB3FORMS_KEY = "" // ← à renseigner

export const CONTACT_EMAIL = "firmsupfrance@gmail.com"

// Champs du formulaire en objet simple (le honeypot "botcheck" n'y figure
// que s'il a été coché, c'est-à-dire par un robot).
export function formFields(form: HTMLFormElement): Record<string, string> {
  const fields: Record<string, string> = {}
  new FormData(form).forEach((value, key) => {
    if (typeof value === "string") fields[key] = value.trim()
  })
  return fields
}

// Renvoie true uniquement si Web3Forms confirme l'envoi.
export async function sendForm(subject: string, fields: Record<string, string>): Promise<boolean> {
  if (!WEB3FORMS_KEY) {
    console.warn("WEB3FORMS_KEY vide (src/lib/web3forms.ts) : formulaire non envoyé.")
    return false
  }
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...fields, access_key: WEB3FORMS_KEY, subject, from_name: "Site Firmsup" }),
    })
    const json = await res.json()
    return res.ok && json.success === true
  } catch {
    return false
  }
}
