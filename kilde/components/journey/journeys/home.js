import { HUB, HUB_TALL } from "../kontor/plan.js"
import { k } from "./rig.js"

// Ett bilde: hallen på kontoret. Når noen går inn i en avdeling, er det kontor/Kontor.js som flytter
// kameraet (`eye`), og ikke rullingen.
export const HOME = {
  id: "home",
  poster: "/posters/home.webp",
  posterTall: "/posters/home-tall.webp",
  beats: [{ key: "hero", chapter: "kontor" }],
  chapters: [{ id: "kontor", label: "Kontoret" }],
  sides: {},
  camera: [k(0, HUB.pos, HUB.look, HUB.fov), k(1, HUB.pos, HUB.look, HUB.fov)],
  cameraPortrait: [k(0, HUB_TALL.pos, HUB_TALL.look, HUB_TALL.fov), k(1, HUB_TALL.pos, HUB_TALL.look, HUB_TALL.fov)],
  daylight: [[0, 0]],
  parallax: 0.12,
  sceneMoves: "ride",
  labels: [],
}

export const JOURNEYS = [HOME]
