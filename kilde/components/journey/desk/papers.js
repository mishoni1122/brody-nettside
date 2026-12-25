// Papirene på pulten: i begynnelsen ligger de slengt utover, og mens siden rulles flyr hvert ark til
// bunken sin. Tre bunker: kvitteringer, fakturaer og timelister. Alt er tegnet her, og tallene er oppdiktet.
import * as THREE from "three"
import { createMaterial } from "../world/style"
import { stirShadows } from "../store"
import { canvas, whenSet } from "./letters"
import { ready } from "./stuff"

// Et ark av hvert slag: bredde og høyde i meter (ti ganger virkeligheten), og hvor bunken skal ligge.
const KINDS = [
  { name: "KVITTERING", wide: 0.86, high: 1.75, pile: [-6.42, 1.55], turn: 0.1 },
  { name: "FAKTURA", wide: 1.36, high: 1.92, pile: [-5.1, 1.5], turn: 0.03 },
  { name: "TIMELISTE", wide: 1.36, high: 1.92, pile: [-3.52, 1.55], turn: -0.05 },
]
const VARIANTS = 2
const FROM = 0.62 // når det første arket letter, og når det siste er på plass, på turens klokke
const TO = 1.72
const FLIGHT = 0.36

const clamp = (value) => Math.min(1, Math.max(0, value))
const ease = (value) => value * value * (3 - 2 * value)
function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 4294967296
  }
}

// Seks trykte ark på ett bilde, tre bortover og to nedover.
const CELL = [682, 1024]
function prints(changed) {
  const { texture, pen, wide, high } = canvas(2048, 2048)
  const SHOPS = [["Byggvare", "Fredrikstad"], ["Drivstoff", "Sarpsborg"]]
  const ROWS = [
    [["Skruer 4x40", "189,00"], ["Silikon", "129,00"], ["Fliskryss", "79,00"], ["Hansker", "149,00"], ["Fugemasse", "238,00"]],
    [["Diesel 41 l", "817,00"], ["Spylevæske", "89,00"], ["Kaffe", "35,00"], ["Bompenger", "62,00"]],
  ]
  const draw = () => {
    pen.fillStyle = "#ffffff"
    pen.fillRect(0, 0, wide, high)
    for (let kind = 0; kind < 3; kind++) for (let variant = 0; variant < VARIANTS; variant++) {
      pen.save()
      pen.translate(kind * CELL[0], variant * CELL[1])
      pen.fillStyle = kind === 0 ? "#fbfaf4" : kind === 1 ? "#ffffff" : "#eef3ff"
      pen.fillRect(0, 0, ...CELL)
      const ink = "#1b2130"
      const text = (words, x, y, size, weight = 500, color = ink, align = "left") => {
        pen.font = `${weight} ${size}px "Courier New", ui-monospace, monospace`
        if (kind) pen.font = `${weight} ${size}px Arial, system-ui, sans-serif`
        pen.fillStyle = color
        pen.textAlign = align
        pen.fillText(words, x, y)
      }
      const rule = (y, thick = 3, color = ink) => {
        pen.fillStyle = color
        pen.fillRect(54, y, CELL[0] - 108, thick)
      }
      const right = CELL[0] - 54
      if (kind === 0) {
        text(SHOPS[variant][0].toUpperCase(), CELL[0] / 2, 100, 62, 700, ink, "center")
        text(SHOPS[variant][1], CELL[0] / 2, 152, 38, 500, ink, "center")
        text(variant ? "14.11.2026" : "03.12.2026", 54, 232, 38)
        rule(262)
        let sum = 0
        ROWS[variant].forEach(([thing, price], at) => {
          text(thing, 54, 330 + at * 66, 42)
          text(price, right, 330 + at * 66, 42, 500, ink, "right")
          sum += parseFloat(price.replace(",", "."))
        })
        rule(690)
        text("SUM", 54, 764, 62, 700)
        text(`${sum.toFixed(2).replace(".", ",")}`, right, 764, 62, 700, ink, "right")
        text("Herav mva 25 %", 54, 826, 34)
        for (let x = 54, at = 0; x < right - 8; at++) {
          const w = 3 + ((at * 7 + variant * 3) % 5) * 2
          pen.fillStyle = ink
          pen.fillRect(x, 872, w, 96)
          x += w + 5 + ((at * 5) % 4) * 2
        }
      } else if (kind === 1) {
        pen.fillStyle = variant ? "#1f4fd8" : "#3b4252"
        pen.fillRect(0, 0, CELL[0], 26)
        text("Faktura", 54, 128, 76, 700)
        text(variant ? "Nr. 2041" : "Nr. 1187", right, 122, 36, 500, "#5a6475", "right")
        for (let at = 0; at < 3; at++) {
          pen.fillStyle = "#c3cad6"
          pen.fillRect(54, 184 + at * 36, 220 - at * 36, 13)
        }
        rule(326, 3)
        for (let at = 0; at < 6; at++) {
          pen.fillStyle = "#9aa4b5"
          pen.fillRect(54, 368 + at * 62, 240 + ((at * 53 + variant * 31) % 130), 15)
          text(`${((at * 731 + 480 + variant * 260) % 4200) + 300},00`, right, 386 + at * 62, 32, 500, ink, "right")
        }
        rule(760, 3)
        text("Å betale", 54, 826, 42, 700)
        text(variant ? "18 420,00" : "9 865,00", right, 826, 46, 700, ink, "right")
        text(variant ? "Forfall 15.01.2027" : "Forfall 28.12.2026", 54, 892, 34, 500, variant ? "#5a6475" : "#b3261e")
      } else {
        text("Timeliste", 54, 118, 70, 700)
        text(variant ? "Uke 50" : "Uke 49", right, 114, 38, 500, "#5a6475", "right")
        const days = ["Man", "Tir", "Ons", "Tor", "Fre"]
        days.forEach((day, at) => {
          const y = 190 + at * 128
          rule(y, 2, "#aeb9ce")
          text(day, 54, y + 76, 42, 600)
          text(["7,5", "8", "7,5", "9", "6"][(at + variant * 2) % 5], 250, y + 78, 52, 500, "#1f3f9e")
          pen.fillStyle = "#c3cde0"
          pen.fillRect(370, y + 58, 150 + ((at * 47 + variant * 20) % 100), 14)
        })
        rule(830, 3)
        text("Sum", 54, 902, 46, 700)
        text(variant ? "38,5" : "38", 250, 904, 54, 700, "#1f3f9e")
      }
      pen.restore()
    }
    texture.needsUpdate = true
    changed()
  }
  whenSet(draw)
  return texture
}

// Et ark: litt bølget slik papir blir når det har ligget i en lomme.
function sheet({ wide, high }, kind, variant) {
  const [across, down] = [10, 16]
  const plane = new THREE.PlaneGeometry(wide, high, across, down).rotateX(-Math.PI / 2)
  const { position, uv } = plane.attributes
  for (let at = 0; at < position.count; at++) {
    const [x, z] = [position.getX(at) / wide, position.getZ(at) / high]
    position.setY(at, 0.075 * (x * 2) ** 2 * (0.4 + 0.6 * Math.sin(z * 3 + variant)) + 0.05 * Math.max(0, z * 2) ** 3 + 0.03 * Math.cos(z * 7 + kind))
    uv.setXY(at, ((kind + 0.004 + uv.getX(at) * 0.992) * CELL[0]) / 2048, 1 - (variant + 0.003 + (1 - uv.getY(at)) * 0.994) / 2)
  }
  plane.computeVertexNormals()
  return ready(plane)
}

// Hvor et ark ikke får ligge i begynnelsen: [x, z, hvor nær], så det ikke stikker gjennom noe.
const KEEP_OFF = [[-3.8, -0.2, 1.35], [-1.72, -1.95, 1.75], [1.02, -1.15, 1.25], [4.95, -1.75, 2.7], [-5.05, -2.4, 2.1], [0.6, 1.1, 1.75], [-0.85, 1.1, 1.3]]

export function makePapers(put, lite, changed) {
  const random = seeded(20261226)
  const map = prints(changed)
  const material = createMaterial("matte", { map, side: THREE.DoubleSide, roughness: 0.9 })
  const shapes = KINDS.map((kind, k) => Array.from({ length: VARIANTS }, (_, variant) => sheet(kind, k, variant)))
  const many = lite ? 27 : 39
  const heights = [0, 0, 0]
  const all = Array.from({ length: many }, (_, index) => {
    const k = index % 3
    const kind = KINDS[k]
    const mesh = put(shapes[k][index % 2], material, { culled: false })
    let [x, z] = [0, 0]
    for (let go = 0; go < 60; go++) {
      ;[x, z] = [-7.2 + random() * 8, 0.15 + random() * 2.9]
      if (KEEP_OFF.every(([ox, oz, near]) => Math.hypot(x - ox, z - oz) > near)) break
    }
    // Et ark som ligger på tre, på underlaget eller oppå et annet.
    const mess = { at: new THREE.Vector3(x, 0.055 + index * 0.0085, z), turn: (random() - 0.5) * 3.4 }
    return { mesh, k, mess, arc: 0.9 + random() * 1.1, roll: (random() - 0.5) * 2.4, tip: (random() - 0.5) * 1.8, jitter: [(random() - 0.5) * 0.045, (random() - 0.5) * 0.05, (random() - 0.5) * 0.05], order: 0, neat: null, kind }
  })
  // De øverste letter først, og legger seg nederst i bunken sin.
  ;[...all].reverse().forEach((one, order) => {
    one.order = order / (many - 1)
    const { pile, turn } = one.kind
    one.neat = { at: new THREE.Vector3(pile[0] + one.jitter[0], 0.012 + heights[one.k]++ * 0.017, pile[1] + one.jitter[1]), turn: turn + one.jitter[2] }
  })
  let before = null
  const move = (t) => {
    const now = Math.min(TO + 0.01, Math.max(FROM - 0.01, t))
    if (now === before) return
    before = now
    for (const { mesh, mess, neat, order, arc, roll, tip } of all) {
      const start = FROM + order * (TO - FROM - FLIGHT)
      const raw = clamp((now - start) / FLIGHT)
      const u = ease(raw)
      const over = Math.sin(Math.PI * raw)
      mesh.position.lerpVectors(mess.at, neat.at, u)
      mesh.position.y += over * arc
      mesh.rotation.set(tip * over, mess.turn + (neat.turn - mess.turn) * u, roll * over, "YXZ")
      mesh.scale.y = 1 - 0.86 * u
    }
    stirShadows()
  }
  move(0)
  return { move, dispose: () => map.dispose() }
}
