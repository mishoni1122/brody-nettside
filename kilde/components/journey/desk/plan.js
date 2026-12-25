// Where everything stands on the desk, in metres at ten times life: x to the right, z toward the
// visitor, the walnut at y = 0. The world builds most of it from these numbers (world.js) and the
// scene draws what needs a material of its own in the same places (Desk.js). The notebook has a file
// to itself (page.js).
export const TOP = { at: [0, 0, -0.4], wide: 17, deep: 8, border: 0.32 }
export const BLOTTER = { at: [0.25, 0, 1.2], wide: 5.9, deep: 4, high: 0.042, round: 0.16 }

// The lamp: where its foot stands, and the middle of its shade's rim. The tube lies along the shade.
export const LAMP = { foot: [-1.72, 0, -1.95], shade: [-1.6, 3.22, -0.95], long: 2.72, deep: 1.5, high: 0.82, tilt: -0.14 }
export const BULB = [LAMP.shade[0], LAMP.shade[1] + 0.26, LAMP.shade[2]]

export const CUP = { at: [-3.8, 0.05, -0.2], radius: 0.45, high: 0.6, coffee: 0.545 }
export const WELL = { at: [1.02, 0, -1.15], wide: 0.74, high: 0.5, ink: 0.31 }

export const LAPTOP = { at: [4.95, 0, -1.75], turn: -0.42, wide: 3.1, deep: 2.16, high: 0.105, lid: 0.052, foot: 0.02, open: 1.88 }
export const SCREEN = { wide: 2.94, high: 1.84, up: 1.1 } // its middle, up the lid from the hinge

// The window: how far off the glass is, its lower edge and the middles of its bars.
export const WINDOW = { z: -5.6, from: -9, to: 10.2, sill: 0.86, bars: [-6, -0.7, 4.6], rail: 5.5, top: 9.6 }

// How the pen leans: up from the paper, and which way (0 is to the right, a quarter turn the reader).
export const PEN = { rise: 0.86, way: -0.36, long: 1.52 }
