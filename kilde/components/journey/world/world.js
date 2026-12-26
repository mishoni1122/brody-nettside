// Brodys kontor. Rommene, møblene og lyset på dem er laget i Blender (verktoy/kontor) og ligger ferdig i
// public/kontor; kontor/Bygg.js henter dem og kontor/Kontor.js setter dem i scenen. Motoren tegner
// derfor ingen sol, skygger eller overflater her, bare speilingen i gulvet og det ferdige bildet.
import { createBuilder } from "./build.js"

// Grunnen under gulvet, som ingen ser.
const b = createBuilder({ edge: 0 })
b.box(18, 0.2, 24, { at: [0.6, -0.5, 4], color: "#15171b", rough: 1 })

export const BUILT = b.geometry()
export const EVERYTHING = 100
export const TERRAIN = null
export const SCATTER = []
export const WATER = []
export const ASSETS = []
export const AIR = []
export const LAMPS = []
export const MIRROR = { y: 0, strength: 1, scale: 0.5, reach: 0.02 }
export const SETTING = {
  sun: 0, ambient: 0, fog: 0, shadow: [13, 13], sunAt: 40, near: 0.05, shade: 0, bounce: 0, rim: 0, mist: 0, sunHaze: 0,
  picture: { exposure: 1.5, contrast: 1.12, colour: 1.0, bloom: 0.3, corners: 0, vignette: 0.12 },
}
