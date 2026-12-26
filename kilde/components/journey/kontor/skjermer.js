// Det som står på skjermene og tavlene i kontoret, tegnet på lerret med sidens egen skrift. Hvert
// bilde finnes for bedrift (b) og entreprenør (g). Tall og navn i eksemplene er oppdiktet.
import { rom } from "@/data/kontor"
import * as THREE from "three"

const face = () => getComputedStyle(document.documentElement).getPropertyValue("--font-display").trim() || "system-ui, sans-serif"
const [INK, GREY, BLUE, PALE, SKY] = ["#14181f", "#3f4858", "#1f4fd8", "#e8eefc", "#7aa2ff"]

function lerret(wide, high) {
  const made = Object.assign(document.createElement("canvas"), { width: wide, height: high })
  const texture = new THREE.CanvasTexture(made)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  const pen = made.getContext("2d")
  const skrift = (size, weight) => (pen.font = `${weight} ${size}px ${face()}`)
  return {
    texture, wide, high, pen,
    rens(color) { pen.fillStyle = color; pen.fillRect(0, 0, wide, high) },
    boks(x, y, w, h, round, color, line) {
      pen.beginPath()
      pen.roundRect(x, y, w, h, round)
      pen.fillStyle = color
      pen.fill()
      if (line) { pen.strokeStyle = line; pen.lineWidth = 3; pen.stroke() }
    },
    // Skriver ordene, over flere linjer der de ikke får plass. Gir tilbake y for neste linje.
    ord(words, x, y, size, { weight = 500, color = INK, max = 1e4, align = "left", line = 1.25 } = {}) {
      skrift(size, weight)
      pen.fillStyle = color
      pen.textAlign = align
      const rows = [""]
      for (const word of words.split(" ")) {
        const next = rows[rows.length - 1] ? `${rows[rows.length - 1]} ${word}` : word
        if (pen.measureText(next).width > max && rows[rows.length - 1]) rows.push(word)
        else rows[rows.length - 1] = next
      }
      rows.forEach((row, at) => pen.fillText(row, x, y + at * size * line))
      return y + rows.length * size * line
    },
    pil(x0, y0, x1, y1, color = BLUE) {
      const way = Math.atan2(y1 - y0, x1 - x0)
      pen.strokeStyle = pen.fillStyle = color
      pen.lineWidth = 6
      pen.lineCap = "round"
      pen.beginPath(); pen.moveTo(x0, y0); pen.lineTo(x1 - Math.cos(way) * 12, y1 - Math.sin(way) * 12); pen.stroke()
      pen.beginPath(); pen.moveTo(x1, y1)
      for (const side of [-1, 1]) pen.lineTo(x1 - Math.cos(way + side * 0.45) * 26, y1 - Math.sin(way + side * 0.45) * 26)
      pen.fill()
    },
  }
}

const TEGN = {
  pult(one, who) {
    const { priser } = rom("pult")[who]
    one.rens("#0e1117")
    one.boks(48, 48, 1184, 330, 28, BLUE)
    one.ord(priser[0][0], 100, 170, 92, { weight: 750, color: "#ffffff" })
    one.ord("60 minutter, live på dine egne oppgaver", 102, 246, 40, { color: "#dbe6ff" })
    one.ord(priser[0][1], 1180, 326, 128, { weight: 800, color: "#ffffff", align: "right" })
    priser.slice(1).forEach(([name, price], at) => {
      const x = 48 + at * 604
      one.boks(x, 410, 580, 262, 28, "#1c222d")
      one.ord(name, x + 40, 474, 38, { weight: 600, color: "#e8eefc", max: 500 })
      one.ord(price, x + 40, 632, 66, { weight: 780, color: SKY })
    })
  },
  moterom(one, who) {
    const { priser } = rom("moterom")[who]
    one.rens("#f6f7f9")
    one.ord("Slik jobber vi sammen", 64, 104, 62, { weight: 780 })
    priser.forEach(([name, price], at) => {
      const y = 150 + at * 108
      one.boks(64, y, 1152, 92, 18, at ? "#ffffff" : BLUE)
      one.ord(String(at + 1), 118, y + 62, 46, { weight: 780, color: at ? BLUE : "#ffffff", align: "center" })
      one.ord(name, 180, y + 60, 42, { weight: 650, color: at ? INK : "#ffffff" })
      one.ord(price, 1180, y + 60, 40, { weight: 650, color: at ? GREY : "#ffffff", align: "right" })
    })
  },
  kunder(one, who) {
    const b = who === "b"
    one.rens("#e4e8ef")
    one.boks(0, 0, 1280, 84, 0, "#0e1117")
    one.ord(b ? "Innboks" : "Første salgsmelding", 44, 56, 38, { weight: 700, color: "#ffffff" })
    one.ord("Eksempel", 1236, 55, 30, { color: SKY, align: "right" })
    const list = b ? [["Anne", "Nytt bad i februar?"], ["Per", "Når kommer varene?"], ["Styret", "Tilbud på vedlikehold"]] : [["Kafé", "Trenger bilder til menyen"], ["Frisør", "Vil ha booking på nett"], ["Butikk", "Ny nettside før jul"]]
    list.forEach(([name, line], at) => {
      one.boks(36, 116 + at * 192, 440, 172, 16, at ? "#ffffff" : PALE, at ? null : BLUE)
      one.ord(name, 64, 180 + at * 192, 40, { weight: 700 })
      one.ord(line, 64, 232 + at * 192, 32, { color: GREY, max: 390, line: 1.15 })
    })
    one.boks(506, 116, 738, 556, 16, "#ffffff")
    one.boks(506, 116, 12, 556, 6, BLUE)
    one.ord("Utkast fra AI", 552, 178, 36, { weight: 700, color: BLUE })
    let y = 250
    for (const line of b ? ["Hei Anne!", "Ja, vi har ledig tid i februar. Vi kommer gjerne på en gratis befaring, så får du en fast pris etterpå.", "Passer det tirsdag klokka 10?"] : ["Hei!", "Jeg så at menyen deres mangler bilder. Jeg fotograferer mat for små kafeer.", "Kan jeg vise dere tre eksempler på torsdag?"]) y = one.ord(line, 552, y, 38, { max: 650, line: 1.3 }) + 18
    one.boks(552, 582, 330, 64, 32, BLUE)
    one.ord("Les over og send", 717, 625, 32, { weight: 650, color: "#ffffff", align: "center" })
  },
  regnskap(one, who) {
    const b = who === "b"
    one.rens("#ffffff")
    one.ord(b ? "Kvitteringer, sortert" : "Budsjett, første år", 52, 90, 54, { weight: 780 })
    one.ord("Eksempel", 1228, 88, 32, { color: GREY, align: "right" })
    const rows = b ? [["Verktøy", "4 280 kr"], ["Drivstoff", "3 150 kr"], ["Kontor", "1 940 kr"], ["Mat på reise", "860 kr"]] : [["Inntekter", "420 000 kr"], ["Utstyr", "65 000 kr"], ["Leie", "48 000 kr"], ["Markedsføring", "30 000 kr"]]
    rows.forEach(([name, sum], at) => {
      one.boks(52, 140 + at * 132, 610, 112, 16, at % 2 ? "#ffffff" : "#eef2fb")
      one.ord(name, 84, 212 + at * 132, 42, { weight: 600 })
      one.ord(sum, 636, 212 + at * 132, 42, { color: GREY, align: "right" })
    })
    const bars = b ? [0.95, 0.7, 0.43, 0.2] : [0.16, 0.34, 0.62, 0.95]
    bars.forEach((share, at) => one.boks(730 + at * 130, 640 - share * 480, 96, share * 480, 12, at === (b ? 0 : 3) ? BLUE : "#b9cbf6"))
    one.boks(716, 640, 520, 5, 2, "#c3cad6")
  },
  salg(one, who) {
    one.rens("#fbfcfd")
    if (who === "b") {
      one.ord("Fra stikkord til tilbud", 56, 104, 62, { weight: 760, color: BLUE })
      ;["Bad, 6 kvm", "Riving", "Nye fliser", "Rørlegger", "Ferdig i mars"].forEach((line, at) => {
        one.boks(60, 162 + at * 98, 22, 22, 11, BLUE)
        one.ord(line, 106, 188 + at * 98, 46, { weight: 550 })
      })
      one.pil(510, 400, 680, 400)
      one.boks(730, 150, 490, 510, 14, "#ffffff", "#b9c4d8")
      one.ord("Tilbud", 772, 226, 54, { weight: 760 })
      ;[0.95, 0.8, 0.9, 0.6].forEach((share, at) => one.boks(772, 268 + at * 46, 400 * share, 18, 9, "#d5dced"))
      ;["Arbeid", "Materialer"].forEach((line, at) => one.ord(line, 772, 508 + at * 50, 36, { color: GREY }))
      one.boks(772, 584, 180, 48, 24, BLUE)
      one.ord("Utkast", 862, 618, 30, { weight: 650, color: "#ffffff", align: "center" })
    } else {
      one.ord("De første 30 dagene", 56, 104, 62, { weight: 760, color: BLUE })
      ;[["Uke 1", "Snakk med fem kunder"], ["Uke 2", "Plan og budsjett"], ["Uke 3", "Navn og nettside"], ["Uke 4", "Første salg"]].forEach(([week, line], at) => {
        one.boks(56, 154 + at * 134, 1168, 112, 18, at === 3 ? BLUE : "#eaf0fd")
        one.ord(week, 92, 226 + at * 134, 46, { weight: 760, color: at === 3 ? "#ffffff" : BLUE })
        one.ord(line, 300, 226 + at * 134, 46, { weight: 550, color: at === 3 ? "#ffffff" : INK })
      })
    }
  },
  oppsett(one, who) {
    if (who === "b") {
      one.rens("#0e1117")
      one.ord("Slik flyter en henvendelse", 56, 100, 56, { weight: 760, color: "#ffffff" })
      const steps = [["Kunden", "skriver til dere", 56, 190], ["AI", "lager et utkast", 684, 190], ["Dere", "leser over", 684, 450], ["Svaret", "går ut", 56, 450]]
      steps.forEach(([name, line, x, y], at) => {
        one.boks(x, y, 540, 190, 24, at === 1 ? BLUE : "#1c222d")
        one.ord(name, x + 40, y + 86, 58, { weight: 760, color: "#ffffff" })
        one.ord(line, x + 40, y + 144, 40, { color: at === 1 ? "#dbe6ff" : "#a9b5c9" })
      })
      one.pil(604, 285, 676, 285, SKY)
      one.pil(954, 388, 954, 442, SKY)
      one.pil(676, 545, 604, 545, SKY)
    } else {
      one.rens("#dfe5f0")
      one.boks(40, 36, 1200, 648, 20, "#ffffff")
      one.boks(40, 36, 1200, 76, 20, "#0e1117")
      ;["#ff6b5e", "#f5bf4f", "#5ec46a"].forEach((color, at) => one.boks(72 + at * 40, 62, 24, 24, 12, color))
      one.ord("Kaffe på hjørnet", 96, 250, 76, { weight: 780, max: 560, line: 1.1 })
      one.ord("Nybrent hver morgen", 98, 440, 40, { color: GREY })
      one.boks(96, 500, 290, 80, 40, BLUE)
      one.ord("Se menyen", 241, 553, 38, { weight: 650, color: "#ffffff", align: "center" })
      one.boks(700, 156, 496, 480, 20, "#b98d62")
      one.boks(800, 300, 260, 220, 40, "#ffffff")
      one.pen.strokeStyle = "#ffffff"
      one.pen.lineWidth = 26
      one.pen.beginPath(); one.pen.arc(1060, 390, 54, -1.4, 1.4); one.pen.stroke()
      one.boks(820, 312, 220, 30, 15, "#5a3822")
      one.ord("Eksempel", 1204, 88, 32, { color: SKY, align: "right" })
    }
  },
}

// Navnet på en dør, så stort det får plass på én linje.
const DORER = ["kunder", "regnskap", "moterom", "salg", "oppsett"]
function dor(one, id, who) {
  const { navn } = rom(id)[who]
  one.pen.clearRect(0, 0, one.wide, one.high)
  if (id === "moterom") one.rens(BLUE)
  one.pen.font = `700 100px ${face()}`
  const size = Math.min(178, (100 * one.wide * 0.95) / one.pen.measureText(navn).width)
  one.ord(navn, one.wide / 2, one.high / 2 + size * 0.35, size, { weight: 700, color: "#ffffff", align: "center" })
}

export function lagSkjermer(changed) {
  const alle = Object.fromEntries([...Object.keys(TEGN).map((id) => [id, lerret(1280, 720)]), ...DORER.map((id) => [`dor-${id}`, lerret(1024, 256)])])
  let who = "b"
  let borte = false
  const draw = () => {
    if (borte) return
    for (const [id, one] of Object.entries(alle)) {
      one.pen.textBaseline = "alphabetic"
      if (TEGN[id]) TEGN[id](one, who)
      else dor(one, id.slice(4), who)
      one.texture.needsUpdate = true
    }
    changed()
  }
  return {
    bilder: Object.fromEntries(Object.entries(alle).map(([id, one]) => [id, one.texture])),
    vis(next) {
      who = next
      draw()
      document.fonts?.load(`600 40px ${face()}`).then(() => document.fonts.ready).then(draw).catch(() => {})
    },
    dispose() {
      borte = true
      for (const { texture } of Object.values(alle)) texture.dispose()
    },
  }
}
