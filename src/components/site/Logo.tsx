export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="0" y="0" width="12" height="12" rx="3" fill="#6C3CE1" />
        <rect x="16" y="0" width="12" height="12" rx="3" fill="#6C3CE1" />
        <rect x="0" y="16" width="12" height="12" rx="3" fill="#6C3CE1" />
        <rect x="16" y="16" width="12" height="12" rx="3" fill="#2ECC8A" />
      </svg>
      <span className="font-titre text-[20px] font-semibold tracking-[-0.02em] text-encre">firmsup</span>
    </span>
  )
}

// Le symbole seul (quatre carrés), pour les fonds sombres
export function Marque({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect x="0" y="0" width="12" height="12" rx="3" fill="#8C66F2" />
      <rect x="16" y="0" width="12" height="12" rx="3" fill="#8C66F2" />
      <rect x="0" y="16" width="12" height="12" rx="3" fill="#8C66F2" />
      <rect x="16" y="16" width="12" height="12" rx="3" fill="#2ECC8A" />
    </svg>
  )
}
