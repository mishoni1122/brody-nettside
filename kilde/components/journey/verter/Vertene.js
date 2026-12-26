"use client"

// Panelet for samtalen med vertene: start, det de sier som tekst, mikrofon, skrivefelt og forslag.
import { useEffect, useRef, useState } from "react"
import { SVAR, VERTER } from "@/data/verter.mjs"
import { useModus } from "@/components/site/modus"
import { asset } from "../asset"
import { gaTil, hvor, useBesok } from "../kontor/besok"
import { paVei } from "../kontor/gange"
import { avslutt, begynn, demp, fortell, gikk, kanLytte, lytt, settModus, sluttALytte, spor, svar, useSamtale } from "./samtale"

const Ikon = ({ d }) => <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d={d} /></svg>
const MIK = "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"
const LYD = "M4 9.5v5h3.5L12 18.5v-13L7.5 9.5ZM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"
const STUM = "M4 9.5v5h3.5L12 18.5v-13L7.5 9.5ZM16 9.5l5 5M21 9.5l-5 5"
const FORSLAG = SVAR.filter(({ kort }) => kort)

export default function Vertene() {
  const her = useBesok()
  const modus = useModus()
  const { aktiv, vert, tekst, snakker, lytter, hort, feil, lenke, dempet } = useSamtale()
  const [mik, setMik] = useState(false)
  const [rekke, setRekke] = useState(0)
  const felt = useRef(null)
  const forste = useRef(true)

  useEffect(() => setMik(kanLytte()), [])
  useEffect(() => settModus(modus === "grunder" ? "g" : "b"), [modus])
  useEffect(() => () => avslutt(), [])
  // Verten begynner å fortelle når den besøkende er framme i rommet.
  useEffect(() => {
    if (forste.current) {
      forste.current = false
      return undefined
    }
    gikk()
    if (!her) return undefined
    let igjen = 0
    const sjekk = () => (paVei() ? (igjen = setTimeout(sjekk, 120)) : hvor() === her && fortell(her))
    igjen = setTimeout(sjekk, 350)
    return () => clearTimeout(igjen)
  }, [her, modus])

  if (!aktiv) {
    return (
      <button type="button" className="vert-start" onClick={begynn}>
        <span className="vert-hoder" aria-hidden="true">{Object.keys(VERTER).map((id) => <img key={id} src={asset(`/verter/${id}.webp`)} alt="" width="48" height="48" />)}</span>
        <span><b>Snakk med vertene våre</b><small>Tre AI-verter viser deg rundt, med lyd</small></span>
      </button>
    )
  }
  const send = (event) => {
    event.preventDefault()
    const sporsmal = felt.current.value
    felt.current.value = ""
    spor(sporsmal)
  }
  const knapper = [0, 1].map((i) => FORSLAG[(rekke + i) % FORSLAG.length])
  return (
    <section className="vert" aria-label="Samtale med AI-vertene" data-snakker={snakker ? "" : undefined}>
      <header>
        <img src={asset(`/verter/${vert}.webp`)} alt="" width="48" height="48" />
        <p><b>{VERTER[vert].navn}</b><small>AI-vert</small></p>
        <button type="button" onClick={demp} aria-pressed={dempet} aria-label={dempet ? "Slå på lyden" : "Slå av lyden"}><Ikon d={dempet ? STUM : LYD} /></button>
        <button type="button" onClick={avslutt} aria-label="Avslutt samtalen"><Ikon d="M6 6 18 18M18 6 6 18" /></button>
      </header>
      {hort && <p className="vert-hort"><span>Du:</span> {hort}</p>}
      <p className="vert-tekst" aria-live="polite">{lytter ? "Jeg hører etter … Nettleseren gjør talen din om til tekst." : feil || tekst || "Hva lurer du på?"}</p>
      {lenke && !lytter && <a className="btn g" href={modus === "grunder" ? "#g-bestill" : "#bestill"} onClick={() => gaTil(null)}>Til skjemaet</a>}
      <div className="vert-forslag">
        {knapper.map(({ id, kort }) => <button key={id} type="button" onClick={() => { setRekke((nr) => nr + 1); sluttALytte(); svar(id) }}>{kort}</button>)}
      </div>
      <form onSubmit={send}>
        {mik && <button type="button" className="vert-mik" aria-pressed={lytter} onClick={() => (lytter ? sluttALytte() : lytt())} aria-label={lytter ? "Slutt å lytte" : "Spør med stemmen"}><Ikon d={MIK} /></button>}
        <input ref={felt} name="sporsmal" type="text" autoComplete="off" enterKeyHint="send" maxLength={200} aria-label="Skriv et spørsmål" placeholder={mik ? "Snakk, eller skriv her" : "Skriv et spørsmål"} />
        <button type="submit" className="vert-send" aria-label="Send spørsmålet"><Ikon d="M5 12h14M13 6l6 6-6 6" /></button>
      </form>
    </section>
  )
}
