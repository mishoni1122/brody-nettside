// De tre vertene i 3D: henter figurene, lyssetter dem med bildet av rommet, og lar dem stå, gå, se på
// den besøkende og snakke. Figurene er fra Microsoft Rocketbox (MIT), gjort klare av verktoy/kontor/vert.py.
import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js"
import { VERTER } from "@/data/verter.mjs"
import { asset } from "../asset"
import { munnNa } from "./samtale"

const DELER = { sara: ["body", "head", "opacity"], jonas: ["body", "head"], ingrid: ["body", "head", "opacity", "glasses"] }
const FIL = { glasses: "glasses-opacity" }
const GANGE = 1.3 // meter i sekundet

async function tekstur(navn, farge, skarp) {
  const image = new Image()
  image.crossOrigin = "anonymous" // også når siden ligger i en ramme uten egen adresse
  image.src = asset(`/verter/${navn}.webp`)
  await image.decode()
  const texture = new THREE.Texture(image)
  texture.flipY = false
  if (farge) texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = skarp
  texture.needsUpdate = true
  return texture
}

// Lys fra taklampene, ovenfra og forfra, sammen med det rommet rundt gir.
function hud({ map, normalMap, rundt, slag }) {
  const made = new THREE.MeshStandardMaterial({ map, normalMap, envMap: rundt, roughness: slag === "head" ? 0.52 : slag === "opacity" ? 0.62 : 0.78, metalness: 0 })
  if (slag === "opacity") Object.assign(made, { alphaTest: 0.42, side: THREE.DoubleSide })
  if (slag === "glasses") Object.assign(made, { transparent: true, roughness: 0.15, side: THREE.DoubleSide, depthWrite: false })
  made.userData.lys = { value: 1 }
  made.onBeforeCompile = (shader) => {
    shader.uniforms.uLys = made.userData.lys
    shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uLys;").replace("#include <lights_fragment_maps>", `#include <lights_fragment_maps>
      vec3 opp = normalize((viewMatrix * vec4(0.25, 0.8, 0.55, 0.0)).xyz);
      float mot = dot(geometryNormal, opp) * 0.5 + 0.5;
      iblIrradiance = uLys * (iblIrradiance * 0.8 + PI * vec3(0.66, 0.61, 0.56) * mix(0.32, 1.3, mot * mot));`)
  }
  made.customProgramCacheKey = () => "vert"
  return made
}

function skygge() {
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 128
  const pen = canvas.getContext("2d")
  const fade = pen.createRadialGradient(64, 64, 4, 64, 64, 64)
  fade.addColorStop(0, "rgba(0,0,0,0.62)")
  fade.addColorStop(0.35, "rgba(0,0,0,0.34)")
  fade.addColorStop(1, "rgba(0,0,0,0)")
  pen.fillStyle = fade
  pen.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(canvas)
}

const FREMOVER = new THREE.Vector3(0, 0, 1)
const [v1, v2, v3] = [0, 0, 0].map(() => new THREE.Vector3())
const [q1, q2, q3, q4] = [0, 0, 0, 0].map(() => new THREE.Quaternion())
const mot = (fra, til, share) => fra + (til - fra) * share
const vinkel = (a) => Math.atan2(Math.sin(a), Math.cos(a))

class Vert {
  constructor(id, gltf, materialer, blob, still) {
    this.id = id
    this.still = still
    this.holder = new THREE.Group()
    this.kropp = gltf.scene
    this.holder.add(this.kropp)
    this.materialer = materialer
    this.masker = []
    this.kropp.traverse((del) => {
      if (del.isBone) this[{ "Bip01_Head": "hode", "Bip01_Neck": "nakke" }[del.name]] = del
      if (!del.isMesh) return
      del.frustumCulled = false
      del.material = materialer[del.material.name] || materialer.body
      if (del.material.transparent) del.renderOrder = 3
      if (del.morphTargetInfluences) this.masker.push(del)
    })
    this.under = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.8), new THREE.MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false, toneMapped: false }))
    this.under.rotation.x = -Math.PI / 2
    this.under.position.y = 0.006
    this.holder.add(this.under)
    this.holder.updateWorldMatrix(true, true)
    this.hvile = Object.fromEntries(["hode", "nakke"].map((del) => [del, this[del].getWorldQuaternion(new THREE.Quaternion()).invert()]))
    this.form = this.masker[0].morphTargetDictionary
    this.mikser = new THREE.AnimationMixer(this.kropp)
    this.spill = Object.fromEntries(gltf.animations.map((klipp) => [klipp.name, this.mikser.clipAction(klipp)]))
    for (const navn of ["vis", "vis2", "nikk"]) if (this.spill[navn]) Object.assign(this.spill[navn], { loop: THREE.LoopOnce, clampWhenFinished: true })
    this.naa = null
    this.igjen = 0
    this.blunk = 1 + Math.random() * 3
    this.vekt = new Float32Array(16)
    this.smil = 0.5
    this.sted = new THREE.Vector3()
    this.maal = null
    this.region = undefined
    this.synlig = 0
    this.bevege("ro")
    this.mikser.update(Math.random() * 6)
  }

  bevege(navn, tid = 0.4) {
    if (this.naa === navn) return
    const ny = this.spill[navn]
    if (!ny) return
    ny.reset().setEffectiveWeight(1).play()
    if (this.naa) this.spill[this.naa].crossFadeTo(ny, tid, false)
    this.naa = navn
    this.igjen = ny.getClip().duration - tid
  }

  // Flytt uten å gå, når ingen ser det.
  sett(sted, region) {
    this.sted.set(sted[0], 0, sted[1])
    this.region = region
    this.synlig = 0
    this.maal = null
    this.vend = null
  }

  tegn(delta, camera, { snakker, lytter, tid }) {
    const { holder } = this
    this.synlig = Math.min(1, this.synlig + delta * 3)
    const v = this.sted
    let gaar = false
    if (this.maal) {
      const [dx, dz] = [this.maal[0] - v.x, this.maal[1] - v.z]
      const igjen = Math.hypot(dx, dz)
      if (igjen > 0.04) {
        gaar = true
        const steg = Math.min(igjen, GANGE * delta * Math.min(1, 0.35 + igjen))
        v.x += (dx / igjen) * steg
        v.z += (dz / igjen) * steg
        this.mal = Math.atan2(dx, dz)
      }
    }
    if (!gaar) {
      const til = Math.atan2(camera.position.x - v.x, camera.position.z - v.z)
      this.mal = til + (this.skraa || 0)
    }
    this.vend ??= this.mal
    this.vend += vinkel(this.mal - this.vend) * (1 - Math.exp(-delta * (gaar ? 7 : 4)))
    holder.position.set(v.x, 0, v.z)
    holder.rotation.y = this.vend

    // Hva kroppen gjør.
    this.igjen -= delta
    if (gaar) this.bevege("gaa", 0.25)
    else if (snakker) {
      if (this.vis) {
        this.bevege(this.vis, 0.35)
        this.vis = null
      } else if (!/prat|vis/.test(this.naa) || this.igjen <= 0) {
        const valg = ["prat1", "prat2", "prat3"].filter((navn) => navn !== this.naa)
        this.bevege(valg[Math.floor(Math.random() * valg.length)], 0.5)
      }
    } else if (lytter) this.bevege("lytt", 0.5)
    else if (!/^ro/.test(this.naa) || this.igjen <= 0) this.bevege(this.naa === "ro" ? "ro2" : "ro", 0.6)
    if (!this.still) this.mikser.update(delta)

    // Hodet følger den besøkende.
    holder.updateWorldMatrix(false, true)
    if (!gaar) for (const [del, share] of [["nakke", 0.3], ["hode", 0.62]]) this.se(this[del], this.hvile[del], camera, share)

    // Ansiktet.
    this.blunk -= delta
    if (this.blunk < -0.16) this.blunk = 1.6 + Math.random() * 3.6
    const lukk = this.blunk < 0 ? 1 - Math.abs(this.blunk + 0.08) / 0.08 : 0
    const munn = munnNa(this.id)
    const raskt = 1 - Math.exp(-delta * 24)
    for (let i = 1; i <= 14; i++) {
      const onsket = munn ? ((munn.form === i ? 1 - munn.del : 0) + (munn.neste === i ? munn.del : 0)) * (i === 1 || i === 2 ? 0.85 : 0.25 + 0.85 * munn.styrke) : 0
      this.vekt[i] = mot(this.vekt[i], onsket, raskt)
    }
    this.smil = mot(this.smil, snakker ? 0.5 : 0.85, 1 - Math.exp(-delta * 3))
    const bryn = snakker ? 0.05 + 0.2 * Math.max(0, Math.sin(tid * 1.7) * Math.sin(tid * 0.63 + 1)) : lytter ? 0.2 : 0
    const sett = (maske, navn, verdi) => (maske.morphTargetInfluences[this.form[navn]] = verdi)
    for (const maske of this.masker) {
      for (let i = 1; i <= 14; i++) sett(maske, `v${i}`, this.vekt[i])
      for (const navn of ["blunkV", "blunkH"]) sett(maske, navn, lukk)
      sett(maske, "smil", this.smil * 0.5)
      sett(maske, "smil2", this.smil * 0.4)
      for (const navn of ["kinnV", "kinnH"]) sett(maske, navn, this.smil * 0.4)
      sett(maske, "bryn", bryn)
    }
    this.under.material.opacity = this.synlig
    return this
  }

  se(del, hvile, camera, share) {
    del.getWorldQuaternion(q1)
    const fram = v1.copy(FREMOVER).applyQuaternion(q2.copy(q1).multiply(hvile))
    const til = v2.copy(camera.position).sub(del.getWorldPosition(v3)).normalize()
    const vink = fram.angleTo(til)
    if (vink < 1e-3) return
    q3.setFromUnitVectors(fram, til)
    q3.slerp(q4.identity(), 1 - share * Math.min(1, 0.95 / vink))
    del.parent.getWorldQuaternion(q2)
    del.quaternion.copy(q2.invert().multiply(q3.multiply(q1)))
    del.updateWorldMatrix(false, true)
  }
}

export async function hentVerter(gl, lite, rundt, still) {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  const skarp = Math.min(4, gl.capabilities.getMaxAnisotropy())
  const kept = []
  const keep = (ting) => (kept.push(ting), ting)
  const blob = keep(skygge())
  const verter = await Promise.all(Object.keys(VERTER).map(async (id) => {
    const [gltf, ...deler] = await Promise.all([
      loader.loadAsync(asset(`/verter/${id}.glb`)),
      ...DELER[id].map(async (slag) => {
        const [map, normalMap] = await Promise.all([tekstur(`${id}-${FIL[slag] || slag}`, true, skarp), !lite && (slag === "body" || slag === "head") ? tekstur(`${id}-${slag}-normal`, false, 1) : null])
        keep(map)
        if (normalMap) keep(normalMap)
        return [slag, keep(hud({ map, normalMap, rundt, slag }))]
      }),
    ])
    gltf.scene.traverse((del) => del.isMesh && keep(del.geometry))
    return new Vert(id, gltf, Object.fromEntries(deler), blob, still)
  }))
  return { verter, dispose: () => kept.forEach((ting) => ting.dispose()) }
}
