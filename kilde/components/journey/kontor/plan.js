// Kontorets mål i meter. Døråpningen til hvert rom står i `at` (x, z), og `turn` vrir rommet så
// egen +z peker ut i hallen og rommet går innover langs egen -z. Bakveggen er z = 0.
export const HIGH = 4.2
export const DOOR = { wide: 1.2, high: 2.35 }
export const ROOM_HIGH = 2.95

const wallTurn = ([ax, az], [bx, bz]) => -Math.atan2(bz - az, bx - ax)
export const LEFT = { from: [-6.95, 3.25], to: [-4.4, 0] }
export const RIGHT = { from: [4.9, 0], to: [8.25, 3.75] }
LEFT.turn = wallTurn(LEFT.from, LEFT.to)
RIGHT.turn = wallTurn(RIGHT.from, RIGHT.to)
const along = ({ from, to }, share) => [from[0] + (to[0] - from[0]) * share, from[1] + (to[1] - from[1]) * share]

export const ROOMS = {
  kunder: { at: along(LEFT, 0.5), turn: LEFT.turn, wide: 3.3, deep: 3.9 },
  regnskap: { at: [-3.25, 0], turn: 0, wide: 2.9, deep: 3.9 },
  moterom: { at: [3.2, 0], turn: 0, wide: 3.1, deep: 4.6 },
  salg: { at: along(RIGHT, 0.255), turn: RIGHT.turn, wide: 2.35, deep: 3.9 },
  oppsett: { at: along(RIGHT, 0.735), turn: RIGHT.turn, wide: 2.4, deep: 3.9 },
}
export const SCREEN = { at: [-0.35, 2.12, 0.2], size: [3.5, 1.97] }
export const DESK = { at: [-0.35, 2.3], wide: 3.3 }

// Et punkt i et roms eget mål, sett fra hallen.
export function inRoom(id, [x, y, z]) {
  const { at, turn } = ROOMS[id]
  return [at[0] + x * Math.cos(turn) + z * Math.sin(turn), y, at[1] - x * Math.sin(turn) + z * Math.cos(turn)]
}

// Midten av skjermen eller tavla på endeveggen i hvert rom (egen x).
export const TAVLE = { kunder: -0.35, regnskap: -0.45, moterom: -0.1, salg: -0.18, oppsett: -0.28 }

// Skjermene i rommene: størrelse, og midten i rommets eget mål (x, y).
export const BOARDS = {
  kunder: { size: [1.92, 1.08], at: [TAVLE.kunder, 1.72] },
  regnskap: { size: [1.6, 0.9], at: [TAVLE.regnskap, 1.8] },
  moterom: { size: [2.24, 1.26], at: [TAVLE.moterom, 1.72] },
  salg: { size: [1.76, 0.99], at: [TAVLE.salg, 1.72] },
  oppsett: { size: [1.6, 0.9], at: [TAVLE.oppsett, 1.78] },
}

// Hvor den besøkende står: ute i hallen, foran hver dør, og inne i rommet.
// `look` er til venstre for det panelet dekker på bred skjerm.
export const HUB = { pos: [0.6, 1.75, 12.4], look: [0.65, 2.3, 0], fov: 49 }
export const HUB_TALL = { pos: [0.35, 1.8, 12.4], look: [0.3, 1.9, 0], fov: 62 }
export function stand(id, tall) {
  if (id === "pult") {
    return tall
      ? { front: null, pos: [-0.35, 1.95, 6.9], look: [-0.35, -0.35, 0], fov: 68 }
      : { front: null, pos: [0.55, 1.75, 6.5], look: [0.85, 1.6, 0], fov: 44 }
  }
  const { deep, wide } = ROOMS[id]
  const glass = id === "moterom"
  const front = { pos: inRoom(id, [glass ? -0.9 : 0, 1.7, 2.5]), look: inRoom(id, [glass ? -0.9 : 0, 1.4, 0]) }
  const x = glass ? -0.75 : -0.12
  return tall
    ? { front, pos: inRoom(id, [x, 1.62, -0.12]), look: inRoom(id, [TAVLE[id] + 0.04, 0.45, -deep]), fov: 76 }
    : { front, pos: inRoom(id, [x, 1.6, -0.12]), look: inRoom(id, [x + wide * 0.36, 1.12, -deep]), fov: 58 }
}

// Hva skiltet over hver dør er festet til.
export const PIN = {
  pult: [-0.35, 3.28, 0.25],
  moterom: [3.2, 2.72, 0.15],
  ...Object.fromEntries(["kunder", "regnskap", "salg", "oppsett"].map((id) => [id, inRoom(id, [0, DOOR.high + 0.3, 0.16])])),
}
// Og flaten som kan trykkes på: [bredde, høyde] rundt midten av døra.
export const DOORS = {
  pult: { at: [-0.35, 1.75, 0.3], size: [3.2, 2.2] },
  moterom: { at: [3.2, 1.3, 0.1], size: [2.9, 2.6] },
  ...Object.fromEntries(["kunder", "regnskap", "salg", "oppsett"].map((id) => [id, { at: inRoom(id, [0, 1.17, 0.12]), size: [DOOR.wide, DOOR.high] }])),
}

// Hvor vertene står (x, z): i hallen, ved siden av veien inn til dørene (`atHoy` på en
// stående skjerm), litt nærmere når de fører ordet (`fram`), og i rommets eget mål inne
// i rommene. `vis` er bevegelsen de begynner med der, mot tavla.
export const HALLPLASS = {
  jonas: { at: [-1.6, 4.2], atHoy: [-1.8, 4.5], fram: [2.1, 8.2], framHoy: [0.35, 7.4] },
  sara: { at: [1.32, 4.3], atHoy: [1.25, 4.3], fram: [1.8, 8.2], framHoy: [0.35, 7.4] },
  ingrid: { at: [3.9, 4.6], atHoy: [-1.34, 3.8], fram: [2.3, 8.2], framHoy: [0.35, 7.4] },
}
export const ROMPLASS = {
  pult: { at: [-1.2, 3.4], vis: "vis" },
  kunder: { at: [-0.84, -2.2], vis: "vis" },
  regnskap: { at: [-0.8, -2.1], vis: "vis" },
  moterom: { at: [-1.2, -2.2], vis: "vis" },
  salg: { at: [-0.64, -2.15], vis: "vis" },
  oppsett: { at: [-0.85, -2.1], vis: "vis" },
}
// På en telefon er utsnittet smalt.
export const ROMPLASS_HOY = {
  pult: { at: [-1.17, 3.6], vis: "vis" },
  kunder: { at: [-0.76, -2.3], vis: "vis" },
  regnskap: { at: [-0.78, -2.2], vis: "vis" },
  moterom: { at: [-0.96, -2.3], vis: "vis" },
  salg: { at: [-0.68, -2.3], vis: "vis" },
  oppsett: { at: [-0.74, -2.3], vis: "vis" },
}
