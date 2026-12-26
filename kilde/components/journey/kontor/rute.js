// Veien gjennom kontoret: myke kurver fra der øyet er, ut av rommet, over hallen og inn neste dør.
import * as THREE from "three"
import { ROOMS, stand } from "./plan.js"

const HALL = [0.4, 1.95, 6.2] // midt i hallen, på vei fra et rom til et annet

// Et punkt i et roms eget mål: sidelengs, og hvor langt foran døra (under null er inne).
const iRom = (id, [x, , z]) => {
  const { at, turn } = ROOMS[id]
  const [dx, dz] = [x - at[0], z - at[1]]
  return [dx * Math.cos(turn) - dz * Math.sin(turn), dx * Math.sin(turn) + dz * Math.cos(turn)]
}
// Rommet et punkt er inne i, eller rett utenfor døra til.
export const rundt = (pos) =>
  Object.keys(ROOMS).find((id) => {
    const [x, z] = iRom(id, pos)
    return Math.abs(x) < ROOMS[id].wide / 2 && z < 1.2 && z > -ROOMS[id].deep
  }) || null

const kurve = (points) => new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)), false, "centripetal")

// `fra` er { pos, look, fov }, `id` er rommet det går til (null er hallen, som står i `hub`).
export function rute(fra, id, hub, tall) {
  const ut = rundt(fra.pos)
  const goal = id ? stand(id, tall) : hub
  const points = [fra]
  if (ut && ut !== id) points.push(stand(ut, tall).front)
  if (ut && ut !== id && ROOMS[id]) {
    const [a, c] = [stand(ut, tall).front, stand(id, tall).front]
    points.push({ pos: HALL.map((value, axis) => value * 0.5 + (a.pos[axis] + c.pos[axis]) * 0.25), look: a.look.map((value, axis) => (value + c.look[axis]) / 2) })
  }
  if (goal.front) points.push(goal.front)
  points.push(goal)
  // To punkter på samme sted gir kurven ingen retning der.
  const list = points.filter((point, at) => !at || Math.hypot(...point.pos.map((value, axis) => value - points[at - 1].pos[axis])) > 0.05)
  if (list.length < 2) list.push({ pos: goal.pos.map((value) => value + 0.001), look: goal.look })
  return { pos: kurve(list.map(({ pos }) => pos)), look: kurve(list.map(({ look }) => look)), fov: [fra.fov, goal.fov] }
}

const spot = new THREE.Vector3()
// Skriver hvor øyet er på ruta (0 til 1) og hva det ser på. Blikket er litt foran føttene.
export function paRuta(tur, way, pos, look) {
  const u = tur.pos.getUtoTmapping(way)
  tur.pos.getPoint(u, spot).toArray(pos)
  tur.look.getPoint(Math.min(1, u * 1.12), spot).toArray(look)
  return tur.fov[0] + (tur.fov[1] - tur.fov[0]) * way
}
