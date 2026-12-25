// Skjermen på laptopen: en henvendelse fra en kunde, og svarutkastet som skrives mens siden rulles.
// Eksempelet er oppdiktet.
import { canvas, face, whenSet } from "./letters"

const INN = ["Hei! Vi skal pusse opp badet og lurer på om", "dere har tid i februar. Hva koster det omtrent?", "Hilsen Anne"]
const UT = ["Hei Anne!", "", "Takk for henvendelsen. Ja, vi har ledig tid i", "februar. Vi kommer gjerne på en gratis befaring,", "så får du en fast pris etterpå.", "", "Passer det tirsdag klokka 10?"]
const LENGDE = UT.join("").length

export function mailScreen(changed) {
  const { texture, wide, high, pen } = canvas(1280, 800)
  let share = 0
  let shown = -1
  const text = (words, x, y, size, weight, color) => {
    pen.font = `${weight} ${size}px ${face()}`
    pen.fillStyle = color
    pen.fillText(words, x, y)
  }
  const box = (x, y, w, h, round, fill) => {
    pen.beginPath()
    pen.roundRect(x, y, w, h, round)
    pen.fillStyle = fill
    pen.fill()
  }
  const draw = () => {
    pen.textBaseline = "alphabetic"
    pen.fillStyle = "#e4e8ef"
    pen.fillRect(0, 0, wide, high)
    pen.fillStyle = "#0e1117"
    pen.fillRect(0, 0, wide, 76)
    text("Innboks", 48, 50, 32, 700, "#ffffff")
    text("1 ny henvendelse", 1000, 49, 26, 500, "#7aa2ff")
    box(48, 108, 1184, 214, 16, "#ffffff")
    text("Anne", 80, 158, 30, 700, "#14181f")
    text("Nytt bad i februar?", 172, 158, 30, 500, "#4c5666")
    INN.forEach((line, at) => text(line, 80, 208 + at * 40, 30, 400, "#14181f"))
    box(48, 350, 1184, 410, 16, "#ffffff")
    box(48, 350, 10, 410, 5, "#1f4fd8")
    text("Svarutkast fra AI", 92, 402, 28, 700, "#1f4fd8")
    let left = Math.round(share * LENGDE)
    UT.forEach((line, at) => {
      const part = line.slice(0, Math.max(0, left))
      left -= line.length
      const y = 450 + at * 34
      text(part, 92, y, 30, 400, "#14181f")
      if (left < 0 && part.length + left + (line.length - part.length) >= 0 && part.length < line.length) {
        pen.fillStyle = "#1f4fd8"
        pen.fillRect(96 + pen.measureText(part).width, y - 25, 4, 32)
        left = -1e6
      }
    })
    if (share >= 1) {
      box(92, 694, 300, 50, 25, "#1f4fd8")
      text("Les over og send", 128, 728, 26, 600, "#ffffff")
    }
    texture.needsUpdate = true
    changed()
  }
  whenSet(draw)
  return {
    texture,
    show(next) {
      const now = Math.round(next * LENGDE)
      if (now === shown) return
      shown = now
      share = next
      draw()
    },
  }
}
