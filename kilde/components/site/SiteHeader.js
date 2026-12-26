"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"
import Mark from "@/components/brand/Mark"
import { LENKER } from "@/data/site"
import { settModus, useModus } from "./modus"

export default function SiteHeader() {
  const forsiden = usePathname() === "/"
  const modus = useModus()

  // Lenker i teksten kan bytte modus (data-mode-to) eller fylle ut skjemaet (data-gjelder).
  useEffect(() => {
    const klikk = (event) => {
      // Undersidene har vanlige lenker mellom sidene.
      const bytt = forsiden && event.target.closest?.("[data-mode-to]")
      if (bytt && bytt.tagName === "A") {
        event.preventDefault()
        settModus(bytt.dataset.modeTo)
        window.scrollTo({ top: 0, behavior: "instant" })
        return
      }
      const gjelder = event.target.closest?.("[data-gjelder]")
      const felt = document.getElementById("fg")
      if (gjelder && felt) felt.value = gjelder.dataset.gjelder
      // «Se priser for bedrifter» fra entreprenørsiden.
      const til = forsiden && event.target.closest?.('a[href="/#hjelp"]')
      if (til) {
        event.preventDefault()
        settModus("bedrift")
        requestAnimationFrame(() => document.getElementById("hjelp")?.scrollIntoView())
      }
    }
    document.addEventListener("click", klikk)
    return () => document.removeEventListener("click", klikk)
  }, [forsiden])

  // Over skrivebordet er linjen gjennomsiktig, over innholdet er den lys.
  useEffect(() => {
    const innhold = document.getElementById("innhold")
    if (!innhold) return undefined
    const side = document.documentElement
    const se = () => {
      const topp = innhold.getBoundingClientRect().top
      side.toggleAttribute("data-over-innhold", topp < 60)
      side.toggleAttribute("data-dekket", topp <= 0) // scenen er helt skjult og hviler
    }
    se()
    window.addEventListener("scroll", se, { passive: true })
    window.addEventListener("resize", se, { passive: true })
    return () => {
      window.removeEventListener("scroll", se)
      window.removeEventListener("resize", se)
    }
  }, [])

  const knapp = (id, navn) => (
    <button type="button" aria-pressed={modus === id} onClick={() => { if (!forsiden) return window.location.assign(id === "grunder" ? "/grundere" : "/"); settModus(id); if (!document.documentElement.hasAttribute("data-rom")) window.scrollTo({ top: 0 }) }}>{navn}</button>
  )
  return (
    <header className="site-header">
      <div className="nav-shell">
        <a href="/" className="wordmark"><Mark className="wordmark__mark" /><span>Brody</span></a>
        <div className="seg" role="group" aria-label="Velg hvem siden er for">{knapp("bedrift", "Bedrift")}{knapp("grunder", "Entreprenør")}</div>
        {["bedrift", "grunder"].map((id) => (
          <nav key={id} className={`desktop-nav for-${id[0]}`} aria-label="Hovedmeny">
            {LENKER[id].map(([href, navn]) => <a key={href} href={forsiden || id === "grunder" ? href : `/${href}`}>{navn}</a>)}
          </nav>
        ))}
        <a className="btn g for-b" href="#bestill">Bestill<span>&nbsp;gratis kurs</span></a>
        <a className="btn g for-g" href="#g-bestill">Bestill<span>&nbsp;gratis kurs</span></a>
      </div>
    </header>
  )
}
