"use client"

import { useState } from "react"
import { G } from "./lister"

const nok = new Intl.NumberFormat("nb-NO")
const komma = (tall) => String(+tall.toFixed(1)).replace(".", ",")

export function Demoer({ liste }) {
  return (
    <ul className="demos">
      {liste.map(([navn, tekst, , gevinst]) => (
        <li key={navn}><h3>{navn}</h3><p>{tekst}</p><span>{gevinst}</span></li>
      ))}
    </ul>
  )
}

export function Priser({ liste }) {
  return (
    <ol className="priser">
      {liste.map(([steg, navn, tekst, pris, gratis]) => (
        <li key={navn} className={gratis ? "gratis" : undefined}>
          <span className="steg">{steg}</span><h3>{navn}</h3><p>{tekst}</p><b>{pris}</b>
        </li>
      ))}
    </ol>
  )
}

export function Svar({ liste }) {
  return (
    <div>
      {liste.map(([sporsmal, svar], nr) => (
        <details key={sporsmal} open={nr === 0}><summary>{sporsmal}</summary><p>{svar}</p></details>
      ))}
    </div>
  )
}

// Regnestykket skrives ut som en kvittering: det er tiden bedriften får tilbake.
export function Kalkulator() {
  const [timer, setTimer] = useState(2)
  const [ansatte, setAnsatte] = useState(10)
  const [kost, setKost] = useState(600)
  const aar = timer * ansatte * 46
  const bryter = (id, navn, verdi, vis, sett, min, max, step) => (
    <div className="sl">
      <label htmlFor={id}>{navn}<output htmlFor={id}>{vis}</output></label>
      <input id={id} type="range" min={min} max={max} step={step} value={verdi} onChange={(event) => sett(+event.target.value)} style={{ "--fylt": `${((verdi - min) / (max - min)) * 100}%` }} />
    </div>
  )
  return (
    <section className="band regn" id="regnestykket" aria-labelledby="ct"><div className="in to">
      <div>
        <h2 id="ct">Hvor mye tid stjeler rutinearbeidet?</h2>
        <p className="lead">Dra i bryterne og se hva det er verdt i året.</p>
        {bryter("h", "Timer spart per ansatt i uka", timer, `${komma(timer)} t`, setTimer, 0.5, 8, 0.5)}
        {bryter("a", "Antall ansatte", ansatte, ansatte, setAnsatte, 1, 50, 1)}
        {bryter("r", "Timekostnad per ansatt", kost, `${nok.format(kost)} kr`, setKost, 300, 1500, 50)}
        <a className="swap" href="/grundere" data-mode-to="grunder">Gründer eller entreprenør? Se tilbudet for deg →</a>
      </div>
      <div className="kvittering" aria-live="polite">
        <p className="kv-topp">Verdien av tiden dere kan få tilbake</p>
        <dl>
          <div><dt>Timer spart i uka, hele bedriften</dt><dd>{komma(timer * ansatte)} t</dd></div>
          <div><dt>Arbeidsuker i året</dt><dd>46</dd></div>
          <div><dt>Timer i året</dt><dd>{nok.format(Math.round(aar))} t</dd></div>
          <div><dt>Timekostnad</dt><dd>{nok.format(kost)} kr</dd></div>
        </dl>
        <p className="kv-sum"><span>I året</span><strong>{nok.format(Math.round(aar * kost))} kr</strong></p>
        <p className="kv-note">Regnestykket: timer × ansatte × timekostnad × 46 arbeidsuker. Et anslag, ikke en garanti. I kurset regner vi det ut sammen med deres egne tall.</p>
      </div>
    </div></section>
  )
}

const FASER = ["Jeg har en idé", "Nystartet", "Har de første kundene"]
export function Plan() {
  const [fase, setFase] = useState(0)
  const { sub, w } = G.plans[fase]
  return (
    <section className="band regn" id="planen" aria-labelledby="g-pt"><div className="in to">
      <div>
        <h2 id="g-pt">Hvor er du nå?</h2>
        <p className="lead">Velg fasen din og se hva AI kan gjøre for deg de neste 30 dagene.</p>
        <div className="phase" role="group" aria-label="Fase">
          {FASER.map((navn, nr) => <button key={navn} type="button" aria-pressed={nr === fase} onClick={() => setFase(nr)}>{navn}</button>)}
        </div>
        <p className="small mute">Dette er eksempler. På kurset lager vi planen sammen, med din idé og dine tall.</p>
        <a className="swap" href="/" data-mode-to="bedrift">Driver du en etablert bedrift? Se tilbudet for bedrifter →</a>
      </div>
      <div className="kvittering" aria-live="polite">
        <p className="kv-topp">{sub}</p>
        <ol className="weeks">{w.map(([uke, navn, tekst]) => <li key={uke}><span>{uke}</span><div><h3>{navn}</h3><p>{tekst}</p></div></li>)}</ol>
      </div>
    </div></section>
  )
}

// Skjemaene går til Netlify Forms. Netlify finner feltene i public/__forms.html: legg nye felt til der også.
const felt = (id, name, label, more = {}) => (
  <div className="f"><label htmlFor={id}>{label}</label><input id={id} name={name} type="text" {...more} /></div>
)
const valg = (id, name, label, options, start, klasse = "f") => (
  <div className={klasse}><label htmlFor={id}>{label}</label><select id={id} name={name} defaultValue={start || options[0]}>{options.map((one) => <option key={one}>{one}</option>)}</select></div>
)
export function Skjema({ art, gjelder }) {
  const b = art === "bedrift"
  const [svar, setSvar] = useState(null)
  const [sender, setSender] = useState(false)
  const send = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const [navn, bedrift, epost] = ["navn", "bedrift", "epost"].map((name) => String(data.get(name) || "").trim())
    if (!navn || (b && !bedrift) || !/^\S+@\S+\.\S+$/.test(epost)) {
      setSvar({ feil: true, tekst: b ? "Fyll inn navn, bedrift og en gyldig e-postadresse." : "Fyll inn navn og en gyldig e-postadresse." })
      return
    }
    if (/claude|artifact/.test(window.location.hostname)) {
      setSvar({ tekst: `Takk, ${navn}! Dette er en forhåndsvisning, så skjemaet sender ikke noe her.` })
      return
    }
    setSender(true)
    setSvar({ tekst: "Sender …" })
    try {
      const res = await fetch("/__forms.html", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(data).toString() })
      if (!res.ok) throw new Error(res.status)
      form.reset()
      setSvar({ tekst: b ? `Takk, ${navn}! Vi har fått forespørselen fra ${bedrift} og ringer deg innen to arbeidsdager.` : `Takk, ${navn}! Vi har fått forespørselen din og ringer deg innen to arbeidsdager.` })
    } catch {
      setSvar({ feil: true, tekst: "Noe gikk galt. Prøv igjen, eller send oss en e-post på post@brody.no." })
    }
    setSender(false)
  }
  const kontakt = { epost: { type: "email", autoComplete: "email", required: true }, telefon: { type: "tel", autoComplete: "tel" }, navn: { autoComplete: "name", required: true } }
  return (
    <form name={b ? "bestilling" : "grunder"} method="POST" action="/__forms.html" onSubmit={send} noValidate>
      <input type="hidden" name="form-name" value={b ? "bestilling" : "grunder"} />
      <p hidden><label>Ikke fyll ut: <input name="bot" /></label></p>
      {b ? (
        <>
          {valg("fg", "gjelder", "Hva gjelder det?", ["Gratis AI-kurs", "Oppsett av Claude for Small Business", "Brody-appen (pilot)", "Annet"], gjelder, "f w")}
          {felt("fn", "navn", "Navn", kontakt.navn)}
          {felt("fc", "bedrift", "Bedrift", { autoComplete: "organization", required: true })}
          {felt("fe", "epost", "E-post", kontakt.epost)}
          {felt("fp", "telefon", "Telefon", kontakt.telefon)}
          {valg("fs", "ansatte", "Antall ansatte", ["1–4", "5–20", "21–50", "Over 50"], "5–20")}
          {valg("fm", "sted", "Hvor vil dere ha kurset?", ["Hos oss", "Digitalt", "Usikker"])}
          <div className="f w"><label htmlFor="ft">Hvilke oppgaver tar mest tid hos dere?</label><textarea id="ft" name="oppgaver" placeholder="For eksempel kunde-e-post, tilbud, rapporter" /></div>
        </>
      ) : (
        <>
          {felt("g-fn", "navn", "Navn", kontakt.navn)}
          {felt("g-fe", "epost", "E-post", kontakt.epost)}
          {felt("g-fp", "telefon", "Telefon", kontakt.telefon)}
          {valg("g-fs", "fase", "Hvor er du nå?", ["Jeg har en idé", "Nystartet (under 1 år)", "Har de første kundene"])}
          {felt("g-fc", "ide", "Idé eller bransje", { placeholder: "For eksempel nettbutikk eller frisør" })}
          {valg("g-fm", "sted", "Hvor vil du ha kurset?", ["I Østfold", "Digitalt", "Usikker"])}
          <div className="f w"><label htmlFor="g-ft">Hva trenger du mest hjelp med?</label><textarea id="g-ft" name="hjelp" placeholder="For eksempel forretningsplan, nettside eller de første kundene" /></div>
        </>
      )}
      <div className="f w send"><button className="btn g" type="submit" disabled={sender}>Send forespørsel</button><a href="/personvern.html">Slik behandler vi opplysningene</a></div>
      <div className="ok" role={svar?.feil ? "alert" : "status"} data-vis={svar ? "" : undefined}>{svar?.tekst}</div>
    </form>
  )
}
