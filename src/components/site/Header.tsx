"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { ChevronDown, Menu, X } from "lucide-react"
import { ASSISTANTS } from "@/content/assistants"
import { Logo } from "./Logo"
import { ThemeToggle } from "./ThemeToggle"
import { Bouton } from "./Bouton"

const LIENS = [
  { label: "Par poste", href: "/postes" },
  { label: "Le logiciel", href: "/cockpit" },
  { label: "Tarifs", href: "/tarifs" },
]

export function Header() {
  const pathname = usePathname()
  const [menuAssistants, setMenuAssistants] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [defile, setDefile] = useState(false)
  const zone = useRef<HTMLLIElement>(null)

  // Ferme les menus au changement de page
  const [pageVue, setPageVue] = useState(pathname)
  if (pageVue !== pathname) {
    setPageVue(pathname)
    setMenuAssistants(false)
    setMobile(false)
  }

  useEffect(() => {
    const surDefilement = () => setDefile(window.scrollY > 8)
    surDefilement()
    window.addEventListener("scroll", surDefilement, { passive: true })
    return () => window.removeEventListener("scroll", surDefilement)
  }, [])

  useEffect(() => {
    if (!menuAssistants) return
    const clic = (e: MouseEvent) => {
      if (zone.current && !zone.current.contains(e.target as Node)) setMenuAssistants(false)
    }
    const echap = (e: KeyboardEvent) => e.key === "Escape" && setMenuAssistants(false)
    document.addEventListener("mousedown", clic)
    document.addEventListener("keydown", echap)
    return () => {
      document.removeEventListener("mousedown", clic)
      document.removeEventListener("keydown", echap)
    }
  }, [menuAssistants])

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : ""
  }, [mobile])

  const actif = (href: string) => pathname === href || pathname.startsWith(href + "/")

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color] duration-200 ${
        defile || mobile ? "border-b border-trait bg-fond/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Navigation principale" className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-5 md:px-8">
        <Link href="/" aria-label="Firms'up, accueil">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          <li className="relative" ref={zone}>
            <button
              type="button"
              aria-expanded={menuAssistants}
              aria-controls="menu-assistants"
              onClick={() => setMenuAssistants((v) => !v)}
              className={`inline-flex h-10 items-center gap-1.5 rounded-lg px-4 text-[15px] font-medium transition-colors hover:text-encre ${
                actif("/assistants") ? "text-encre" : "text-doux"
              }`}
            >
              Nos assistants
              <ChevronDown className={`size-4 transition-transform ${menuAssistants ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            {menuAssistants && (
              <div
                id="menu-assistants"
                className="ombre absolute left-1/2 top-[calc(100%+10px)] w-[640px] -translate-x-1/2 rounded-2xl border border-trait bg-surface p-3"
              >
                <div className="grid grid-cols-2 gap-1">
                  {ASSISTANTS.map((a) => (
                    <Link
                      key={a.slug}
                      href={`/assistants/${a.slug}`}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-surface-2"
                    >
                      <Image src={`/assistants/${a.slug}.webp`} alt="" width={36} height={36} className="rounded-full" />
                      <span className="leading-tight">
                        <span className="block text-[15px] font-semibold text-encre">{a.prenom}</span>
                        <span className="block text-[13px] text-doux">{a.poste}</span>
                      </span>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/assistants"
                  className="mt-2 flex items-center justify-between rounded-xl bg-surface-2 px-4 py-3 text-[14px] font-semibold text-accent-encre"
                >
                  Voir toute l&apos;équipe et son fonctionnement
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            )}
          </li>
          {LIENS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={actif(l.href) ? "page" : undefined}
                className={`inline-flex h-10 items-center rounded-lg px-4 text-[15px] font-medium transition-colors hover:text-encre ${
                  actif(l.href) ? "text-encre" : "text-doux"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Bouton href="/diagnostic" className="!h-10 whitespace-nowrap !px-5 text-[14px] max-md:!hidden">
            Réserver un diagnostic
          </Bouton>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-[10px] border border-trait text-encre lg:hidden"
            aria-label={mobile ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobile}
            onClick={() => setMobile((v) => !v)}
          >
            {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {mobile && (
        <div className="h-[calc(100dvh-72px)] overflow-y-auto bg-fond px-5 pb-10 lg:hidden">
          <p className="mb-3 mt-5 text-[14px] font-semibold text-doux">Nos assistants</p>
          <div className="grid grid-cols-2 gap-2">
            {ASSISTANTS.map((a) => (
              <Link key={a.slug} href={`/assistants/${a.slug}`} className="flex items-center gap-2.5 rounded-xl border border-trait bg-surface p-2.5">
                <Image src={`/assistants/${a.slug}.webp`} alt="" width={32} height={32} className="rounded-full" />
                <span className="leading-tight">
                  <span className="block text-[14px] font-semibold">{a.prenom}</span>
                  <span className="block text-[12px] text-doux">{a.poste}</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-6 flex flex-col border-t border-trait">
            {[{ label: "Toute l'équipe", href: "/assistants" }, ...LIENS].map((l) => (
              <Link key={l.href} href={l.href} className="border-b border-trait py-4 font-titre text-[22px] font-semibold">
                {l.label}
              </Link>
            ))}
          </div>
          <Bouton href="/diagnostic" fleche className="mt-8 w-full">
            Réserver un diagnostic
          </Bouton>
        </div>
      )}
    </header>
  )
}
