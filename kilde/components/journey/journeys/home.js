import { nibAt } from "../desk/page.js"
import { LAPTOP } from "../desk/plan.js"
import { stop, timeline } from "./rig.js"

// Turen: pulten full av papirer om kvelden; arkene flyr til hver sin bunke; pennen skriver tilbudet;
// laptopen åpner seg med et svar til kunden; og til slutt hele pulten, ryddet, mens det blir morgen.
const beats = [
  { key: "hero", chapter: "pult" },
  { key: "papirer", chapter: "papirer" },
  { key: "tilbud", chapter: "tilbud" },
  { key: "epost", chapter: "epost" },
  { key: "ferdig", chapter: "ferdig" },
]
const at = timeline(beats)
const PILES = [-4.5, 0.15, 1.6]

export const HOME = {
  id: "home",
  poster: "/posters/home.webp",
  beats,
  chapters: [
    { id: "pult", label: "Pulten" },
    { id: "papirer", label: "Papirene" },
    { id: "tilbud", label: "Tilbudet" },
    { id: "epost", label: "E-posten" },
    { id: "ferdig", label: "Ryddet" },
  ],
  sides: { hero: "right", papirer: "right", tilbud: "right", epost: "right", ferdig: "right" },
  words: { tilbud: [0.26, 0.9] },
  cue: "hero",
  cueText: "scroll, så rydder vi",
  camera: [
    ...stop([1.3, 3.5, 8.6], [1.26, 3.42, 8.35], [0.7, 0.75, -0.4], 42, at("hero", 0), at("hero", 0.8)),
    ...stop([-2.6, 3.1, 6.3], [-2.65, 3.04, 6.15], [-3.0, 0.1, 0.9], 42, at("papirer", 0.2), at("papirer", 0.86)),
    ...stop([0.8, 1.12, 3.94], [0.8, 1.1, 3.9], [1.1, 0.1, 1.8], 34, at("tilbud", 0.12), at("tilbud", 0.9)),
    ...stop([3.0, 1.55, 3.0], [3.02, 1.52, 2.9], [5.86, 1.0, -1.75], 40, at("epost", 0.42), at("epost", 0.92)),
    ...stop([-0.5, 3.9, 9.6], [-0.5, 4.0, 9.9], [-0.35, 0.85, -0.6], 44, at("ferdig", 0.42), at("ferdig", 1)),
  ],
  cameraPortrait: [
    ...stop([0.6, 4.4, 9.6], [0.55, 4.3, 9.4], [-2.1, -0.75, 0.2], 50, at("hero", 0), at("hero", 0.8)),
    ...stop([-4.4, 3.9, 6.9], [-4.4, 3.84, 6.75], [-4.65, -0.55, 1.35], 50, at("papirer", 0.2), at("papirer", 0.86)),
    ...stop([0.35, 2.9, 5.3], [0.36, 2.86, 5.24], [0.81, -0.5, 1.35], 42, at("tilbud", 0.12), at("tilbud", 0.9)),
    ...stop([2.1, 2.3, 4.7], [2.14, 2.27, 4.58], [4.85, -0.15, -1.75], 60, at("epost", 0.42), at("epost", 0.92)),
    ...stop([-1.2, 4.9, 10.6], [-1.2, 5.0, 10.9], [-2.0, -0.6, -0.4], 56, at("ferdig", 0.42), at("ferdig", 1)),
  ],
  daylight: [[0, 0], [at("epost", 0.85), 0], [at("ferdig", 0.5), 1]],
  sunSpin: () => Math.PI,
  lens: {
    focus: [[0, [0, 0.3, 1.2]], [at("papirer", 0.15), PILES], [at("papirer", 0.86), PILES], [at("tilbud", 0.1), nibAt(0.05)], [at("tilbud", 0.9), nibAt(0.9)], [at("epost", 0.28), [LAPTOP.at[0], 1, LAPTOP.at[2] - 0.6]], [at("epost", 0.92), [LAPTOP.at[0], 1, LAPTOP.at[2] - 0.6]], [at("ferdig", 0.4), [0, 0.5, 0]]],
    blur: [[at("hero", 0.6), 0.32], [at("papirer", 0.3), 0.5], [at("tilbud", 0.2), 1], [at("epost", 0.4), 0.75], [at("ferdig", 0.4), 0.3]],
  },
  sceneMoves: "ride",
  labels: [],
}

export const JOURNEYS = [HOME]
