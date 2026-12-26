// Brodys kontor om dagen: en høy hall med hovedpulten og tilbudsskjermen midt på veggen, fire dører
// inn til hver sin avdeling, og et møterom bak glass. Målene står i kontor/plan.js. Dørene, glasset
// og alt som vises på skjermer og tavler tegnes av kontor/Kontor.js.
import * as THREE from "three"
import { createBuilder, seeded } from "./build.js"
import { grow, leaf } from "./flora.js"
import { DESK, DOOR, HIGH, LEFT, RIGHT, ROOMS, ROOM_HIGH, SCREEN, TAVLE } from "../kontor/plan.js"

const BLUE = "#1f4fd8"
const WALL = { color: "#eef0f2", is: "plaster", rough: 0.92, bump: 0.3 }
const OAK = { color: "#b98d62", is: "wood" }
const WALNUT = { color: "#7a5236", is: "wood" }
const FLOOR = { color: "#c9ab86", is: "planks", rough: 0.5, bump: 0.4 }
const WHITE = { color: "#f4f5f7", is: "painted", rough: 0.4 }
const BLACK = { color: "#1b1e24", is: "painted", rough: 0.5 }
const STEEL = { color: "#c3c8ce", is: "brushed" }
const FELT = { color: "#5d6a80", is: "twill" }

const b = createBuilder({ edge: 0.006 })
const random = seeded(11)
const TOP = 0.74

// ---------------------------------------------------------------- løst inventar
function chair(at, turn, color = FELT.color) {
  b.group({ at, turn }, () => {
    b.cushion(0.5, 0.1, 0.48, { at: [0, 0.42, 0], ...FELT, color, puff: 0.25 })
    b.cushion(0.46, 0.52, 0.09, { at: [0, 0.52, -0.24], turn: [-0.12, 0, 0], ...FELT, color, puff: 0.25 })
    b.cylinder(0.022, 0.022, 0.36, { at: [0, 0.08, 0], ...STEEL })
    for (let leg = 0; leg < 5; leg++) b.group({ turn: (leg / 5) * Math.PI * 2 }, () => {
      b.box(0.03, 0.025, 0.28, { at: [0, 0.06, 0.14], ...BLACK })
      b.ball(0.03, { at: [0, 0.03, 0.27], ...BLACK })
    })
  })
}
function table(at, turn, [wide, deep], top = OAK) {
  b.group({ at, turn }, () => {
    b.box(wide, 0.035, deep, { at: [0, TOP - 0.035, 0], ...top })
    for (const x of [-1, 1]) {
      for (const z of [-1, 1]) b.box(0.045, TOP - 0.035, 0.045, { at: [x * (wide / 2 - 0.06), 0, z * (deep / 2 - 0.06)], ...WHITE })
      b.box(0.03, 0.04, deep - 0.15, { at: [x * (wide / 2 - 0.06), TOP - 0.08, 0], ...WHITE })
    }
  })
}
// En skjerm på pulten, sett bakfra eller forfra. `lit` er fargen på bildet.
function monitor(at, turn, lit = "#dfe8ff") {
  b.group({ at, turn }, () => {
    b.round(0.11, 0.012, { ...STEEL })
    b.box(0.04, 0.2, 0.02, { at: [0, 0.01, -0.03], ...STEEL })
    b.box(0.62, 0.37, 0.025, { at: [0, 0.14, 0], ...BLACK })
    b.box(0.59, 0.34, 0.004, { at: [0, 0.155, 0.013], color: lit, glow: 0.55, edge: 0 })
    b.box(0.3, 0.02, 0.1, { at: [0, 0, 0.27], ...WHITE })
    b.box(0.045, 0.02, 0.07, { at: [0.24, 0, 0.27], ...WHITE })
  })
}
function plant(at, { high = 1.3, seed = 1, pot = "#e8eaee", leaves = 26, size = 0.42 } = {}) {
  const grown = seeded(seed * 97)
  b.group({ at }, () => {
    b.lathe([[0.0001, 0], [0.15, 0], [0.2, 0.36], [0.18, 0.36], [0.17, 0.32], [0.0001, 0.32]], { color: pot, is: "clay", rough: 0.6, sides: 28 })
    b.cylinder(0.168, 0.168, 0.005, { at: [0, 0.32, 0], color: "#3b2c20", is: "soil", sides: 28 })
    for (let stem = 0; stem < 3; stem++) {
      const way = stem * 2.1 + grown()
      b.tube([[0, 0.3, 0], [Math.cos(way) * 0.05, 0.3 + high * 0.4, Math.sin(way) * 0.05], [Math.cos(way) * 0.12, 0.25 + high * 0.85, Math.sin(way) * 0.12]], 0.014, { color: "#5a4632", rough: 0.8 })
    }
    for (let at = 0; at < leaves; at++) {
      const up = 0.32 + (at / leaves) * 0.68
      const way = at * 2.4 + grown() * 0.5
      grow(b, leaf({ length: size * (1.1 - up * 0.45), width: size * 0.36, color: at % 3 ? "#3f7046" : "#5c8f50", curl: 0.5 }), {
        at: [Math.cos(way) * 0.07, 0.25 + high * up * 0.9, Math.sin(way) * 0.07], turn: [-0.75 + grown() * 0.5, Math.PI / 2 - way, 0],
      })
    }
  })
}
// En hylle med permer eller bøker, `wide` bred, mot en vegg bak seg (egen -z).
function shelf(at, turn, { wide = 1, high = 2, rows = 5, tones = ["#1f4fd8", "#e9edf4", "#7aa2ff", "#0e1117", "#cbd5e6"], full = 0.85, thing = "perm" } = {}) {
  b.group({ at, turn }, () => {
    for (const x of [-1, 1]) b.box(0.025, high, 0.32, { at: [x * (wide / 2 - 0.0125), 0, 0], ...OAK })
    for (let row = 0; row <= rows; row++) b.box(wide - 0.05, 0.025, 0.31, { at: [0, (row / rows) * (high - 0.03), 0], ...OAK })
    b.box(wide - 0.05, high, 0.01, { at: [0, 0, -0.155], ...OAK })
    const tall = high / rows
    for (let row = 0; row < rows; row++) {
      let x = -wide / 2 + 0.05
      const end = wide / 2 - 0.08
      while (x < end) {
        const deep = thing === "perm" ? 0.065 : 0.025 + random() * 0.03
        if (random() < full) b.box(deep - 0.004, tall * (thing === "perm" ? 0.78 : 0.55 + random() * 0.25), 0.25, { at: [x + deep / 2, (row / rows) * (high - 0.03) + 0.025, 0.01], color: tones[Math.floor(random() * tones.length)], rough: 0.7, edge: 0.003 })
        x += deep
      }
    }
  })
}
const paper = (at, turn, color = "#ffffff") => b.box(0.21, 0.003, 0.297, { at, turn, color, is: "paper", edge: 0 })
const mug = (at, color = WHITE.color) => b.lathe([[0.0001, 0], [0.036, 0], [0.04, 0.09], [0.036, 0.09], [0.033, 0.01], [0.0001, 0.01]], { at, color, rough: 0.3, sides: 24 })

// ---------------------------------------------------------------- skallet
b.box(30, 0.6, 21, { at: [1, -0.6, 4], ...FLOOR, edge: 0 })
// Taket og sideveggene er doble, så sola ikke finner sprekken i hjørnene.
for (const [y, high] of [[HIGH, 0.12], [HIGH + 0.3, 0.4]]) b.box(17, high, 14.9, { at: [0.65, y, 6.9], color: "#f3f4f6", is: "plaster", rough: 0.95, edge: 0 })
b.box(0.2, HIGH, 11.4, { at: [LEFT.from[0] - 0.5, 0, 8.6], ...WALL, edge: 0 })
const door = (x, wide = DOOR.wide, head = DOOR.high) => ({ at: x - wide / 2, width: wide, head })

// Bakveggen: egen x fra venstre hjørne.
const back = LEFT.to[0]
// En vegg i ett stykke med dørene skåret ut, så ingen skjøt går opp fra hjørnene på en dør.
function wall(from, long, openings) {
  const points = [[from, 0]]
  for (const { at, width, head } of openings) points.push([at, 0], [at, head], [at + width, head], [at + width, 0])
  points.push([long, 0], [long, HIGH + 0.1], [from, HIGH + 0.1])
  b.add(new THREE.ExtrudeGeometry(new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.2, bevelEnabled: false }).translate(0, 0, -0.2), WALL)
}
wall(back - 0.1, RIGHT.from[0] + 0.1, [door(ROOMS.regnskap.at[0]), door(ROOMS.moterom.at[0], 2.9, 2.62)])
for (const [side, ids] of [[LEFT, ["kunder"]], [RIGHT, ["salg", "oppsett"]]]) {
  const long = Math.hypot(side.to[0] - side.from[0], side.to[1] - side.from[1])
  b.group({ at: [side.from[0], 0, side.from[1]], turn: side.turn }, () => {
    wall(-0.05, long + 0.05, ids.map((id) => door(Math.hypot(ROOMS[id].at[0] - side.from[0], ROOMS[id].at[1] - side.from[1]))))
  })
}
// Sideveggene, og vindusveggen bak den besøkende.
b.wall([LEFT.from[0] - 0.1, 14.2], [LEFT.from[0] - 0.1, LEFT.from[1] - 0.1], HIGH + 0.1, { thick: 0.2, ...WALL })
b.wall([RIGHT.to[0] + 0.1, RIGHT.to[1] - 0.1], [RIGHT.to[0] + 0.1, 14.2], HIGH + 0.1, { thick: 0.2, ...WALL })
const [west, east] = [LEFT.from[0] - 0.2, RIGHT.to[0] + 0.2]
const PANES = 7
const pane = (east - west - 0.4) / PANES
b.wall([west, 14.1], [east, 14.1], HIGH, { thick: 0.2, openings: Array.from({ length: PANES }, (_, at) => ({ at: 0.2 + at * pane + 0.08, width: pane - 0.16, sill: 0.35, head: HIGH - 0.35 })), ...BLACK, edge: 0 })
for (let at = 0; at < PANES; at++) b.box(pane, 0.06, 0.06, { at: [west + 0.2 + (at + 0.5) * pane, 2.7, 14.1], ...BLACK })

// Gulvlister, og karm rundt hver dør.
const skirt = (from, to) => b.box(to - from, 0.09, 0.014, { at: [(from + to) / 2, 0, 0.007], ...WHITE, edge: 0 })
function frame(wide = DOOR.wide, high = DOOR.high, stuff = OAK) {
  for (const x of [-1, 1]) b.box(0.07, high + 0.07, 0.25, { at: [x * (wide / 2 + 0.034), 0, -0.1], ...stuff, edge: 0 })
  b.box(wide + 0.138, 0.07, 0.252, { at: [0, high, -0.1], ...stuff, edge: 0 })
}
for (const id of ["kunder", "regnskap", "salg", "oppsett"]) b.group({ at: [ROOMS[id].at[0], 0, ROOMS[id].at[1]], turn: ROOMS[id].turn }, () => frame())
skirt(back, ROOMS.regnskap.at[0] - 0.67)
skirt(ROOMS.moterom.at[0] + 1.52, RIGHT.from[0])
{
  const spots = [[LEFT, [[0, 1.4], [2.73, 4.13]]], [RIGHT, [[0, 0.61], [1.95, 3.03], [4.37, 5.03]]]]
  for (const [side, runs] of spots) b.group({ at: [side.from[0], 0, side.from[1]], turn: side.turn }, () => runs.forEach(([from, to]) => skirt(from, to)))
}

// ---------------------------------------------------------------- hovedpulten midt på
{
  const [x0, x1] = [-2.3, 1.55]
  // Spilevegg av valnøtt bak skjermen.
  b.box(x1 - x0, 3.75, 0.03, { at: [(x0 + x1) / 2, 0, 0.015], color: "#20242c", rough: 0.9 })
  // (Ikke bak skjermen, der ingen ser dem.)
  const [low, over] = [SCREEN.at[1] - SCREEN.size[1] / 2 + 0.02, SCREEN.at[1] + SCREEN.size[1] / 2 - 0.02]
  for (let x = x0 + 0.03; x < x1; x += 0.075) {
    const behind = Math.abs(x - SCREEN.at[0]) < SCREEN.size[0] / 2 - 0.03
    for (const [from, to] of behind ? [[0, low], [over, 3.75]] : [[0, 3.75]]) b.box(0.042, to - from, 0.04, { at: [x, from, 0.05], ...WALNUT, edge: 0 })
  }
  const [sx, sy, sz] = SCREEN.at
  b.box(SCREEN.size[0] + 0.07, SCREEN.size[1] + 0.07, 0.06, { at: [sx, sy - SCREEN.size[1] / 2 - 0.035, sz - 0.062], ...BLACK, edge: 0.012 })
  // Lyset fra skjermen, for det som står rundt: selve bildet henger rett foran.
  b.box(SCREEN.size[0] - 0.1, SCREEN.size[1] - 0.1, 0.004, { at: [sx, sy - SCREEN.size[1] / 2 + 0.05, sz - 0.004], color: "#cfdcff", glow: 0.7, edge: 0 })

  const [dx, dz] = DESK.at
  b.group({ at: [dx, 0, dz] }, () => {
    const w = DESK.wide
    b.box(w, 0.95, 0.05, { at: [0, 0.06, 0.36], color: BLUE, is: "painted", rough: 0.42 })
    for (let x = -w / 2 + 0.05; x < w / 2; x += 0.1) b.box(0.05, 0.9, 0.02, { at: [x, 0.08, 0.394], color: "#2a5be6", is: "painted", rough: 0.42, edge: 0 })
    b.box(w - 0.1, 0.06, 0.6, { at: [0, 0, 0.05], ...BLACK })
    b.box(w + 0.12, 0.05, 0.42, { at: [0, 1.01, 0.28], ...WALNUT, edge: 0.01 })
    b.box(w, 0.04, 0.75, { at: [0, TOP - 0.04, -0.03], ...OAK })
    for (const x of [-1, 1]) b.box(0.05, 1.0, 0.8, { at: [x * (w / 2 - 0.025), 0.01, 0], color: BLUE, is: "painted", rough: 0.42 })
    monitor([-0.95, TOP, -0.02], Math.PI)
    monitor([0.95, TOP, -0.02], Math.PI)
    mug([0.45, TOP, 0], "#7aa2ff")
    mug([1.32, 1.06, 0.3])
    paper([-0.2, 1.06, 0.27], 0.2)
    paper([-0.16, 1.063, 0.28], -0.05)
    b.lathe([[0.0001, 0], [0.05, 0], [0.062, 0.05], [0.045, 0.17], [0.04, 0.17], [0.0001, 0.02]], { at: [-1.35, 1.06, 0.28], color: "#e9edf4", is: "clay", sides: 28 })
    for (let at = 0; at < 9; at++) grow(b, leaf({ length: 0.2, width: 0.055, color: at % 2 ? "#4d8250" : "#6fa35c", curl: 0.3 }), { at: [-1.35, 1.2, 0.28], turn: [-1.05 + (at % 3) * 0.2, at * 0.7, 0] })
  })
  chair([dx - 0.95, 0, dz - 0.85], 0.1, "#39465c")
  chair([dx + 0.95, 0, dz - 0.85], -0.15, "#39465c")
}

// ---------------------------------------------------------------- hallen foran
b.box(4.6, 0.014, 2.7, { at: [-0.35, 0, 4.9], color: "#a9bbe0", is: "carpet", edge: 0.005 })
b.box(4.2, 0.016, 2.3, { at: [-0.35, 0, 4.9], color: "#c6d2ea", is: "carpet", edge: 0.005 })
function sofa(at, turn, wide = 1.9, color = "#46597c") {
  const stuff = { color, is: "twill" }
  b.group({ at, turn }, () => {
    b.box(wide, 0.2, 0.8, { at: [0, 0.16, 0], ...stuff, edge: 0.04 })
    b.cushion(wide - 0.3, 0.5, 0.24, { at: [0, 0.38, -0.29], ...stuff, puff: 0.2 })
    for (const x of [-1, 1]) {
      b.cushion(0.2, 0.44, 0.82, { at: [x * (wide / 2 - 0.08), 0.18, 0], ...stuff, puff: 0.2 })
      b.cushion((wide - 0.32) / 2, 0.17, 0.62, { at: [(x * (wide - 0.32)) / 4, 0.34, 0.08], ...stuff, puff: 0.25 })
      for (const z of [-0.3, 0.3]) b.cylinder(0.016, 0.012, 0.16, { at: [x * (wide / 2 - 0.12), 0, z], ...OAK })
    }
    b.cushion(0.42, 0.38, 0.13, { at: [-wide / 2 + 0.42, 0.5, -0.06], turn: [-0.3, 0.25, 0.05], color: "#7aa2ff", is: "linen", puff: 0.5 })
  })
}
sofa([-5.65, 0, 6.9], Math.PI / 2)
b.round(0.42, 0.03, { at: [-4.1, 0.36, 6.9], ...OAK })
b.cylinder(0.03, 0.03, 0.36, { at: [-4.1, 0, 6.9], ...BLACK })
b.round(0.22, 0.015, { at: [-4.1, 0, 6.9], ...BLACK })
paper([-4.15, 0.39, 6.8], 0.5, "#dfe8ff")
mug([-3.92, 0.39, 7.05])
sofa([6.95, 0, 7.4], -Math.PI / 2, 1.9, "#8b97ab")
plant([-6.3, 0, 4.4], { high: 1.75, seed: 2, leaves: 34, size: 0.5 })
plant([-4.05, 0, 0.42], { high: 1.05, seed: 5, leaves: 20, size: 0.34 })
plant([1.6 + 0.06, 0, 1.0], { high: 1.2, seed: 7, pot: BLUE, leaves: 24, size: 0.36 })
plant([7.55, 0, 4.9], { high: 1.8, seed: 9, leaves: 34, size: 0.5 })
plant([5.0, 0, 0.75], { high: 0.9, seed: 12, leaves: 18, size: 0.3 })
// Lyspaneler i taket.
for (const x of [-4.6, -0.35, 3.9]) for (const z of [6.4, 10]) {
  b.box(2.4, 0.05, 0.34, { at: [x, HIGH - 0.05, z], ...WHITE })
  b.box(2.3, 0.004, 0.26, { at: [x, HIGH - 0.056, z], color: "#ffffff", glow: 4.5, edge: 0 })
}

// ---------------------------------------------------------------- avdelingene
// Et rom bak døra si: egen +z ut i hallen, gulvet fra -0.2 og innover.
function room(id, { rug, wall = WALL, inside }) {
  const { at, turn, wide, deep } = ROOMS[id]
  b.group({ at: [at[0], 0, at[1]], turn }, () => {
    b.wall([-wide / 2 - 0.05, -0.2], [-wide / 2 - 0.05, -deep - 0.1], ROOM_HIGH, { thick: 0.1, ...WALL })
    b.wall([wide / 2 + 0.05, -deep - 0.1], [wide / 2 + 0.05, -0.2], ROOM_HIGH, { thick: 0.1, ...WALL })
    b.wall([-wide / 2 - 0.1, -deep - 0.05], [wide / 2 + 0.1, -deep - 0.05], ROOM_HIGH, { thick: 0.1, ...wall })
    b.box(wide + 0.2, 0.1, deep, { at: [0, ROOM_HIGH, -deep / 2 - 0.15], color: "#f3f4f6", is: "plaster", edge: 0 })
    if (rug) b.box(wide - 0.02, 0.01, deep - 0.22, { at: [0, 0, -deep / 2 - 0.1], color: rug, is: "carpet", edge: 0 })
    for (const z of [-deep * 0.36, -deep * 0.74]) {
      b.box(wide * 0.62, 0.04, 0.3, { at: [0, ROOM_HIGH - 0.04, z], ...WHITE })
      b.box(wide * 0.58, 0.004, 0.24, { at: [0, ROOM_HIGH - 0.046, z], color: "#fffaf0", glow: 6.5, edge: 0 })
    }
    inside(wide, deep)
  })
}
const ACCENT = (color) => ({ ...WALL, color })
// Rammen rundt skjermen eller tavla på endeveggen. Bildet er i Kontor.js.
function board(wide, deep, w, h, x, y, stuff = BLACK) {
  b.box(w + 0.06, h + 0.06, 0.05, { at: [x, y - h / 2 - 0.03, -deep + 0.026], ...stuff })
  b.box(w - 0.05, h - 0.05, 0.004, { at: [x, y - h / 2 + 0.025, -deep + 0.052], color: "#dfe8ff", glow: stuff === BLACK ? 0.5 : 0.12, edge: 0 })
}
export const BOARDS = {
  kunder: { size: [1.92, 1.08], at: [TAVLE.kunder, 1.72] },
  regnskap: { size: [1.6, 0.9], at: [TAVLE.regnskap, 1.8] },
  moterom: { size: [2.24, 1.26], at: [TAVLE.moterom, 1.72] },
  salg: { size: [1.76, 0.99], at: [TAVLE.salg, 1.72] },
  oppsett: { size: [1.6, 0.9], at: [TAVLE.oppsett, 1.78] },
}
const hang = (id, wide, deep, stuff) => board(wide, deep, ...BOARDS[id].size, ...BOARDS[id].at, stuff)

room("kunder", {
  rug: "#8fa3cc", wall: ACCENT("#d3def8"),
  inside(wide, deep) {
    hang("kunder", wide, deep)
    table([-0.35, 0, -deep + 0.95], 0, [2.1, 0.75])
    monitor([-0.85, TOP, -deep + 0.75], 0.18)
    monitor([0.1, TOP, -deep + 0.75], -0.12, "#eef3ff")
    chair([-0.85, 0, -deep + 1.75], Math.PI + 0.35)
    chair([0.2, 0, -deep + 1.7], Math.PI - 0.3)
    // Hodetelefonene på pulten.
    b.group({ at: [-0.36, TOP, -deep + 1.12], turn: 0.4 }, () => {
      b.tube(Array.from({ length: 9 }, (_, at) => [Math.cos((at / 8) * Math.PI) * 0.09, 0.05 + Math.sin((at / 8) * Math.PI) * 0.13, 0]), 0.009, { ...BLACK })
      for (const x of [-1, 1]) b.cushion(0.045, 0.09, 0.08, { at: [x * 0.09, 0, 0], color: BLUE, is: "leather" })
      b.tube([[-0.09, 0.03, 0.03], [-0.09, 0.02, 0.1], [-0.04, 0.02, 0.14]], 0.005, { ...BLACK })
    })
    mug([0.55, TOP, -deep + 1.1], BLUE)
    plant([-1.35, 0, -deep + 0.32], { high: 1.0, seed: 21, leaves: 18, size: 0.3 })
    shelf([wide / 2 - 0.17, 0, -deep + 1.5], -Math.PI / 2, { wide: 1.2, high: 1.25, rows: 3, thing: "bok" })
    plant([wide / 2 - 0.18, 1.25, -deep + 1.3], { high: 0.4, seed: 23, leaves: 12, size: 0.2, pot: BLUE })
  },
})

room("regnskap", {
  rug: "#a7aebb", wall: ACCENT("#dfe3ea"),
  inside(wide, deep) {
    hang("regnskap", wide, deep)
    table([-0.45, 0, -deep + 0.95], 0, [1.75, 0.75])
    chair([-0.35, 0, -deep + 1.75], Math.PI - 0.25)
    // Skoesken med kvitteringer, og den ryddige bunken ved siden av.
    b.group({ at: [-0.95, TOP, -deep + 1.0], turn: 0.25 }, () => {
      const box = { color: "#c98f5a", is: "card" }
      b.box(0.36, 0.008, 0.24, { ...box })
      for (const z of [-1, 1]) b.box(0.36, 0.13, 0.008, { at: [0, 0, z * 0.12], ...box })
      for (const x of [-1, 1]) b.box(0.008, 0.13, 0.24, { at: [x * 0.18, 0, 0], ...box })
      for (let at = 0; at < 15; at++) b.box(0.07, 0.002, 0.16, { at: [-0.13 + random() * 0.26, 0.05 + at * 0.007, -0.05 + random() * 0.1], turn: [random() - 0.5, random() * 3, random() * 0.6 - 0.3], color: at % 4 ? "#ffffff" : "#dfe8ff", is: "paper", edge: 0 })
    })
    for (let at = 0; at < 7; at++) paper([-0.42, TOP + at * 0.003, -deep + 1.05], 0.03 * (at % 3))
    b.group({ at: [0.0, TOP, -deep + 1.05], turn: -0.2 }, () => {
      b.box(0.12, 0.025, 0.18, { ...BLACK })
      b.box(0.1, 0.004, 0.035, { at: [0, 0.025, -0.06], color: "#bcd0b4", rough: 0.3 })
      for (let row = 0; row < 4; row++) for (let key = 0; key < 4; key++) b.box(0.018, 0.008, 0.018, { at: [-0.036 + key * 0.024, 0.025, -0.02 + row * 0.026], color: key === 3 ? BLUE : "#e9edf4", rough: 0.5, edge: 0.002 })
    })
    mug([0.28, TOP, -deep + 0.85])
    shelf([wide / 2 - 0.17, 0, -deep + 1.1], -Math.PI / 2, { wide: 1.9, high: 2.2, rows: 6, full: 0.93 })
    shelf([-wide / 2 + 0.17, 0, -deep + 2.35], Math.PI / 2, { wide: 1.1, high: 2.2, rows: 6, full: 0.9 })
  },
})

room("salg", {
  rug: "#8fa3cc", wall: ACCENT("#d3def8"),
  inside(wide, deep) {
    hang("salg", wide, deep, WHITE)
    b.box(1.2, 0.02, 0.07, { at: [BOARDS.salg.at[0], 1.14, -deep + 0.08], ...STEEL })
    for (const [x, color] of [[-0.4, BLUE], [-0.24, "#0e1117"], [-0.08, "#c0392b"]]) b.cylinder(0.009, 0.009, 0.13, { at: [x, 1.17, -deep + 0.09], turn: [0, 0, Math.PI / 2], color, rough: 0.4 })
    b.round(0.52, 0.03, { at: [-0.25, TOP - 0.03, -deep + 1.25], ...OAK })
    b.cylinder(0.035, 0.035, TOP - 0.03, { at: [-0.25, 0, -deep + 1.25], ...BLACK })
    b.round(0.28, 0.015, { at: [-0.25, 0, -deep + 1.25], ...BLACK })
    chair([-0.88, 0, -deep + 1.4], Math.PI / 2 + 0.2, "#39465c")
    chair([0.42, 0, -deep + 1.5], -Math.PI / 2 - 0.4, "#39465c")
    paper([-0.36, TOP, -deep + 1.32], 0.15)
    paper([-0.08, TOP, -deep + 1.22], -0.4, "#dfe8ff")
    b.cylinder(0.005, 0.005, 0.14, { at: [-0.2, TOP + 0.008, -deep + 1.42], turn: [0, 0.5, Math.PI / 2], color: BLUE })
    mug([-0.42, TOP, -deep + 1.02], BLUE)
    plant([wide / 2 - 0.3, 0, -deep + 0.35], { high: 1.2, seed: 31, leaves: 20, size: 0.32 })
  },
})

room("oppsett", {
  rug: "#6f7c93", wall: ACCENT("#c3cee4"),
  inside(wide, deep) {
    hang("oppsett", wide, deep)
    table([-0.3, 0, -deep + 0.9], 0, [1.6, 0.72])
    monitor([-0.62, TOP, -deep + 0.72], 0.2, "#7aa2ff")
    monitor([0.08, TOP, -deep + 0.72], -0.15)
    chair([-0.3, 0, -deep + 1.7], Math.PI + 0.2)
    b.group({ at: [wide / 2 - 0.34, 0, -deep + 1.7], turn: -Math.PI / 2 }, () => {
      b.box(0.62, 1.95, 0.62, { ...BLACK, edge: 0.012 })
      for (let unit = 0; unit < 11; unit++) {
        const y = 0.12 + unit * 0.163
        b.box(0.54, 0.14, 0.01, { at: [0, y, 0.312], color: unit % 3 ? "#2b303a" : "#39465c", is: "brushed", rough: 0.5 })
        for (let lamp = 0; lamp < 3; lamp++) b.box(0.012, 0.012, 0.004, { at: [-0.22 + lamp * 0.035, y + 0.065, 0.32], color: lamp === 1 ? "#5ee6a0" : "#7aa2ff", glow: 1.6, edge: 0 })
      }
    })
    plant([-wide / 2 + 0.28, 0, -deep + 0.3], { high: 0.9, seed: 41, leaves: 16, size: 0.28 })
  },
})

room("moterom", {
  rug: "#8593ad", wall: ACCENT("#d3def8"),
  inside(wide, deep) {
    hang("moterom", wide, deep)
    b.box(0.95, 0.04, 2.3, { at: [0.1, TOP - 0.04, -2.55], ...WALNUT, edge: 0.012 })
    for (const z of [-1.8, -3.3]) b.box(0.5, TOP - 0.04, 0.06, { at: [0.1, 0, z], ...BLACK })
    for (const z of [-1.85, -2.55, -3.25]) {
      chair([-0.65, 0, z], Math.PI / 2, "#39465c")
      chair([0.85, 0, z], -Math.PI / 2, "#39465c")
      paper([-0.18, TOP, z], Math.PI / 2 + 0.05)
      paper([0.38, TOP, z], Math.PI / 2 - 0.08)
    }
    mug([0.1, TOP, -2.2], BLUE)
    mug([0.16, TOP, -2.95])
    plant([-wide / 2 + 0.3, 0, -deep + 0.35], { high: 1.2, seed: 51, leaves: 22, size: 0.34 })
  },
})
// Stålrammen til glassveggen inn til møterommet. Døra er feltet lengst til venstre.
b.group({ at: [ROOMS.moterom.at[0], 0, -0.1] }, () => {
  for (const x of [-1.43, -0.33, 0.55, 1.43]) b.box(0.045, 2.62, 0.07, { at: [x, 0, 0], ...BLACK, edge: 0 })
  for (const y of [0, 2.575]) b.box(2.9, 0.045, 0.07, { at: [0, y, 0], ...BLACK, edge: 0.002 })
})

export const BUILT = b.geometry()
export const EVERYTHING = 100
export const TERRAIN = null
export const SCATTER = []
export const WATER = []
export const ASSETS = []
export const AIR = []
export const LAMPS = []
export const SETTING = {
  sun: 1.15, ambient: 2, fog: 0, shadow: [13, 13], sunAt: 40, bias: [-0.0002, 0.02], near: 0.05, sunY: 0.17, soft: 1.3,
  shadeBox: [-10.6, -0.5, -4.9, 12.6, HIGH + 0.6, 14.3],
  bounce: 1.7, shade: 0.55, rim: 0.03,
  picture: { exposure: 1.5, contrast: 1.08, colour: 1.05, bloom: 0.28, reach: 0.35, corners: 0.3, vignette: 0.1 },
}
