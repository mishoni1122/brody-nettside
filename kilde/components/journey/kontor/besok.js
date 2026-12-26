// Hvor i kontoret den besøkende er. `null` er hallen, ellers rommets id fra data/kontor.js.
import { useSyncExternalStore } from "react"
import { stirScene } from "../store"
import { rullTil } from "./rull"

let her = null
const lyttere = new Set()
export const hvor = () => her
// Øyet er kommet fram ved å rulle (gange.js).
export function erI(id) {
  if (id === her) return
  her = id
  lyttere.forEach((si) => si())
  stirScene()
}
// Et trykk på en dør, en lenke eller en vert tar den besøkende rett dit, og siden følger med.
export const HOPP = { nr: 0, id: null }
export function gaTil(id) {
  HOPP.nr += 1
  HOPP.id = id
  rullTil(id)
  erI(id)
}
const folg = (si) => (lyttere.add(si), () => lyttere.delete(si))
export const useBesok = () => useSyncExternalStore(folg, hvor, () => null)

// Flatene man kan trykke på er vanlige knapper, og scenen legger dem over dørene i bildet.
export const FLATE = new Map()
// Den som holder over en dør, får den på gløtt.
export const PEKER = { id: null }
// På telefon kan man se seg rundt ved å dra sidelengs (radianer).
export const DRA = { mal: 0, na: 0 }
