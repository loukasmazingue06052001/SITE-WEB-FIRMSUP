"use client";

import { useMemo, useState } from "react";

/* ───────────────────────────────────────────────────────────
   FIRMSUP - Simulateur de gain
   Cible : PME 10 à 100 salariés

   Toutes les hypothèses de calcul sont regroupées ici.
   Ajuste-les dès que tu as des chiffres réels d'installation.
   ─────────────────────────────────────────────────────────── */

const COUT_HORAIRE_CHARGE = 32;      // € - coût employeur d'une heure de salarié
const SEMAINES_PAR_MOIS = 4.33;
const HEURES_ETP = 35;               // heures hebdo d'un temps plein
const PRIX_MENSUEL: number | null = null; // ex: 2500 → affiche le ROI. null → masqué.

// Heures récupérées par semaine, par collaborateur concerné, pour chaque système
const SYSTEMES = [
  { id: "triage",     nom: "Tri des e-mails",             h: 0.9, vente: true  },
  { id: "mine",       nom: "La Mine d'or",                h: 0.2, vente: false },
  { id: "relance",    nom: "Relance des prospects",       h: 0.4, vente: true  },
  { id: "devis",      nom: "Devis et relance",            h: 0.6, vente: true  },
  { id: "onboarding", nom: "Accueil et fidélisation",     h: 0.3, vente: false },
  { id: "impayes",    nom: "Relance des impayés",         h: 0.5, vente: false },
  { id: "support",    nom: "Assistance client",           h: 0.8, vente: false },
  { id: "backoffice", nom: "Traitement des documents",    h: 1.2, vente: false },
  { id: "reporting",  nom: "Synthèse d'activité",         h: 0.4, vente: false },
];

const DELAIS = [
  { id: "48h",    label: "Plus de 24h",       pct: 2.5 },
  { id: "24h",    label: "Dans la journée",   pct: 1.8 },
  { id: "heures", label: "Quelques heures",   pct: 1.0 },
  { id: "1h",     label: "Moins d'une heure", pct: 0.3 },
];

const RELANCES = [
  { id: "peu",   label: "1, parfois 2", pct: 2.5 },
  { id: "moyen", label: "2 à 3",        pct: 1.2 },
  { id: "bcp",   label: "4 et plus",    pct: 0.3 },
];

const euro = (n: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

// Une décimale, virgule française : 2,7 et non 2.7
const decimal = (n: number) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export default function SimulateurGain() {
  const [effectif, setEffectif] = useState(35);
  const [concernes, setConcernes] = useState(18);
  const [ca, setCa] = useState(400000);
  const [delai, setDelai] = useState("24h");
  const [relances, setRelances] = useState("peu");
  // Les 9 systèmes sont tous inclus dans l'offre → tous actifs par défaut.
  // Décocher sert uniquement à isoler la part de chacun dans le gain.
  const [actifs, setActifs] = useState<string[]>(SYSTEMES.map((s) => s.id));

  const majEffectif = (v: number) => {
    setEffectif(v);
    setConcernes((c) => Math.min(c, v));
  };

  const toggle = (id: string) =>
    setActifs((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));

  const r = useMemo(() => {
    const choisis = SYSTEMES.filter((s) => actifs.includes(s.id));
    const hParCollab = choisis.reduce((t, s) => t + s.h, 0);

    // Rendement décroissant : plus l'équipe est grande, plus les tâches sont
    // déjà réparties et spécialisées. On reste volontairement conservateur.
    const amort = concernes <= 20 ? 1 : Math.sqrt(20 / concernes);
    const heures = concernes * hParCollab * amort;

    const valeurTemps = heures * SEMAINES_PAR_MOIS * COUT_HORAIRE_CHARGE;
    const etp = heures / HEURES_ETP;

    const sysVente = SYSTEMES.filter((s) => s.vente);
    const couverture = sysVente.filter((s) => actifs.includes(s.id)).length / sysVente.length;
    const pctBrut =
      (DELAIS.find((d) => d.id === delai)?.pct || 0) +
      (RELANCES.find((x) => x.id === relances)?.pct || 0);
    const pctCa = Math.min(pctBrut, 5) * couverture;
    const gainCa = (ca * pctCa) / 100;

    const total = valeurTemps + gainCa;
    return { heures, valeurTemps, etp, gainCa, pctCa, total, nbSystemes: choisis.length };
  }, [concernes, ca, delai, relances, actifs]);

  return (
    <div className="fs-sim">
      <style>{`
        /* Polices du projet : Syne → var(--font-texgyre), DM Sans → var(--font-poppins) */
        .fs-sim { font-family: var(--font-poppins), system-ui, sans-serif; color: #16113A; background: #F6F5FC; }
        .fs-display { font-family: var(--font-texgyre), system-ui, sans-serif; font-weight: 800; letter-spacing: -0.02em; }
        .fs-range { -webkit-appearance: none; appearance: none; width: 100%; height: 6px; border-radius: 99px; background: #EDE8FC; outline: none; }
        .fs-range::-webkit-slider-thumb { -webkit-appearance: none; width: 24px; height: 24px; border-radius: 50%; background: #6C3CE1; cursor: grab; border: 3px solid #fff; box-shadow: 0 2px 8px rgba(108,60,225,.4); }
        .fs-range::-webkit-slider-thumb:active { cursor: grabbing; }
        .fs-range::-moz-range-thumb { width: 24px; height: 24px; border-radius: 50%; background: #6C3CE1; cursor: grab; border: 3px solid #fff; box-shadow: 0 2px 8px rgba(108,60,225,.4); }
        .fs-range:focus-visible { box-shadow: 0 0 0 3px rgba(46,204,138,.5); }
        .fs-tab:focus-visible, .fs-chip:focus-visible { outline: 3px solid #2ECC8A; outline-offset: 2px; }
        .fs-num { font-variant-numeric: tabular-nums; transition: none; }
      `}</style>

      <div className="max-w-6xl mx-auto px-5 py-12 md:py-16">
        <p className="text-center text-xs font-bold tracking-[0.2em] text-[#2ECC8A] mb-4">
          SIMULATEUR
        </p>
        <h2 className="fs-display text-center text-3xl md:text-5xl leading-[1.05] mb-4">
          Combien vous coûtent<br />vos tâches administratives ?
        </h2>
        <p className="text-center text-[#16113A]/60 max-w-xl mx-auto mb-10 md:mb-14">
          Quelques réglages suffisent pour estimer ce que vous coûtent aujourd&apos;hui
          des tâches qui peuvent être automatisées.
        </p>

        <div className="grid lg:grid-cols-[1fr_400px] gap-6 items-start">
          {/* ── Réglages ─────────────────────────────── */}
          <div className="bg-white rounded-3xl border border-[#EDE8FC] p-6 md:p-8 space-y-8">
            <Slider
              label="Effectif total"
              valeur={`${effectif} salarié${effectif > 1 ? "s" : ""}`}
              min={10} max={150} step={1} value={effectif}
              onChange={majEffectif}
              legende={["10", "150"]}
            />

            <Slider
              label="Combien de personnes interviennent sur l'administratif, le commercial ou l'assistance client ?"
              valeur={`${concernes} personne${concernes > 1 ? "s" : ""}`}
              min={1} max={effectif} step={1} value={concernes}
              onChange={setConcernes}
              legende={["1", String(effectif)]}
              aide="En général, la moitié de l'effectif."
            />

            <Slider
              label="Chiffre d'affaires mensuel"
              valeur={euro(ca)}
              min={100000} max={4000000} step={50000} value={ca}
              onChange={setCa}
              legende={["100 k€", "4 M€"]}
            />

            <Choix
              label="En combien de temps répondez-vous aujourd'hui à un nouveau prospect ?"
              options={DELAIS} value={delai} onChange={setDelai}
            />

            <Choix
              label="Combien de relances effectuez-vous par affaire, en moyenne ?"
              options={RELANCES} value={relances} onChange={setRelances}
            />

            <div>
              <p className="text-sm font-bold mb-1">La contribution de chaque système</p>
              <p className="text-xs text-[#16113A]/50 mb-3">
                Les 9 systèmes sont inclus dans l&apos;offre. Décochez-en un pour mesurer sa part dans le gain.
              </p>
              <div className="flex flex-wrap gap-2">
                {SYSTEMES.map((s) => {
                  const on = actifs.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      onClick={() => toggle(s.id)}
                      aria-pressed={on}
                      className={`fs-chip text-sm px-3.5 py-2 rounded-full border transition-colors ${
                        on
                          ? "bg-[#6C3CE1] border-[#6C3CE1] text-white font-medium"
                          : "bg-white border-[#EDE8FC] text-[#16113A]/60 hover:border-[#6C3CE1]/40"
                      }`}
                    >
                      {on && <span className="mr-1.5">✓</span>}
                      {s.nom}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ── Résultat ─────────────────────────────── */}
          <div className="lg:sticky lg:top-24 rounded-3xl bg-[#16113A] text-white p-6 md:p-8 overflow-hidden relative">
            <div
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-30 blur-3xl"
              style={{ background: "radial-gradient(circle,#6C3CE1,transparent 70%)" }}
              aria-hidden="true"
            />
            <div className="relative">
              <p className="text-xs font-bold tracking-[0.2em] text-[#2ECC8A] mb-5">
                CHAQUE MOIS, VOUS PERDEZ
              </p>

              <p className="fs-display fs-num text-5xl md:text-6xl text-[#2ECC8A] leading-none">
                {euro(Math.round(r.total / 100) * 100)}
              </p>
              <p className="text-white/50 text-sm mt-2 mb-7">
                soit {euro(Math.round(r.total * 12 / 1000) * 1000)} sur l&apos;année
              </p>

              <div className="space-y-3 mb-7">
                <Ligne
                  titre="Temps rendu aux équipes"
                  valeur={euro(Math.round(r.valeurTemps / 100) * 100)}
                  detail={`${r.heures.toFixed(0)} h/semaine · ${decimal(r.etp)} ${r.etp >= 2 ? "équivalents" : "équivalent"} temps plein`}
                />
                <Ligne
                  titre="Chiffre d'affaires récupéré"
                  valeur={euro(Math.round(r.gainCa / 100) * 100)}
                  detail={
                    r.pctCa > 0
                      ? `+${decimal(r.pctCa)} % de chiffre d'affaires, sans publicité`
                      : "Sélectionnez au moins un système commercial"
                  }
                />
              </div>

              {PRIX_MENSUEL !== null && PRIX_MENSUEL > 0 && r.total > 0 && (
                <div className="rounded-2xl bg-[#2ECC8A]/15 border border-[#2ECC8A]/30 p-4 mb-5">
                  <p className="text-sm text-white/70">Retour sur investissement</p>
                  <p className="fs-display text-2xl text-[#2ECC8A]">
                    × {(r.total / PRIX_MENSUEL).toFixed(1)} par mois
                  </p>
                </div>
              )}

              <p className="text-white/40 text-xs leading-relaxed mb-6">
                Estimation fondée sur un coût employeur de {COUT_HORAIRE_CHARGE} € de l&apos;heure
                et sur des moyennes constatées, hors temps de direction.
                Votre chiffre réel est mesuré lors de l&apos;audit.
              </p>

              <a
                href="/audit"
                className="block w-full bg-[#2ECC8A] text-[#16113A] text-center font-bold rounded-2xl py-4 hover:brightness-105 transition"
              >
                Réserver un audit
              </a>
              <p className="text-center text-white/40 text-xs mt-3">
                30 minutes, sans engagement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Sous-composants ───────────────────────────────────── */

interface SliderProps {
  label: string;
  valeur: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  legende: [string, string];
  aide?: string;
}

function Slider({ label, valeur, min, max, step, value, onChange, legende, aide }: SliderProps) {
  return (
    <div>
      <div className="flex justify-between items-baseline gap-4 mb-1">
        <label className="text-sm font-bold">{label}</label>
        <span className="fs-display fs-num text-[#6C3CE1] text-lg whitespace-nowrap">{valeur}</span>
      </div>
      {aide && <p className="text-xs text-[#16113A]/50 mb-2">{aide}</p>}
      <input
        type="range" className="fs-range mt-2"
        min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
      />
      <div className="flex justify-between text-xs text-[#16113A]/40 mt-1.5">
        <span>{legende[0]}</span>
        <span>{legende[1]}</span>
      </div>
    </div>
  );
}

interface ChoixProps {
  label: string;
  options: { id: string; label: string; pct: number }[];
  value: string;
  onChange: (id: string) => void;
}

function Choix({ label, options, value, onChange }: ChoixProps) {
  return (
    <div>
      <p className="text-sm font-bold mb-3">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.id}
            onClick={() => onChange(o.id)}
            aria-pressed={value === o.id}
            className={`fs-tab text-sm px-4 py-2 rounded-xl border transition-colors ${
              value === o.id
                ? "bg-[#EDE8FC] border-[#6C3CE1] text-[#6C3CE1] font-bold"
                : "bg-white border-[#EDE8FC] text-[#16113A]/60 hover:border-[#6C3CE1]/40"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

interface LigneProps {
  titre: string;
  valeur: string;
  detail: string;
}

function Ligne({ titre, valeur, detail }: LigneProps) {
  return (
    <div className="flex justify-between items-start gap-4 border-b border-white/10 pb-3">
      <div>
        <p className="text-sm text-white/80">{titre}</p>
        <p className="text-xs text-white/40 mt-0.5">{detail}</p>
      </div>
      <p className="fs-display fs-num text-lg whitespace-nowrap">{valeur}</p>
    </div>
  );
}
