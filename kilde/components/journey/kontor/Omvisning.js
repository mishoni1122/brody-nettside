"use client"

// Omvisningen i kontoret: dørene man kan trykke på, og panelet som forteller hva slags hjelp man får i
// rommet man står i. Navnene står på dørene (Kontor.js). Der 3D ikke kan tegnes, er rommene knapper i stedet.
import { useEffect, useRef } from "react"
import { ROM, rom } from "@/data/kontor"
import { useModus } from "@/components/site/modus"
import { getRide, stirScene } from "../store"
import Vertene from "../verter/Vertene"
import { DRA, FLATE, PEKER, erI, gaTil, hvor, useBesok } from "./besok"
import { folgRullingen } from "./rull"

const HASH = "#rom-"
const inn = (kart, id) => (element) => (element ? kart.set(id, element) : kart.delete(id))
// Tall som «3 990 kr» deles ikke over to linjer.
const tett = (ord) => ord.replace(/(\d) (?=\d|kr)/g, "$1\u00a0")
const pek = (id) => () => {
  PEKER.id = id
  stirScene()
}

export default function Omvisning() {
  const her = useBesok()
  const who = useModus() === "grunder" ? "g" : "b"
  const panel = useRef(null)
  const valgt = her && rom(her)

  const trykket = useRef(false)
  const velg = (id) => () => {
    PEKER.id = null
    trykket.current = true
    gaTil(id)
  }
  const ut = () => {
    const kom = hvor()
    gaTil(null)
    // Tastaturet står igjen på døra man kom fra, når den synes.
    const igjen = () => {
      const dor = document.querySelector(`[data-dor="${kom}"]`)
      if (dor?.checkVisibility({ visibilityProperty: true })) dor.focus({ preventScroll: true })
    }
    setTimeout(igjen, 3600)
  }

  // Adressen følger rommet, så en avdeling kan deles som lenke.
  useEffect(() => {
    const les = () => {
      const id = window.location.hash.startsWith(HASH) ? window.location.hash.slice(HASH.length) : null
      if (id && rom(id)) gaTil(id)
    }
    const slutt = folgRullingen()
    les()
    window.addEventListener("hashchange", les)
    return () => {
      window.removeEventListener("hashchange", les)
      slutt()
      erI(null)
    }
  }, [])
  useEffect(() => {
    document.documentElement.toggleAttribute("data-rom", Boolean(her))
    const url = new URL(window.location.href)
    if (her) url.hash = HASH + her
    else if (url.hash.startsWith(HASH)) url.hash = ""
    if (url.href !== window.location.href) window.history.replaceState(window.history.state, "", url)
    if (!her) return undefined
    panel.current?.scrollTo({ top: 0 })
    // Den som ruller, beholder tastaturet på siden, så piltastene går videre til neste rom.
    document.documentElement.toggleAttribute("data-trykket", trykket.current)
    if (trykket.current) panel.current?.focus({ preventScroll: true })
    trykket.current = false
    const tast = (event) => event.key === "Escape" && ut()
    // Uten 3D er kontoret ett bilde, og den som ruller videre, har gått ut av rommet.
    const rull = () => getRide().flat && window.scrollY > window.innerHeight * 0.35 && erI(null)
    window.addEventListener("keydown", tast)
    window.addEventListener("scroll", rull, { passive: true })
    return () => {
      window.removeEventListener("keydown", tast)
      window.removeEventListener("scroll", rull)
    }
  }, [her])

  // Dra sidelengs med fingeren for å se seg rundt i hallen.
  const drag = useRef(null)
  const ned = (event) => {
    if (event.pointerType === "touch" && !hvor()) drag.current = { x: event.clientX, mal: DRA.mal }
  }
  const dra = (event) => {
    if (!drag.current) return
    const mal = drag.current.mal - ((event.clientX - drag.current.x) / window.innerWidth) * 0.9
    DRA.mal = Math.max(-0.42, Math.min(0.42, mal))
    if (Math.abs(event.clientX - drag.current.x) > 8) drag.current.dratt = true
    stirScene()
  }
  const slipp = () => (drag.current = null)

  const at = valgt ? ROM.indexOf(valgt) : -1
  const neste = ROM[(at + 1) % ROM.length]
  const tekst = valgt?.[who]
  return (
    <div className="omvisning">
      <div className="omv-hall" onPointerDown={ned} onPointerMove={dra} onPointerUp={slipp} onPointerCancel={slipp}>
        {ROM.map((ett) => (
          <button key={ett.id} type="button" className="omv-flate" data-dor={ett.id} aria-label={ett.slag === "pult" ? "Se tilbudene" : `Gå inn til ${ett[who].navn}`} ref={inn(FLATE, ett.id)} onClick={velg(ett.id)} onPointerEnter={pek(ett.id)} onPointerLeave={pek(null)} />
        ))}
      </div>

      <nav className="oversikt without-scene" aria-label="Rom på kontoret">
        {ROM.map((ett) => (
          <button key={ett.id} type="button" aria-current={her === ett.id ? "true" : undefined} onClick={velg(ett.id)} onPointerEnter={pek(ett.id)} onPointerLeave={pek(null)}>
            {ett.slag === "pult" ? "Tilbud" : ett[who].navn}
          </button>
        ))}
      </nav>

      <Vertene />

      {tekst && (
        <aside key={valgt.id + who} ref={panel} className="rom" tabIndex={-1} aria-labelledby="rom-tittel">
          <button type="button" className="rom-lukk" onClick={ut} aria-label="Tilbake til kontoret">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18" /></svg>
          </button>
          <h2 id="rom-tittel">{tekst.tittel}</h2>
          <p className="rom-ingress">{tekst.tekst}</p>
          {tekst.hjelp && (
            <ul className="rom-hjelp">
              {tekst.hjelp.map(([navn, om]) => <li key={navn}><h3>{navn}</h3><p>{tett(om)}</p></li>)}
            </ul>
          )}
          {tekst.priser && (
            <ul className="rom-priser">
              {tekst.priser.map(([navn, pris, om]) => <li key={navn}><h3>{navn}</h3><strong>{tett(pris)}</strong><p>{tett(om)}</p></li>)}
            </ul>
          )}
          <p className="rom-valg">
            <a className="btn g" href={tekst.lenke[1]} data-gjelder={tekst.lenke[2]}>{tekst.lenke[0]}</a>
            <button type="button" className="rom-neste" onClick={velg(neste.id)}>Neste: {neste[who].navn}</button>
          </p>
        </aside>
      )}
    </div>
  )
}
