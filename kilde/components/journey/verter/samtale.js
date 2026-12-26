// Samtalen med vertene: hvem som snakker, lyden, teksten som vises, og mikrofonen. Stemmene er tatt
// opp på forhånd (public/verter/lyd), og svarene velges i svar.mjs. Ingenting starter før et klikk.
import { useSyncExternalStore } from "react"
import { BLI_MED, ROMTEKST, SVAR, VELKOMST, VERTER, vertFor } from "@/data/verter.mjs"
import { asset } from "../asset"
import { hvor, gaTil } from "../kontor/besok"
import { stirScene } from "../store"
import { finnSvar } from "./svar.mjs"

const start0 = { aktiv: false, vert: "sara", tekst: "", snakker: false, lytter: false, hort: "", feil: "", lenke: false, dempet: false }
let na = start0
const folgere = new Set()
const sett = (nytt) => {
  na = { ...na, ...nytt }
  folgere.forEach((si) => si())
  stirScene()
}
const folg = (si) => (folgere.add(si), () => folgere.delete(si))
export const samtale = () => na
export const useSamtale = () => useSyncExternalStore(folg, samtale, () => start0)

let munner = null
const hentMunner = () => (munner ||= fetch(asset("/verter/lyd/munn.json")).then((svar) => svar.json()).catch(() => ((munner = null), {})))
let lyd = null
let klipp = null // { munn, setninger, etter }
let nr = 0
let modus = "b"
export const settModus = (ny) => {
  modus = ny
}

// Hvor langt lyden er kommet, og munnen som hører til (Vert.js spør for hvert bilde).
export function munnNa(vert) {
  if (!na.snakker || na.vert !== vert || !klipp?.munn || !lyd) return null
  const at = lyd.currentTime * 25
  const i = Math.floor(at)
  const { v, a } = klipp.munn
  if (i >= v.length) return null
  return { form: v.charCodeAt(i) - 65, neste: v.charCodeAt(Math.min(i + 1, v.length - 1)) - 65, del: at - i, styrke: (+a[i] + (+(a[i + 1] || 0) - +a[i]) * (at - i)) / 9 }
}

function stopp() {
  nr += 1
  clearTimeout(venter)
  if (lyd) lyd.pause()
  klipp = null
}
let venter = 0
const setning = () => {
  if (!klipp) return
  const { s = [0] } = klipp.munn || {}
  let i = 0
  while (i + 1 < s.length && i + 1 < klipp.setninger.length && lyd.currentTime >= s[i + 1] - 0.08) i += 1
  if (klipp.setninger[i] !== na.tekst) sett({ tekst: klipp.setninger[i] })
}

async function si(navn, vert, tekst, { etter = null, lenke = false } = {}) {
  stopp()
  const denne = nr
  const setninger = tekst.split(/(?<=[.!?])\s+/)
  sett({ vert, tekst: setninger[0], snakker: false, hort: na.hort, feil: "", lenke })
  const slutt = () => {
    if (denne !== nr) return
    klipp = null
    sett({ snakker: false, tekst: setninger.length > 1 ? tekst : setninger[0] })
    etter?.()
  }
  const munn = (await hentMunner())[navn]
  if (denne !== nr) return
  if (na.dempet || !munn) {
    // Uten lyd står hele teksten, så lenge det tar å lese den.
    sett({ tekst })
    venter = setTimeout(slutt, etter ? 1400 + tekst.length * 45 : 0)
    return
  }
  klipp = { munn, setninger }
  lyd.src = asset(`/verter/lyd/${navn}.mp3`)
  lyd.onended = slutt
  lyd.onerror = () => {
    if (denne !== nr) return
    sett({ tekst })
    slutt()
  }
  lyd.ontimeupdate = setning
  try {
    await lyd.play()
    if (denne === nr) sett({ snakker: true })
  } catch (feil) {
    if (denne !== nr || feil?.name === "AbortError") return
    klipp = null
    sett({ tekst, snakker: false })
  }
}

export function begynn() {
  lyd ||= new Audio()
  lyd.preload = "auto"
  sett({ aktiv: true })
  const her = hvor()
  if (her) return fortell(her)
  const [vert, tekst] = VELKOMST[0]
  si("velkommen-0", vert, tekst)
}
export function avslutt() {
  stopp()
  taleSlutt()
  sett({ ...start0, dempet: na.dempet })
}
export function demp() {
  const dempet = !na.dempet
  if (dempet) {
    const tekst = klipp ? klipp.setninger.join(" ") : na.tekst
    stopp()
    sett({ dempet, snakker: false, tekst })
  } else sett({ dempet })
}

// Verten i rommet forteller om det. Kalles når den besøkende er kommet fram.
export function fortell(rom) {
  if (!na.aktiv) return
  const vert = vertFor(rom)
  si(`rom-${rom}-${modus}`, vert, ROMTEKST[rom][modus], { etter: ettersvar })
}
// Går den besøkende videre, tier verten. Tar verten den besøkende med, fortsetter samtalen i rommet.
let folger = false
export function gikk() {
  if (!na.aktiv) return
  stopp()
  if (!folger) taleSlutt()
  folger = false
  const rom = hvor()
  sett({ snakker: false, tekst: rom ? "Kom inn!" : "", hort: "", lenke: false, vert: rom ? vertFor(rom) : na.vert })
}

export function spor(tekst) {
  const sporsmal = tekst.trim()
  if (!sporsmal) return
  lyd ||= new Audio()
  sett({ aktiv: true, hort: sporsmal, feil: "" })
  const { id, rom } = finnSvar(sporsmal)
  const her = hvor()
  if (rom && rom !== her) {
    const vert = vertFor(rom)
    return si(`blimed-${vert}`, vert, BLI_MED, { etter: () => ((folger = true), gaTil(rom)) })
  }
  if (rom) return fortell(rom)
  svar(id)
}
export function svar(id) {
  const funnet = SVAR.find((ett) => ett.id === id)
  const vert = hvor() ? vertFor(hvor()) : VERTER[na.vert] ? na.vert : "sara"
  const hvem = funnet.a ? "a" : modus
  si(`${id}-${hvem}-${vert}`, vert, funnet[hvem], { etter: ettersvar, lenke: Boolean(funnet.lenke) || id === "uforstatt" })
}

// Mikrofonen. Nettleseren gjør talen om til tekst selv, og bare Chrome, Edge og Safari kan det.
const Tale = () => (typeof window === "undefined" ? null : window.SpeechRecognition || window.webkitSpeechRecognition)
export const kanLytte = () => Boolean(Tale())
let ore = null
let samtaler = false // den besøkende snakker: mikrofonen åpnes igjen etter hvert svar
function ettersvar() {
  if (samtaler && na.aktiv) lytt()
}
function taleSlutt() {
  samtaler = false
  const gammel = ore
  ore = null
  gammel?.abort()
  if (na.lytter) sett({ lytter: false })
}
export function sluttALytte() {
  taleSlutt()
}
export function lytt() {
  const Lager = Tale()
  if (!Lager) return
  lyd ||= new Audio()
  stopp()
  ore?.abort()
  const denne = (ore = new Lager())
  samtaler = true
  denne.lang = "nb-NO"
  denne.interimResults = true
  denne.maxAlternatives = 1
  let sagt = ""
  denne.onresult = (hendelse) => {
    if (ore !== denne) return
    sagt = [...hendelse.results].map((ett) => ett[0].transcript).join(" ")
    sett({ hort: sagt })
  }
  denne.onerror = ({ error }) => {
    if (ore !== denne) return
    if (error === "not-allowed" || error === "service-not-allowed" || error === "audio-capture") {
      samtaler = false
      sett({ feil: "Vi får ikke brukt mikrofonen. Skriv spørsmålet i stedet." })
    } else if (error === "network" || error === "language-not-supported") {
      samtaler = false
      sett({ feil: "Nettleseren klarte ikke å høre deg. Skriv spørsmålet i stedet." })
    }
  }
  denne.onend = () => {
    if (ore !== denne) return
    ore = null
    sett({ lytter: false })
    if (sagt.trim()) spor(sagt)
    else samtaler = false
  }
  try {
    denne.start()
    sett({ aktiv: true, lytter: true, snakker: false, hort: "", feil: "", lenke: false })
  } catch {
    ore = null
    sett({ lytter: false })
  }
}
