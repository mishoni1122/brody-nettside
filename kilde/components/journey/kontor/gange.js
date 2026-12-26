// Øyet i kontoret. Det følger rullingen fra sted til sted (rull.js), eller går rett til et rom når
// noen trykker på en dør. Selve veien står i rute.js.
import { getRide, stirShadows } from "../store"
import { DRA, HOPP, erI } from "./besok"
import { HUB, HUB_TALL, stand } from "./plan"
import { HVILE, REKKE, RULL, SISTE } from "./rull"
import { paRuta, rundt, rute } from "./rute"

const FART = 0.45 // steder i sekundet, når rullingen er like foran
const tur = { share: 1, time: 1, vei: null, id: null }
const rull = { s: 0, fra: 0, way: 0, hvile: true }
let sett = 0 // det siste trykket som er tatt med
const last = { pos: HUB.pos, look: HUB.look, fov: HUB.fov }

export const paVei = () => tur.share < 1 || !rull.hvile
export const her = () => last.pos
// Om øyet er i hallen eller på vei dit, og ikke bare krysser den mellom to rom.
export const iHallen = () => (tur.share < 1 ? tur.id === null : rull.fra === 0)
// Om døra til et rom skal stå åpen for den som er på vei gjennom den.
export const gjennom = (id) => {
  if (tur.share < 1) return tur.id === id || rundt(last.pos) === id
  return !rull.hvile && ((REKKE[rull.fra] === id && rull.way < 0.6) || (REKKE[rull.fra + 1] === id && rull.way > 0.45))
}

const ease = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2)
const myk = (x) => x * x * (3 - 2 * x)
const stedet = (id, tall) => (id ? stand(id, tall) : tall ? HUB_TALL : HUB)
const veier = new Map()
const veiFra = (nr, tall) => {
  const navn = nr + (tall ? "h" : "b")
  if (!veier.has(navn)) veier.set(navn, rute(stedet(REKKE[nr], tall), REKKE[nr + 1], null, tall))
  return veier.get(navn)
}

function start(id, tall, trykk) {
  tur.vei = rute({ pos: last.pos.slice(), look: last.look.slice(), fov: last.fov }, id, stedet(null, tall), tall)
  tur.id = id
  tur.trykk = trykk
  tur.share = 0
  tur.time = Math.min(3.4, 1.1 + tur.vei.pos.getLength() * 0.14)
  rull.s = Math.max(0, REKKE.indexOf(id))
}

// Scenen spør for hvert bilde (journey.eye): skriver hvor øyet er og hva det ser på, gir vinkelen.
export function eye(pos, look, fov, tall, delta) {
  const { still } = getRide()
  const dt = Math.min(delta, 0.05)
  const { mal, forbi } = RULL
  if (sett !== HOPP.nr) {
    sett = HOPP.nr
    if (still) rull.s = Math.max(0, REKKE.indexOf(HOPP.id))
    else start(HOPP.id, tall, true)
  } else if (tur.share === 1 && !forbi) {
    if (still) rull.s = Math.round(mal)
    // Langt unna (en lenke eller rullefeltet) går det rett dit, uten innom hvert rom.
    else if (Math.abs(mal - rull.s) > 1.7) start(REKKE[Math.round(mal)], tall, false)
    else {
      const bak = mal - rull.s
      const steg = Math.min(Math.abs(bak) * (1 - Math.exp(-dt * 7)), FART * (1 + bak * bak) * dt)
      rull.s = Math.abs(bak) < 1e-4 ? mal : rull.s + Math.sign(bak) * steg
      if (bak) stirShadows()
    }
  }
  let wide
  if (tur.share < 1) {
    tur.share = Math.min(1, tur.share + dt / tur.time)
    wide = paRuta(tur.vei, ease(tur.share), pos, look)
    stirShadows()
    rull.hvile = true
    // Etter et trykk vet siden straks hvor turen går. Etter rulling kommer panelet når øyet er framme.
    erI(forbi || !(tur.trykk || tur.share > 0.75) ? null : tur.id)
  } else {
    rull.fra = Math.min(SISTE - 1, Math.floor(rull.s))
    const del = rull.s - rull.fra
    const way = myk(Math.min(1, Math.max(0, (del - HVILE) / (1 - 2 * HVILE))))
    wide = paRuta(veiFra(rull.fra, tall), way, pos, look)
    rull.way = way
    rull.hvile = (way < 0.001 || way > 0.999) && !forbi
    erI(forbi || (way > 0.04 && way < 0.96) ? null : REKKE[rull.fra + (way < 0.5 ? 0 : 1)])
  }
  // Å se seg rundt i hallen, ved å dra sidelengs på en telefon.
  if (rull.s > HVILE) DRA.mal = 0
  const left = DRA.mal - DRA.na
  if (Math.abs(left) > 1e-4) {
    DRA.na += still ? left : left * (1 - Math.exp(-delta * 9))
    stirShadows()
  }
  if (DRA.na) {
    const [x, z] = [look[0] - pos[0], look[2] - pos[2]]
    look[0] = pos[0] + x * Math.cos(DRA.na) - z * Math.sin(DRA.na)
    look[2] = pos[2] + x * Math.sin(DRA.na) + z * Math.cos(DRA.na)
  }
  last.pos = pos.slice()
  last.look = look.slice()
  last.fov = wide
  return wide
}
