// Hvor i kontoret den besøkende er. `null` er hallen, ellers rommets id fra data/kontor.js.
import { useSyncExternalStore } from "react"
import { stirScene } from "../store"

let her = null
const lyttere = new Set()
export const hvor = () => her
export function gaTil(id) {
  if (id === her) return
  her = id
  lyttere.forEach((si) => si())
  stirScene()
}
const folg = (si) => (lyttere.add(si), () => lyttere.delete(si))
export const useBesok = () => useSyncExternalStore(folg, hvor, () => null)

// Skiltene er vanlige knapper, og scenen flytter dem dit dørene er i bildet.
export const SKILT = new Map()
export const FLATE = new Map()
// Den som holder over en dør, får den på gløtt.
export const PEKER = { id: null }
// På telefon kan man se seg rundt ved å dra sidelengs (radianer).
export const DRA = { mal: 0, na: 0 }
