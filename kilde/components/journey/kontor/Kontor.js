"use client"

// Det i kontoret som rører seg eller skifter: dørene, glassveggen, bildene på skjermer og tavler,
// navnene på dørene, og de usynlige knappene som ligger over dem.
import { useFrame, useThree } from "@react-three/fiber"
import { useEffect, useLayoutEffect, useState } from "react"
import * as THREE from "three"
import { useModus } from "@/components/site/modus"
import { getRide, holdAsset, stirScene } from "../store"
import { FLATE, PEKER, hvor } from "./besok"
import { gjennom, paVei } from "./gange"
import { hentBygg } from "./Bygg"
import { BOARDS, DOOR, DOORS, ROOMS, SCREEN, inRoom } from "./plan"
import { lagSkjermer } from "./skjermer"
import Folge from "../verter/Folge"

const LEAF = DOOR.wide - 0.012
const GLASS_DOOR = { left: -1.405, wide: 1.05, high: 2.5 }
const SIDES = { kunder: [-1.5, 1.5], regnskap: [-0.98, 0.86], salg: [-1.05, 1.05], oppsett: [-1.08, 1.08] }
const HEAD = 2.62

// Det som er bygget, med dørene hengt på hengslene sine og glasset og skjermene satt inn.
function lag(bygg) {
  const group = new THREE.Group()
  const kept = [bygg]
  const keep = (thing) => (kept.push(thing), thing)
  group.add(bygg.fast)

  // En flate i et roms eget mål. `into` er en dør, som har målet sitt fra hengslet.
  const plane = ([x0, x1, y0, y1], z, material, into) => {
    const mesh = new THREE.Mesh(keep(new THREE.PlaneGeometry(x1 - x0, y1 - y0)), material)
    mesh.position.set((x0 + x1) / 2, (y0 + y1) / 2, z)
    into.add(mesh)
    return mesh
  }
  const frost = keep(new THREE.MeshBasicMaterial({ color: "#c9d6ee", transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide }))
  const doors = {}
  for (const id of Object.keys(ROOMS)) {
    const { at, turn } = ROOMS[id]
    const glass = id === "moterom"
    const edge = glass ? GLASS_DOOR.left : -LEAF / 2
    const hinge = new THREE.Group()
    const pivot = inRoom(id, [edge, 0, -0.1])
    hinge.position.set(...pivot)
    // Delene står i kontorets mål: de flyttes så hengslet blir midten, og svinges derfra.
    const leaf = bygg.dorer[id]
    leaf.position.set(-pivot[0], 0, -pivot[2])
    hinge.add(leaf)
    const own = new THREE.Group()
    own.rotation.y = turn
    hinge.add(own)
    const room = new THREE.Group()
    room.position.set(at[0], 0, at[1])
    room.rotation.y = turn
    group.add(hinge, room)
    if (glass) {
      plane([0.04, GLASS_DOOR.wide - 0.04, 0.05, GLASS_DOOR.high], 0, bygg.glass, own)
      plane([-0.33, 0.55, 0.05, HEAD], -0.1, bygg.glass, room)
      plane([0.55, 1.45, 0.05, HEAD], -0.1, bygg.glass, room)
      for (const [y0, y1] of [[1.0, 1.16], [1.2, 1.23], [0.93, 0.96]]) {
        plane([0.04, GLASS_DOOR.wide - 0.04, y0, y1], 0.001, frost, own)
        plane([-0.31, 1.43, y0, y1], -0.099, frost, room)
      }
    } else {
      plane([0.2, 0.36, 0.4, DOOR.high - 0.3], 0, bygg.glass, own)
      const [from, to] = SIDES[id]
      for (const box of [[from, -0.6, 0.05, HEAD], [0.6, to, 0.05, HEAD], [-0.6, 0.6, DOOR.high + 0.04, HEAD]]) plane(box, -0.1, bygg.glass, room)
    }
    doors[id] = { hinge, open: 0, most: glass ? 1.5 : 1.75 }
  }

  const skjermer = keep(lagSkjermer(stirScene))
  // Navnet på døra, slik det står på et ekte kontor: hvite bokstaver øverst på dørbladet, og et blått felt på glassdøra.
  for (const id of Object.keys(ROOMS)) {
    const glass = id === "moterom"
    const navn = keep(new THREE.MeshBasicMaterial({ map: skjermer.bilder[`dor-${id}`], transparent: !glass, depthWrite: glass, color: new THREE.Color(0.8, 0.8, 0.8) }))
    const [wide, x] = glass ? [GLASS_DOOR.wide - 0.08, GLASS_DOOR.wide / 2] : [1.1, LEAF / 2]
    const y = glass ? 1.95 : DOOR.high - 0.155
    plane([x - wide / 2, x + wide / 2, y - wide / 8, y + wide / 8], glass ? 0.004 : 0.032, navn, doors[id].hinge.children[1])
  }
  const show = (id, [wide, high], at, turn, shine) => {
    const mesh = new THREE.Mesh(keep(new THREE.PlaneGeometry(wide, high)), keep(new THREE.MeshBasicMaterial({ map: skjermer.bilder[id], color: new THREE.Color(shine, shine, shine) })))
    mesh.position.set(...at)
    mesh.rotation.y = turn
    group.add(mesh)
  }
  show("pult", SCREEN.size, [SCREEN.at[0], SCREEN.at[1], SCREEN.at[2] + 0.006], 0, 0.86)
  for (const [id, { size, at }] of Object.entries(BOARDS)) show(id, size, inRoom(id, [at[0], at[1], -ROOMS[id].deep + 0.058]), ROOMS[id].turn, 0.74)
  return { group, doors, rundt: bygg.rundt, dispose: () => kept.forEach((thing) => thing.dispose()), skjermer }
}

const spot = new THREE.Vector3()

export default function Kontor({ lite }) {
  const gl = useThree((state) => state.gl)
  const modus = useModus()
  const [office, setOffice] = useState(null)
  useLayoutEffect(() => {
    let live = true
    let next = null
    const arrived = holdAsset()
    hentBygg(gl, lite).then((bygg) => {
      if (!live) return bygg.dispose()
      next = lag(bygg)
      setOffice(next)
    }).catch((error) => {
      // Uten kontoret viser siden bildet av det i stedet (StageBoundary i Stage.js).
      if (live) setOffice(() => { throw error })
    }).finally(arrived)
    return () => {
      live = false
      next?.dispose()
      document.documentElement.removeAttribute("data-gar")
    }
  }, [gl, lite])
  useEffect(() => {
    office?.skjermer.vis(modus === "grunder" ? "g" : "b")
  }, [office, modus])

  useFrame(({ camera, size }, delta) => {
    if (!office) return
    const here = hvor()
    const { still } = getRide()
    for (const [id, door] of Object.entries(office.doors)) {
      // Åpen for den som er på vei inn, inne, eller ikke helt ute igjen. På gløtt under pekeren.
      const goal = here === id || gjennom(id) ? 1 : PEKER.id === id ? 0.16 : 0
      if (Math.abs(goal - door.open) < 0.001) continue
      door.open = still ? goal : door.open + (goal - door.open) * (1 - Math.exp(-Math.min(delta, 0.05) * (paVei() ? 6 : 3.4)))
      if (Math.abs(goal - door.open) < 0.002) door.open = goal
      door.hinge.rotation.y = door.open * door.most
      stirScene()
    }

    // Flatene man kan trykke på.
    const shown = !here && !paVei()
    if (document.documentElement.hasAttribute("data-gar") === shown) document.documentElement.toggleAttribute("data-gar", !shown)
    const project = (at) => {
      spot.set(...at).project(camera)
      return [(spot.x * 0.5 + 0.5) * size.width, (0.5 - spot.y * 0.5) * size.height, spot.z < 1]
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

  return office && (
    <>
      <primitive object={office.group} />
      <Folge rundt={office.rundt} lite={lite} />
    </>
  )
}
