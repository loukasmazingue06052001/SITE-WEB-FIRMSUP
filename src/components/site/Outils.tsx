// Bandeau des outils auxquels les assistants se branchent. Deux rangées qui défilent en sens opposés, en CSS seul.
const GESTION = [
  "Sage", "EBP", "Cegid", "Odoo", "Divalto", "Microsoft Dynamics 365", "SAP Business One", "Sellsy", "Axonaut",
  "Pennylane", "Dolibarr", "QuickBooks", "Batigest", "Clipper", "Silog",
]
const QUOTIDIEN = [
  "Outlook", "Gmail", "Microsoft 365", "Google Workspace", "Excel", "Google Sheets", "HubSpot", "Salesforce",
  "Pipedrive", "Zoho CRM", "Teams", "Slack", "SharePoint", "Google Drive", "Yousign", "DocuSign", "Qonto",
]

function Rangee({ outils, inverse, duree }: { outils: string[]; inverse?: boolean; duree: string }) {
  return (
    <div className={`defile ${inverse ? "defile-inverse" : ""}`} style={{ ["--duree" as string]: duree }}>
      <ul className="defile-piste">
        {[0, 1].map((copie) =>
          outils.map((o) => (
            <li
              key={`${copie}-${o}`}
              aria-hidden={copie === 1}
              className="mx-2 whitespace-nowrap rounded-lg border border-trait bg-fond px-4 py-2 text-[15px] font-semibold text-encre/75"
            >
              {o}
            </li>
          )),
        )}
      </ul>
    </div>
  )
}

export function Outils() {
  return (
    <section aria-label="Outils compatibles" className="border-y border-trait bg-surface py-9">
      <p className="px-5 text-center text-[15px] text-doux">
        Les assistants se branchent sur les outils que vous utilisez déjà
      </p>
      <div className="mt-6 space-y-3">
        <Rangee outils={GESTION} duree="75s" />
        <Rangee outils={QUOTIDIEN} inverse duree="85s" />
      </div>
      <p className="mt-5 px-5 text-center text-[13px] text-doux">
        Connexion directe quand l&apos;outil le permet, par export sinon. Votre outil n&apos;est pas dans la liste ? Nous le
        vérifions au diagnostic.
      </p>
    </section>
  )
}
