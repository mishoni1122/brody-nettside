"use client"

import { useSyncExternalStore } from "react"
import { site, siteG } from "@/data/site"

// Hvem siden er for, "bedrift" eller "grunder". Den står på <html data-mode>, og stilarket viser
// teksten som gjelder. Begge versjonene ligger i siden, så søkemotorer leser alt.
const lyttere = new Set()
const les = () => document.documentElement.dataset.mode || "bedrift"

export function settModus(modus) {
  document.documentElement.dataset.mode = modus
  const tekst = modus === "grunder" ? siteG : site
  document.title = tekst.title
  document.querySelector("meta[name=description]")?.setAttribute("content", tekst.description)
  const url = new URL(window.location.href)
  if (modus === "grunder") url.searchParams.set("for", "entreprenor")
  else url.searchParams.delete("for")
  url.hash = ""
  window.history.replaceState(window.history.state, "", url)
  lyttere.forEach((si) => si())
  window.dispatchEvent(new Event("resize")) // turen måler teksten på nytt
}

export const useModus = () =>
  useSyncExternalStore((si) => (lyttere.add(si), () => lyttere.delete(si)), les, () => "bedrift")
