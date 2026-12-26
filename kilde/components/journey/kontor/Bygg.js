// Henter det ferdige kontoret (public/kontor): formene i kontor.glb, og bildene av materialene og av
// lyset. Lyset er regnet ut på forhånd: store flater har et lyskart (lys-*.webp), og alt annet har
// lyset i hvert punkt (_lys). Her legges det på, sammen med det blanke gir tilbake av rommet rundt.
import * as THREE from "three"
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import { asset } from "../asset"
import { MIRROR, MIRROR_HEAD, mirrorUniforms } from "../world/mirror"

const STED = "/kontor/"
const PUNKTLYS = 6 // det sterkeste lyset et punkt kan ha i filen

async function bilde(navn) {
  const image = new Image()
  image.crossOrigin = "anonymous" // også når siden ligger i en ramme uten egen adresse
  image.src = asset(`${STED}${navn}.webp`)
  await image.decode()
  return image
}
async function tekstur(navn, { farge = false, gjenta = false, skarp = 1 } = {}) {
  const texture = new THREE.Texture(await bilde(navn))
  if (farge) texture.colorSpace = THREE.SRGBColorSpace
  if (gjenta) texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.flipY = false
  texture.anisotropy = skarp
  texture.needsUpdate = true
  return texture
}

// Et bilde av rommet hele veien rundt, som det blanke speiler.
async function omgivelse(gl, navn, styrke) {
  const image = await bilde(`pano-${navn}`)
  const canvas = document.createElement("canvas")
  canvas.width = image.naturalWidth
  canvas.height = image.naturalHeight
  const pen = canvas.getContext("2d", { willReadFrequently: true })
  pen.drawImage(image, 0, 0)
  const from = pen.getImageData(0, 0, canvas.width, canvas.height).data
  const light = new Float32Array(from.length)
  for (let at = 0; at < from.length; at += 4) {
    // (Raden øverst i bildet er den siste i en tekstur av tall.)
    const row = canvas.height - 1 - Math.floor(at / 4 / canvas.width)
    const to = (row * canvas.width + ((at / 4) % canvas.width)) * 4
    for (let axis = 0; axis < 3; axis++) light[to + axis] = (from[at + axis] / 255) ** 2 * styrke
    light[to + 3] = 1
  }
  const map = new THREE.DataTexture(light, canvas.width, canvas.height, THREE.RGBAFormat, THREE.FloatType)
  map.mapping = THREE.EquirectangularReflectionMapping
  map.minFilter = map.magFilter = THREE.LinearFilter
  map.needsUpdate = true
  const maker = new THREE.PMREMGenerator(gl)
  const made = maker.fromEquirectangular(map)
  maker.dispose()
  map.dispose()
  return made
}

const VERT = `
  #ifdef I_PUNKT
    attribute vec4 _lys;
  #endif
  varying vec3 vLys;
  varying vec2 vKart;
  varying vec3 vSted;
`
const FRAG = `
  uniform sampler2D uKart;
  uniform float uStyrke;
  varying vec3 vLys;
  varying vec2 vKart;
  varying vec3 vSted;
`
// Lyset som er regnet ut, i stedet for lamper. Der det er mørkt, speiles det også mindre.
const LYS = `
  #ifdef I_PUNKT
    vec3 bakt = vLys;
  #else
    vec3 bakt = texture2D(uKart, vKart).rgb;
    bakt *= bakt * uStyrke;
  #endif
  irradiance = bakt * PI;
  iblIrradiance = vec3(0.0);
  float lyst = clamp(dot(bakt, vec3(0.3, 0.6, 0.1)) * 2.2, 0.08, 1.0);
  radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness) * lyst;
  #ifdef I_GULV
    float speil = journeyLevel(vSted, vec3(0.0, 1.0, 0.0));
    if (speil > 0.0) radiance = mix(radiance, journeyReflected(vSted, vec3(0.0), 0.2), speil);
  #endif
`
function materiale({ c, r, m = 0, map = null, normalMap = null, kart = null, styrke = 1, rundt, gulv = false }) {
  const made = new THREE.MeshStandardMaterial({ color: new THREE.Color().setRGB(...(map ? [1, 1, 1] : c)), roughness: r, metalness: m, map, normalMap, envMap: rundt.texture })
  if (gulv) made.envMapIntensity = 1
  const speiler = gulv && MIRROR.on
  made.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, { uKart: { value: kart }, uStyrke: { value: styrke } }, speiler ? mirrorUniforms() : {})
    const defines = `${kart ? "" : "#define I_PUNKT\n"}${speiler ? "#define I_GULV\n" : ""}`
    shader.vertexShader = defines + shader.vertexShader
      .replace("#include <common>", `#include <common>\n${kart ? "attribute vec2 uv1;\n" : ""}${VERT}`)
      .replace("#include <project_vertex>", `#include <project_vertex>
        vSted = (modelMatrix * vec4(transformed, 1.0)).xyz;
        ${kart ? "vKart = uv1; vLys = vec3(0.0);" : `vKart = vec2(0.0); vLys = _lys.rgb * _lys.rgb * ${PUNKTLYS.toFixed(1)};`}`)
    shader.fragmentShader = defines + shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${FRAG}\n${speiler ? MIRROR_HEAD : ""}`)
      .replace("#include <lights_fragment_maps>", LYS)
  }
  made.customProgramCacheKey = () => `kontor-${Boolean(kart)}-${speiler}`
  return made
}

export async function hentBygg(gl, lite) {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  const [om, gltf] = await Promise.all([fetch(asset(`${STED}kontor.json`)).then((answer) => answer.json()), loader.loadAsync(asset(`${STED}kontor.glb`))])
  const skarp = Math.min(lite ? 4 : 8, gl.capabilities.getMaxAnisotropy())
  const kept = []
  const keep = (thing) => (kept.push(thing), thing)
  const hent = async (names, how) => Object.fromEntries(await Promise.all([...new Set(names)].map(async (navn) => [navn, keep(await how(navn))])))
  const mats = Object.values(om.mat)
  const [maps, normals, kart, hall, rom] = await Promise.all([
    hent(mats.flatMap(({ t }) => t || []), (navn) => tekstur(navn, { farge: true, gjenta: true, skarp })),
    hent(lite ? [] : mats.flatMap(({ n }) => n || []), (navn) => tekstur(navn, { gjenta: true })),
    hent(Object.keys(om.lys), (navn) => tekstur(`lys-${navn}`)),
    omgivelse(gl, "hall", om.pano.hall),
    omgivelse(gl, "rom", om.pano.rom),
  ])
  keep(hall)
  keep(rom)
  const made = new Map()
  const stoff = (navn, sone) => {
    const key = `${navn}|${sone}`
    if (!made.has(key)) {
      const { c, r, m, g, t, n } = om.mat[navn]
      made.set(key, keep(g
        ? new THREE.MeshBasicMaterial({ map: maps[t] || null, color: new THREE.Color().setRGB(...c).multiplyScalar(Math.min(g, 3.2)) })
        : materiale({ c, r, m, map: maps[t], normalMap: normals[n], kart: kart[sone], styrke: om.lys[sone], rundt: ["kunder", "regnskap", "moterom", "salg", "oppsett"].includes(sone) ? rom : hall, gulv: navn === "gulv" })))
    }
    return made.get(key)
  }
  const fast = new THREE.Group()
  const dorer = {}
  for (const node of [...gltf.scene.children]) {
    const [slag, ...rest] = node.name.split("-")
    const sone = rest.join("-")
    node.traverse((part) => {
      if (!part.isMesh) return
      keep(part.geometry)
      part.material = stoff(part.material.name, slag === "L" ? sone : "")
    })
    if (sone.startsWith("dor-")) {
      const holder = new THREE.Group()
      holder.add(node)
      dorer[sone.slice(4)] = holder
    } else fast.add(node)
  }
  // Glasset legger bare til det som speiles i det.
  const glass = keep(new THREE.MeshStandardMaterial({ color: "#000000", roughness: 0.02, metalness: 0, envMap: hall.texture, envMapIntensity: 0.55, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide }))
  return { fast, dorer, glass, rundt: { hall, rom }, dispose: () => kept.forEach((thing) => thing.dispose()) }
}
