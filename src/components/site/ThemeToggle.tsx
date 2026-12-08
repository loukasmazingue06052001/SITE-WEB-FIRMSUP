"use client"

import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  // Vrai seulement côté navigateur : évite un écart entre le rendu serveur et le thème choisi
  const pret = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )

  const sombre = pret && resolvedTheme === "dark"
  return (
    <button
      type="button"
      onClick={() => setTheme(sombre ? "light" : "dark")}
      aria-label={sombre ? "Passer au thème clair" : "Passer au thème sombre"}
      title={sombre ? "Thème clair" : "Thème sombre"}
      className="inline-flex size-10 items-center justify-center rounded-[10px] border border-trait text-doux transition-colors hover:border-accent hover:text-encre"
    >
      {pret ? sombre ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" /> : <span className="size-[18px]" />}
    </button>
  )
}
