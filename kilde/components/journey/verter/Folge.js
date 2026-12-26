"use client"

// Hvor vertene er: ute i hallen, og sammen med den besøkende inne i rommene de hører til.
import { useFrame, useThree } from "@react-three/fiber"
import { useEffect, useState } from "react"
import * as THREE from "three"
import { VERTER } from "@/data/verter.mjs"
import { getRide, holdAsset, stirScene } from "../store"
import { hvor } from "../kontor/besok"
import { iHallen, paVei } from "../kontor/gange"
import { HALLPLASS, ROMPLASS, ROMPLASS_HOY, ROOMS, TILSIDE, inRoom } from "../kontor/plan"
import { samtale } from "./samtale"
import { hentVerter } from "./Vert"

const plass = (rom, hoy) => {
  const { at, vis } = (hoy ? ROMPLASS_HOY : ROMPLASS)[rom]
  if (rom === "pult") return { at, vis }
  const [x, , z] = inRoom(rom, [at[0], 0, at[1]])
  return { at: [x, z], vis }
}

export default function Folge({ rundt, lite }) {
  const gl = useThree((state) => state.gl)
  const [flokk, setFlokk] = useState(null)
  useEffect(() => {
    let live = true
    let mine = null
    const framme = holdAsset()
    hentVerter(gl, lite, rundt.hall.texture, false).then((nye) => {
      if (!live) return nye.dispose()
      mine = nye
      mine.gruppe = new THREE.Group()
      for (const vert of nye.verter) mine.gruppe.add(vert.holder)
      setFlokk(mine)
      stirScene()
    }).catch(() => {}).finally(framme) // Kontoret klarer seg uten vertene, og panelet har teksten og lyden.
    return () => {
      live = false
      mine?.dispose()
    }
  }, [gl, lite, rundt])

  useFrame(({ camera, size, clock }, tid) => {
    if (!flokk) return
    const delta = Math.min(tid, 0.06)
    const { still } = getRide()
    const her = hvor()
    const hoy = size.height > size.width
    const { aktiv, vert: hvem, snakker, lytter } = samtale()
    if (snakker) stirScene()
    for (const vert of flokk.verter) {
      const hall = HALLPLASS[vert.id]
      // På en stående skjerm er det smalere.
      const hjemme = !her && !iHallen() ? TILSIDE[vert.id] : hoy ? hall.atHoy : hall.at
      const mitt = her && VERTER[vert.id].rom.includes(her)
      const region = !her || (her === "pult" && !mitt) ? "hall" : mitt ? her : null
      if (vert.region === undefined) vert.sett(hjemme, "hall")
      // Bytter plass mens øyet er på vei, og kommer gående inn bak den besøkende.
      if (region !== vert.region && (!paVei() || (region === "hall" && !vert.region))) {
        if (region === null) vert.region = null
        // Mellom pulten og hallen er det bare noen skritt, og de går mens den besøkende ser på.
        else if (!still && ((region === "hall" && vert.region === "pult") || (region === "pult" && vert.region === "hall"))) {
          vert.region = region
          if (region === "pult") ({ at: vert.maal, vis: vert.vis } = plass(her, hoy))
        } else if (region === "hall") {
          // Den som var med inn, kommer gående ut igjen.
          const dor = !still && ROOMS[vert.region] && inRoom(vert.region, [0, 0, 1.2])
          vert.sett(dor && iHallen() ? [dor[0], dor[2]] : hjemme, "hall")
        }
        else {
          const { at, vis } = plass(her, hoy)
          const fra = her === "pult" ? [at[0] - 1.7, at[1] + 0.3] : (([x, , z]) => [x, z])(inRoom(her, [(hoy ? ROMPLASS_HOY : ROMPLASS)[her].at[0] - 0.25, 0, -0.55]))
          vert.sett(still ? at : fra, region)
          vert.maal = at
          vert.vis = vis
        }
        for (const materiale of Object.values(vert.materialer)) materiale.envMap = (region === "hall" || region === "pult" || !region ? rundt.hall : rundt.rom).texture
      }
      if (vert.region === "hall") {
        // Den som fører ordet, kommer noen skritt nærmere.
        const fram = aktiv && !her && hvem === vert.id
        const mal = fram ? (hoy ? hall.framHoy : hall.fram) : hjemme
        if (still) vert.sett(mal, "hall")
        vert.maal = mal
      }
      vert.holder.visible = vert.region !== null
      if (!vert.holder.visible) continue
      if (still) vert.synlig = 1
      vert.still = still
      vert.tegn(delta, camera, { snakker: snakker && hvem === vert.id, lytter: lytter && hvem === vert.id, tid: clock.elapsedTime })
    }
  }, -2)

  return flokk && <primitive object={flokk.gruppe} />
}
