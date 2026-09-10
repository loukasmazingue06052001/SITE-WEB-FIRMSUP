/* ═══════════════════════════════════════════════════════════
   ENVOI DES FORMULAIRES PAR EMAIL - via Form.taxi (form.taxi)

   Choisi pour rester dans l'UE : société autrichienne, serveurs en
   Allemagne (Dresde), emails transmis par Mailjet (datacenters à
   Francfort et en Belgique). Plan gratuit : 40 envois/mois ; au-delà,
   les demandes sont conservées et consultables après passage au plan
   supérieur.

   👉 Renseigner FORMTAXI_CODE avec le code du formulaire créé sur
   form.taxi/panel (« New Form ») : c'est la fin de l'adresse
   https://form.taxi/s/XXXXXXXX. Tant qu'il est vide, les formulaires
   affichent un message d'erreur avec l'email de contact.
   La CSP autorise déjà https://form.taxi (next.config.ts).
   ═══════════════════════════════════════════════════════════ */

export const FORMTAXI_CODE: string = "" // ← à renseigner

export const CONTACT_EMAIL = "firmsupfrance@gmail.com"

// Champs du formulaire en objet simple (le piège "botcheck" n'y figure
// que s'il a été coché, c'est-à-dire par un robot).
export function formFields(form: HTMLFormElement): Record<string, string> {
  const fields: Record<string, string> = {}
  new FormData(form).forEach((value, key) => {
    if (typeof value === "string") fields[key] = value.trim()
  })
  return fields
}

// Renvoie true uniquement si Form.taxi confirme l'envoi.
export async function sendForm(subject: string, fields: Record<string, string>): Promise<boolean> {
  const { botcheck, ...data } = fields
  // Robot : on simule un succès pour ne pas l'inciter à réessayer, rien n'est envoyé
  if (botcheck) return true

  if (!FORMTAXI_CODE) {
    console.warn("FORMTAXI_CODE vide (src/lib/forms.ts) : formulaire non envoyé.")
    return false
  }

  const body = new FormData()
  Object.entries(data).forEach(([key, value]) => body.append(key, value))
  // Champs fonctionnels Form.taxi : objet de l'email, adresse de réponse, langue
  body.append("_subject", subject)
  if (data.email) body.append("_replyto", data.email)
  body.append("_lang", "fr")

  try {
    const res = await fetch(`https://form.taxi/s/${FORMTAXI_CODE}`, {
      method: "POST",
      headers: { Accept: "application/json" },
      body,
    })
    const json = await res.json()
    return res.ok && json.success === true
  } catch {
    return false
  }
}
