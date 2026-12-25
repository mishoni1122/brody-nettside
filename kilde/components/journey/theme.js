// The site's look, in one place: its colours, the light along the journey, its fonts. Everything
// that draws reads from here: how the world is shaded (world/style.js), the sky and light
// (light.js), and the page's own colours (written out as CSS variables by app/layout.js).
//
// The themes below are placeholders to start from. A real site's theme is designed from its own
// brief: its brand colours where it has them, its subject and the mood it is after where it does
// not. Add each candidate here, compare them on the page (the bar at the foot of the page, or
// ?theme=name), and when one is chosen delete the rest and the picker.
//
// Plain JavaScript with no imports, so the tests can load it in Node.

const channels = (hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16))
const toHex = (rgb) => "#" + rgb.map((value) => Math.round(Math.min(255, Math.max(0, value))).toString(16).padStart(2, "0")).join("")
// A colour part of the way from one to another.
export const mix = (from, to, amount) => {
  const a = channels(from)
  const b = channels(to)
  return toHex(a.map((value, index) => value + (b[index] - value) * amount))
}

// How well two colours read against each other, 1 to 21 (WCAG): body text wants 4.5 or more.
export function contrast(one, other) {
  const light = (hex) => {
    const [r, g, b] = channels(hex).map((value) => (value / 255 <= 0.04045 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const [high, low] = [light(one), light(other)].sort((a, b) => b - a)
  return (high + 0.05) / (low + 0.05)
}

// A theme's light is a run of stops, each at a point u from 0 to 1, and each stop a "look": the
// sky, the sun, the fill light and the haze at one hour. A look never holds the colour of a
// thing: things keep their own paint and only the light changes. A journey's `daylight` says
// where along the theme's stops a page stands, and the page's tone follows the look's `ui`.
//   skyTop, skyHorizon  the sky overhead, and at its foot
//   glow                what the sky takes on round the sun
//   sun, sunSize        the disc, and how large: 0.0008, or 0 for none
//   key, light          the sun's colour on things, and how strong: 2 by day, 0.3 for a moon
//   sunY                how high it stands: 0.05 at either end of the day, 0.3 by nine, 0.9 overhead
//   ambient, bounce     how far the sky fills the shadows, and the colour that comes up off the ground
//   fog                 the colour far things go
//   stars, glowLife     how much the stars show, and light of things' own: 1 at night, 0 at noon
//   ui                  the page over it: 0 pale words on the picture, 1 dark words on a pale one
//
// Six hours out of doors that are known to work. The brand's colours belong to the page and to what is
// built, and hardly ever to the sky: a green sky is a sick one.
export const HOURS = {
  morning: {
    skyTop: "#1f5a9c", skyHorizon: "#cddde2", glow: "#e6ead9", sun: "#fff6e2", sunSize: 0.0009, stars: 0,
    key: "#ffe0a8", bounce: "#55604c", fog: "#a9c2cc", light: 1.9, ambient: 0.72, glowLife: 0.6, ui: 0, sunY: 0.14,
  },
  noon: {
    skyTop: "#1457a6", skyHorizon: "#b4d2e6", glow: "#dbe6e6", sun: "#fffdf6", sunSize: 0.0008, stars: 0,
    key: "#fff8ee", bounce: "#5f6a5c", fog: "#a0c0d6", light: 2.1, ambient: 0.86, glowLife: 0.1, ui: 0, sunY: 0.42,
  },
  afternoon: {
    skyTop: "#2f6ba3", skyHorizon: "#e2dcc0", glow: "#ffe6ac", sun: "#fff0c8", sunSize: 0.0012, stars: 0,
    key: "#ffcf86", bounce: "#6a6350", fog: "#c3bfa6", light: 2.3, ambient: 0.66, glowLife: 0.4, ui: 0, sunY: 0.1,
  },
  dusk: {
    skyTop: "#17305c", skyHorizon: "#86a0b4", glow: "#e8c98e", sun: "#f4dca4", sunSize: 0.00002, stars: 0.15,
    key: "#a9c2e2", bounce: "#2f3f4e", fog: "#5b7690", light: 0.3, ambient: 0.8, glowLife: 1, ui: 0, sunY: 0.12,
  },
  night: {
    skyTop: "#040a18", skyHorizon: "#1b3150", glow: "#274469", sun: "#dfe9f6", sunSize: 0.0006, stars: 1,
    key: "#a7c6f2", bounce: "#0f1a26", fog: "#14253b", light: 0.42, ambient: 0.4, glowLife: 1, ui: 0, sunY: 0.36,
  },
  overcast: {
    skyTop: "#8ea2b0", skyHorizon: "#cfd8dc", glow: "#dfe4e4", sun: "#eef2f2", sunSize: 0, stars: 0,
    key: "#e6eef2", bounce: "#6a7070", fog: "#b3c0c6", light: 0.55, ambient: 1.35, glowLife: 0.4, ui: 0, sunY: 0.6,
  },
}

// A run of them, evenly spaced: hours("morning", "noon"). An hour with something of the theme's own
// is ["dusk", { fog: "#46505c" }]. A room, the sea bed and space have looks of their own, written by
// hand: start from the theme of the example nearest them.
export const hours = (...run) =>
  run.map((entry, index) => {
    const [name, own] = [entry].flat()
    return [run.length > 1 ? index / (run.length - 1) : 0, { ...HOURS[name], ...own }]
  })

const SYSTEM = { display: 'system-ui, "Segoe UI", "Helvetica Neue", sans-serif', mono: 'ui-monospace, "SFMono-Regular", Consolas, monospace' }

// A theme:
//   label    its name in the picker, in a word or two. The picker marks the default itself, so
//            no "(recommended)" here. `why` is the line that says what it is for.
//   style    how things in the world are shaded: "matte", "faceted" or "toon" (world/style.js)
//   accent   the signal colour, for links and the primary button, kept exact (a brand's own
//            colour stays the brand's). The button's text is ink or paper, whichever reads
//            better on it (onAccent); where neither reads at 4.5:1, a mid-tone brand colour, the
//            button alone is taken lighter or darker until it does (button, below), and so is a
//            link on a dark panel.
//   button   [fill, text] of the primary button, where it is a thing out of the scene (a ticket, a
//            slate, an enamel plate) or the brand has a button of its own, and not the accent's.
//   page     any more colours the page needs, by name: { seal: "#b8301c" } is --j-seal in the
//            stylesheets.
//   main, deep, soft, tint
//            the brand's own colours, strong to pale: the page's quieter marks (the notes'
//            pen is main by day, soft by night), and paints for a world.
//   card, city, glass, ground
//            paints a world may build with: the surfaces of built things, structures seen
//            together or far off, glazing, and the ground. A world of real places (a valley,
//            a temple, a cafe) mostly has colours of its own (world.js), and takes only a few.
//   ink, paper   the page's dark and light: copy, panels, the header
//   night    the page's background before the scene is up, and where WebGL is not to be had
//   light    the journey's light (hours, above, or stops written by hand)
//   fonts    CSS font-family values: `display` for headings, `body` for running text (display
//            where it is not given), `mono` for labels. `note` is the notes pinned to the scene;
//            a handwriting font there changes the site's character a great deal, so it is a
//            choice, not a default.
export const THEMES = {
  brody: {
    label: "Brody",
    why: "Brody 4.0-paletten: blå, nesten svart og lys grå, rundt en varm lampe på valnøtt.",
    style: "matte",
    accent: "#7aa2ff", main: "#1f4fd8", deep: "#15358f", soft: "#d3def8", tint: "#dfe8ff", glass: "#7f9fcd",
    button: ["#1f4fd8", "#ffffff"],
    card: "#ffffff", city: "#c3cad6", ground: "#2c1d14", ink: "#14181f", paper: "#f6f7f9", night: "#0e1117",
    // Kveld ved lampen, og morgen når pulten er ryddet.
    light: [[0, {
      skyTop: "#0a1220", skyHorizon: "#1b2a42", glow: "#202c40", sun: "#0b1218", sunSize: 0.00002, stars: 0,
      key: "#7fa9dc", bounce: "#2a1c12", fog: "#0a0f16",
      light: 1, ambient: 0.42, glowLife: 1, ui: 0, sunY: 0.62,
    }], [1, {
      skyTop: "#7da4dc", skyHorizon: "#ffdcb8", glow: "#ffd9ae", sun: "#0b1218", sunSize: 0.00002, stars: 0,
      key: "#ffe2bd", bounce: "#4a382a", fog: "#8796ae",
      light: 1.6, ambient: 1.15, glowLife: 1, ui: 0, sunY: 0.62,
    }]],
    fonts: { display: "var(--font-display), system-ui, sans-serif", body: "var(--font-display), system-ui, sans-serif", mono: SYSTEM.mono, note: "var(--font-display), system-ui, sans-serif" },
  },
}

// The theme the site ships with. `new-site.cjs --theme name` writes this line.
export const DEFAULT_THEME = "brody"

// While themes are being compared, one can be asked for with ?theme=name, and the picker keeps
// the choice for the visit. A world's colours and its shading are fixed when the page loads,
// which is why a change of theme reloads the page.
export const STORE = "journey-theme"
function asked() {
  if (typeof window === "undefined") return null
  try {
    return new URLSearchParams(window.location.search).get("theme") || window.sessionStorage.getItem(STORE)
  } catch {
    return null
  }
}
export const THEME_ID = THEMES[asked()] ? asked() : DEFAULT_THEME
export const THEME = THEMES[THEME_ID]

// The theme's paints, for a world that builds with the brand's own colours: import { PAINT }.
export const PAINT = (({ card, city, accent, ink, main, deep, soft, tint, glass, ground }) => ({ card, city, accent, ink, main, deep, soft, tint, glass, ground }))(THEME)

// The text set on the accent (the primary button): ink or paper, whichever reads better on it.
export const onAccent = ({ accent, ink, paper }) => (contrast(ink, accent) >= contrast(paper, accent) ? ink : paper)

// A theme as CSS variables, for the page: the stylesheets hold no colour of their own.
const triplet = (hex) => channels(hex).join(" ")
// A colour taken toward another until it reads against a ground.
const readable = (colour, toward, ground, least = 4.5) => {
  let out = colour
  for (let step = 1; step <= 10 && contrast(out, ground) < least; step++) out = mix(colour, toward, step / 10)
  return out
}

// The primary button, [fill, text]: the theme's own pair, or the accent with ink or paper on it, the
// fill taken away from its text only as far as reading needs.
export function button(theme) {
  if (theme.button) return theme.button
  const on = onAccent(theme)
  return [readable(theme.accent, on === theme.ink ? theme.paper : theme.ink, on), on]
}
export function themeCss(theme) {
  const { accent, main, soft, ink, paper, night, light, fonts } = theme
  const [fill, onFill] = button(theme)
  const ink2 = mix(ink, paper, 0.08)
  const paper2 = mix(paper, "#ffffff", 0.4)
  const first = light[0][1]
  const last = light[light.length - 1][1]
  const set = {
    ...Object.fromEntries(Object.entries(theme.page || {}).map(([name, colour]) => [`--j-${name}`, colour])),
    "--j-accent": accent,
    "--j-accent-rgb": triplet(accent),
    "--j-button": fill,
    "--j-on-button": onFill,
    "--j-accent-deep": readable(mix(accent, ink, 0.45), ink, paper),
    "--j-accent-light": readable(accent, paper, ink2),
    "--j-main": main,
    "--j-main-rgb": triplet(main),
    "--j-main-deep": readable(mix(main, ink, 0.2), ink, paper2),
    "--j-soft-rgb": triplet(soft),
    "--j-ink": ink,
    "--j-ink-rgb": triplet(ink),
    "--j-ink-2": ink2,
    "--j-ink-2-rgb": triplet(ink2),
    "--j-ink-3": mix(ink, paper, 0.18),
    "--j-ink-muted": readable(mix(ink, paper, 0.42), ink, paper),
    "--j-paper": paper,
    "--j-paper-rgb": triplet(paper),
    "--j-paper-2": paper2,
    "--j-paper-2-rgb": triplet(paper2),
    "--j-paper-3": mix(paper, ink, 0.14),
    "--j-paper-muted": readable(mix(paper, ink, 0.38), paper, ink2),
    "--j-night": night,
    "--j-night-rgb": triplet(night),
    // What stands behind the canvas until the scene is up: the sky of the hour, as a gradient.
    "--j-veil-0": mix(first.skyTop, first.skyHorizon, 0.5),
    "--j-veil-1": first.skyHorizon,
    "--j-veil-2": mix(first.skyHorizon, "#ffffff", 0.12),
    "--j-veil-day-0": last.skyTop,
    "--j-veil-day-1": mix(last.skyTop, last.skyHorizon, 0.6),
    "--j-veil-day-2": last.skyHorizon,
    "--display": fonts.display,
    "--body": fonts.body || fonts.display,
    "--mono": fonts.mono,
    "--j-note-font": fonts.note,
  }
  return Object.entries(set).map(([name, value]) => `${name}:${value}`).join(";")
}

// Every theme's variables: the shipped one on :root, the rest for when they are asked for.
export const themeStyles = () => [`:root{${themeCss(THEMES[DEFAULT_THEME])}}`, ...Object.entries(THEMES).filter(([id]) => id !== DEFAULT_THEME).map(([id, theme]) => `:root[data-theme="${id}"]{${themeCss(theme)}}`)].join("\n")
