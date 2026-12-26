// Rullingen gjennom kontoret: hallen og hvert rom har sitt sted på siden, i rekkefølgen fra data/kontor.js.
// Ruller man videre, går øyet ut av rommet og inn i det neste. Trykker man på en dør, går det rett dit.
import { ROM } from "@/data/kontor"
import { getRide, stirScene } from "../store"
import { rendererMode } from "../renderer"
import { erI } from "./besok"

export const REKKE = [null, ...ROM.map(({ id }) => id)]
export const SISTE = REKKE.length - 1
export const HVILE = 0.2 // så stor del av veien mellom to steder står man stille i hver ende

// `mal` er hvor siden står (0 er hallen, 1 det første rommet), `forbi` at innholdet under har tatt over.
export const RULL = { mal: 0, forbi: false }

// Hvor langt siden rulles fra første til siste sted, i piksler. Null der 3D ikke kan tegnes.
function lengde() {
  const del = document.querySelector(".journey-beat--opening")
  return del ? Math.max(0, del.offsetHeight - window.innerHeight) : 0
}
let flatt = null // uten 3D er kontoret ett bilde, og siden står stille
export function rullTil(id) {
  flatt ??= rendererMode() === "html"
  if (flatt || getRide().flat) return window.scrollTo({ top: 0, behavior: "instant" })
  const lang = lengde()
  window.scrollTo({ top: (lang * Math.max(0, REKKE.indexOf(id))) / SISTE, behavior: "instant" })
  les()
}
function les() {
  const lang = lengde()
  RULL.mal = lang > 1 ? Math.min(SISTE, Math.max(0, (window.scrollY / lang) * SISTE)) : 0
  RULL.forbi = window.scrollY > lang + window.innerHeight * 0.12
  // Under innholdet hviler scenen, så her må det sies fra at den besøkende har gått ut.
  if (RULL.forbi && !getRide().flat) erI(null)
  stirScene()
}

// Følger rullingen. Slipper man midt mellom to rom, går turen videre dit man var på vei.
export function folgRullingen() {
  let sist = window.scrollY
  let vei = 1
  let finger = false
  let igjen = 0
  const landing = () => {
    const lang = lengde()
    if (finger || lang < 2 || RULL.forbi || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const del = RULL.mal % 1
    if (del < HVILE || del > 1 - HVILE) return
    window.scrollTo({ top: (lang * (vei > 0 ? Math.ceil(RULL.mal) : Math.floor(RULL.mal))) / SISTE, behavior: "smooth" })
  }
  const rull = () => {
    if (window.scrollY !== sist) vei = Math.sign(window.scrollY - sist)
    sist = window.scrollY
    les()
    clearTimeout(igjen)
    igjen = setTimeout(landing, 260)
  }
  const ned = () => (finger = true)
  const opp = (event) => {
    finger = event.touches.length > 0
    clearTimeout(igjen)
    igjen = setTimeout(landing, 260)
  }
  les()
  window.addEventListener("scroll", rull, { passive: true })
  window.addEventListener("resize", les, { passive: true })
  window.addEventListener("touchstart", ned, { passive: true })
  window.addEventListener("touchend", opp, { passive: true })
  window.addEventListener("touchcancel", opp, { passive: true })
  return () => {
    clearTimeout(igjen)
    window.removeEventListener("scroll", rull)
    window.removeEventListener("resize", les)
    window.removeEventListener("touchstart", ned)
    window.removeEventListener("touchend", opp)
    window.removeEventListener("touchcancel", opp)
  }
}
