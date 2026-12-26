// Turen gjennom kontoret: når den besøkende velger en avdeling, går øyet fra der det er, fram til
// døra og inn. Ruta er en myk kurve gjennom noen få punkter, og tar to til tre sekunder.
import * as THREE from "three"
import { getRide, stirShadows } from "../store"
import { DRA, hvor } from "./besok"
import { ROOMS, stand } from "./plan"

const HALL = [0.4, 1.95, 6.2] // midt i hallen, på vei fra et rom til et annet
const tur = { id: null, tall: null, share: 1, time: 1, pos: null, look: null, fov: [47, 47], ute: true }
export const paVei = () => tur.share < 1

// Hvor langt et punkt er foran døra til et rom, i meter (under null er inne i rommet).
export function foran(id, [x, , z]) {
  const room = ROOMS[id]
  if (!room) return 9
  return (x - room.at[0]) * Math.sin(room.turn) + (z - room.at[1]) * Math.cos(room.turn)
}
const curve = (points) => new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)), false, "centripetal")
const ease = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2)
const spot = new THREE.Vector3()
const last = { pos: [0, 0, 0], look: [0, 0, 0], fov: 47, any: false }

function route(from, id, hub, tall) {
  const goal = id ? stand(id, tall) : hub
  const points = [{ pos: last.pos.slice(), look: last.look.slice() }]
  if (from && ROOMS[from] && foran(from, last.pos) < 1.2) points.push(stand(from, tall).front)
  if (from && id && ROOMS[from] && ROOMS[id]) {
    const [a, c] = [stand(from, tall).front, stand(id, tall).front]
    points.push({ pos: HALL.map((value, axis) => value * 0.5 + (a.pos[axis] + c.pos[axis]) * 0.25), look: a.look.map((value, axis) => (value + c.look[axis]) / 2) })
  }
  if (goal.front) points.push(goal.front)
  points.push(goal)
  // To punkter på samme sted gir kurven ingen retning der.
  const list = points.filter((point, at) => !at || Math.hypot(...point.pos.map((value, axis) => value - points[at - 1].pos[axis])) > 0.05)
  if (list.length < 2) list.push({ pos: goal.pos.map((value) => value + 0.001), look: goal.look })
  Object.assign(tur, { pos: curve(list.map(({ pos }) => pos)), look: curve(list.map(({ look }) => look)), fov: [last.fov, goal.fov], share: 0 })
  tur.time = Math.min(3.4, 1.1 + tur.pos.getLength() * 0.14)
}

// Scenen spør for hvert bilde (journey.eye): skriver hvor øyet er og hva det ser på, gir vinkelen.
export function eye(pos, look, fov, tall, delta) {
  const ride = getRide()
  const id = hvor()
  const hub = { pos: pos.slice(), look: look.slice(), fov }
  if (!last.any || tur.tall !== tall) Object.assign(tur, { tall, id, share: 1, from: null }), (last.any = true)
  else if (tur.id !== id) {
    route(tur.id, id, hub, tall)
    tur.from = tur.id
    tur.id = id
    if (ride.still) tur.share = 1
  }
  let wide = fov
  if (tur.share < 1) {
    tur.share = Math.min(1, tur.share + Math.min(delta, 0.05) / tur.time)
    const way = ease(tur.share)
    // Blikket er litt foran føttene, så man ser mot døra før man går.
    tur.pos.getPoint(way, spot).toArray(pos)
    tur.look.getPoint(Math.min(1, way * 1.12), spot).toArray(look)
    wide = tur.fov[0] + (tur.fov[1] - tur.fov[0]) * way
    stirShadows()
  } else if (id) {
    const goal = stand(id, tall)
    for (let axis = 0; axis < 3; axis++) (pos[axis] = goal.pos[axis]), (look[axis] = goal.look[axis])
    wide = goal.fov
  }
  // Å se seg rundt i hallen, ved å dra sidelengs på en telefon.
  if (id) DRA.mal = 0
  const left = DRA.mal - DRA.na
  if (Math.abs(left) > 1e-4) {
    DRA.na += ride.still ? left : left * (1 - Math.exp(-delta * 9))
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
export const her = () => last.pos
export const kommerFra = () => tur.from
