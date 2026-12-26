// Finner svaret på et spørsmål ved å lete etter ordene i data/verter.mjs. Alt skjer i nettleseren.
import { SVAR, TIL_ROM } from "../../../data/verter.mjs"

const rens = (tekst) => ` ${tekst.toLowerCase().replace(/[^a-zæøåé0-9 -]/g, " ").replace(/\s+/g, " ").trim()} `
// Korte ord må stemme helt. Lengre ord holder det at begynner likt («regnskap» i «regnskapet»).
const treff = (tekst, ord) => tekst.includes(ord.length <= 3 ? ` ${ord} ` : ` ${ord}`)
const VEKT = { gratis: 3, hei: 0.4, takk: 0.35, ekte: 1.2, tid: 0.9, hjelp: 0.6 }

export function finnSvar(sporsmal) {
  const tekst = rens(sporsmal)
  let best = { poeng: 0, id: "uforstatt", rom: null }
  const prov = (ord, vekt, funnet) => {
    const poeng = vekt * ord.reduce((sum, ett) => sum + (treff(tekst, ett) ? ett.length : 0), 0)
    if (poeng > best.poeng) best = { poeng, id: null, rom: null, ...funnet }
  }
  for (const { id, ord } of SVAR) prov(ord, VEKT[id] || 1, { id })
  for (const [rom, ord] of Object.entries(TIL_ROM)) prov(ord, 1, { rom })
  return { id: best.id, rom: best.rom }
}
