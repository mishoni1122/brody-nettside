"use client"

// Det i kontoret som rører seg eller skifter: dørene, glassveggen, bildene på skjermer og tavler, og
// skiltene (vanlige knapper) som holdes på plass over dørene.
import { useFrame, useThree } from "@react-three/fiber"
import { useEffect, useLayoutEffect, useState } from "react"
import * as THREE from "three"
import { useModus } from "@/components/site/modus"
import { getRide, stirScene, stirShadows } from "../store"
import { THEME } from "../theme"
import { createBuilder } from "../world/build"
import { createMaterial } from "../world/style"
import { whole } from "../world/surfaces"
import { BOARDS } from "../world/world"
import { FLATE, PEKER, SKILT, hvor } from "./besok"
import { foran, her, paVei } from "./gange"
import { DOOR, DOORS, PIN, ROOMS, SCREEN, inRoom } from "./plan"
import { lagSkjermer } from "./skjermer"

const BLUE = "#1f4fd8"
const LEAF = DOOR.wide - 0.012
const GLASS_DOOR = { left: -1.405, wide: 1.05, high: 2.5 }

function dorblad() {
  const b = createBuilder({ edge: 0.005 })
  const paint = { color: BLUE, is: "painted", rough: 0.38 }
  const [mid, high] = [LEAF / 2, DOOR.high - 0.015]
  // Et smalt vindu i døra slipper lyset fra rommet ut i hallen.
  b.box(0.3, high, 0.045, { at: [0.15, 0.008, 0], ...paint })
  b.box(LEAF - 0.44, high, 0.045, { at: [0.44 + (LEAF - 0.44) / 2, 0.008, 0], ...paint })
  b.box(0.15, 0.45, 0.045, { at: [0.37, 0.008, 0], ...paint })
  b.box(0.15, 0.3, 0.045, { at: [0.37, high - 0.292, 0], ...paint })
  b.box(0.15, high - 0.74, 0.012, { at: [0.37, 0.455, 0], color: "#e8f0ff", is: "frost", glow: 0.55, edge: 0 })
  for (const side of [-1, 1]) {
    b.box(0.045, 0.16, 0.012, { at: [LEAF - 0.075, 0.97, side * 0.027], color: "#d6dade", is: "brushed" })
    b.box(0.13, 0.018, 0.018, { at: [LEAF - 0.12, 1.06, side * 0.062], color: "#d6dade", is: "brushed" })
    b.box(0.018, 0.018, 0.045, { at: [LEAF - 0.065, 1.06, side * 0.042], color: "#d6dade", is: "brushed" })
  }
  b.box(LEAF - 0.1, 0.12, 0.004, { at: [mid, 0.03, 0.024], color: "#c3c8ce", is: "brushed", edge: 0 })
  return b.geometry()
}
function glassramme() {
  const b = createBuilder({ edge: 0.003 })
  const { wide, high } = GLASS_DOOR
  const black = { color: "#1b1e24", is: "painted", rough: 0.5 }
  for (const x of [0.02, wide - 0.02]) b.box(0.04, high, 0.04, { at: [x, 0.03, 0], ...black })
  for (const y of [0.03, high - 0.01]) b.box(wide, 0.04, 0.04, { at: [wide / 2, y, 0], ...black })
  for (const side of [-1, 1]) b.box(0.025, 0.6, 0.025, { at: [wide - 0.09, 0.8, side * 0.05], color: BLUE, is: "painted" })
  return b.geometry()
}

function lag() {
  const group = new THREE.Group()
  const kept = []
  const keep = (thing) => (kept.push(thing), thing)
  const put = (geometry, material, into = group, casts = true) => {
    const mesh = new THREE.Mesh(geometry, material)
    mesh.castShadow = mesh.receiveShadow = casts
    into.add(mesh)
    return mesh
  }
  const stuff = keep(createMaterial(THEME.style))
  const leaf = keep(dorblad())
  const ramme = keep(glassramme())
  whole(leaf)
  whole(ramme)
  const doors = {}
  for (const id of ["kunder", "regnskap", "salg", "oppsett"]) {
    const hinge = new THREE.Group()
    hinge.position.set(...inRoom(id, [-LEAF / 2, 0, -0.14]))
    hinge.rotation.y = ROOMS[id].turn
    put(leaf, stuff, hinge)
    group.add(hinge)
    doors[id] = { hinge, open: 0, shut: ROOMS[id].turn, most: 1.75 }
  }

  // Glasset: nesten usynlig, med et frostet bånd i øyehøyde.
  const clear = keep(new THREE.MeshBasicMaterial({ color: "#dfeaff", transparent: true, opacity: 0.07, depthWrite: false, side: THREE.DoubleSide }))
  const frost = keep(new THREE.MeshBasicMaterial({ color: "#f4f8ff", transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide }))
  const pane = (wide, high, x, into) => {
    put(keep(new THREE.PlaneGeometry(wide, high)), clear, into, false).position.set(x, high / 2 + 0.05, 0)
    for (const [y, tall] of [[1.0, 0.2], [1.24, 0.05], [0.84, 0.05]]) put(keep(new THREE.PlaneGeometry(wide, tall)), frost, into, false).position.set(x, y, 0.002)
  }
  const wall = new THREE.Group()
  wall.position.set(ROOMS.moterom.at[0], 0, -0.1)
  pane(0.84, 2.52, 0.11, wall)
  pane(0.84, 2.52, 0.99, wall)
  group.add(wall)
  const hinge = new THREE.Group()
  hinge.position.set(ROOMS.moterom.at[0] + GLASS_DOOR.left, 0, -0.1)
  put(ramme, stuff, hinge)
  pane(GLASS_DOOR.wide - 0.08, GLASS_DOOR.high - 0.05, GLASS_DOOR.wide / 2, hinge)
  group.add(hinge)
  doors.moterom = { hinge, open: 0, shut: 0, most: 1.5 }

  const skjermer = keep(lagSkjermer(stirScene))
  const show = (id, [wide, high], at, turn, shine = 1) => {
    const material = keep(new THREE.MeshBasicMaterial({ map: skjermer.bilder[id], color: new THREE.Color(shine, shine, shine) }))
    const mesh = put(keep(new THREE.PlaneGeometry(wide, high)), material, group, false)
    mesh.position.set(...at)
    mesh.rotation.y = turn
  }
  show("pult", SCREEN.size, [SCREEN.at[0], SCREEN.at[1], SCREEN.at[2] + 0.006], 0)
  for (const [id, { size, at }] of Object.entries(BOARDS)) show(id, size, inRoom(id, [at[0], at[1], -ROOMS[id].deep + 0.058]), ROOMS[id].turn, id === "salg" ? 0.8 : 0.86)
  return { group, doors, skjermer, dispose: () => kept.forEach((thing) => thing.dispose()) }
}

const spot = new THREE.Vector3()

export default function Kontor() {
  const gl = useThree((state) => state.gl)
  const modus = useModus()
  const [office, setOffice] = useState(null)
  useLayoutEffect(() => {
    const next = lag()
    setOffice(next)
    return () => {
      next.dispose()
      document.documentElement.removeAttribute("data-gar")
    }
  }, [gl])
  useEffect(() => {
    office?.skjermer.vis(modus === "grunder" ? "g" : "b")
  }, [office, modus])

  useFrame(({ camera, size }, delta) => {
    if (!office) return
    const here = hvor()
    const { still } = getRide()
    let moved = false
    for (const [id, door] of Object.entries(office.doors)) {
      const near = foran(id, her())
      // Åpen for den som er på vei inn, inne, eller ikke helt ute igjen. På gløtt under pekeren.
      const inside = near < 0.9 && near > -5 && Math.hypot(her()[0] - ROOMS[id].at[0], her()[2] - ROOMS[id].at[1]) < 5 && (paVei() || here === id)
      const goal = here === id || inside ? 1 : PEKER.id === id ? 0.16 : 0
      if (Math.abs(goal - door.open) < 0.001) continue
      door.open = still ? goal : door.open + (goal - door.open) * (1 - Math.exp(-Math.min(delta, 0.05) * 3.4))
      if (Math.abs(goal - door.open) < 0.002) door.open = goal
      door.hinge.rotation.y = door.shut + door.open * door.most
      moved = true
    }
    if (moved) stirShadows()

    // Skiltene og flatene man kan trykke på.
    const shown = !here && !paVei()
    if (document.documentElement.hasAttribute("data-gar") === shown) document.documentElement.toggleAttribute("data-gar", !shown)
    const project = (at) => {
      spot.set(...at).project(camera)
      return [(spot.x * 0.5 + 0.5) * size.width, (0.5 - spot.y * 0.5) * size.height, spot.z < 1]
    }
    for (const [id, sign] of SKILT) {
      const [x, y, front] = project(PIN[id])
      const half = sign.offsetWidth / 2
      const on = shown && front && x > half + 4 && x < size.width - half - 4
      sign.toggleAttribute("data-vis", on)
      if (on) sign.style.transform = `translate(${(x - half).toFixed(1)}px, ${(y - sign.offsetHeight).toFixed(1)}px)`
    }
    for (const [id, area] of FLATE) {
      const { at, size: [wide, high] } = DOORS[id]
      const turn = ROOMS[id]?.turn || 0
      const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => project([at[0] + (i * wide * Math.cos(turn)) / 2, at[1] + (j * high) / 2, at[2] - (i * wide * Math.sin(turn)) / 2]))
      const [xs, ys] = [0, 1].map((axis) => corners.map((corner) => corner[axis]))
      const [x, y] = [Math.min(...xs), Math.min(...ys)]
      area.toggleAttribute("data-vis", shown && corners.every((corner) => corner[2]))
      Object.assign(area.style, { transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`, width: `${(Math.max(...xs) - x).toFixed(1)}px`, height: `${(Math.max(...ys) - y).toFixed(1)}px` })
    }
  }, -3)

  return office && <primitive object={office.group} />
}
