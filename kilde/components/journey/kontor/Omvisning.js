"use client"

// Omvisningen i kontoret: skiltene over dørene, oversikten over rommene nederst, og panelet som
// forteller hva slags hjelp man får i rommet man står i. Alt virker også der 3D ikke kan tegnes.
import { useEffect, useRef } from "react"
import { ROM, rom } from "@/data/kontor"
import { useModus } from "@/components/site/modus"
import { stirScene } from "../store"
import Vertene from "../verter/Vertene"
import { DRA, FLATE, PEKER, SKILT, gaTil, hvor, useBesok } from "./besok"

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

  const velg = (id) => () => {
    PEKER.id = null
    window.scrollTo({ top: 0, behavior: "instant" })
    gaTil(id)
  }
  const ut = () => {
    // Tastaturet står igjen på rommet man kom fra.
    document.querySelector(".oversikt [aria-current]")?.focus({ preventScroll: true })
    gaTil(null)
  }

  // Adressen følger rommet, så en avdeling kan deles som lenke.
  useEffect(() => {
    const les = () => {
      const id = window.location.hash.startsWith(HASH) ? window.location.hash.slice(HASH.length) : null
      if (id && rom(id)) {
        window.scrollTo({ top: 0, behavior: "instant" })
        gaTil(id)
      }
    }
    les()
    window.addEventListener("hashchange", les)
    return () => {
      window.removeEventListener("hashchange", les)
      gaTil(null)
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
    panel.current?.focus({ preventScroll: true })
    const tast = (event) => event.key === "Escape" && ut()
    // Den som ruller videre ned på siden, har gått ut av rommet.
    const rull = () => window.scrollY > window.innerHeight * 0.35 && gaTil(null)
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
      <div className="omv-hall" onPointerDown={ned} onPointerMove={dra} onPointerUp={slipp} onPointerCancel={slipp} aria-hidden="true">
        {ROM.map(({ id }) => (
          <button key={id} type="button" tabIndex={-1} className="omv-flate" ref={inn(FLATE, id)} onClick={velg(id)} onPointerEnter={pek(id)} onPointerLeave={pek(null)} />
        ))}
        {ROM.map((ett) => (
          <button key={ett.id} type="button" tabIndex={-1} className={`skilt skilt--${ett.slag === "pult" ? "pult" : "dor"}`} ref={inn(SKILT, ett.id)} onClick={velg(ett.id)} onPointerEnter={pek(ett.id)} onPointerLeave={pek(null)}>
            {ett.slag === "pult" ? "Se tilbudene" : ett[who].navn}
          </button>
        ))}
      </div>

      <nav className="oversikt" aria-label="Rom på kontoret">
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
            <a className="btn g" href={tekst.lenke[1]} data-gjelder={tekst.lenke[2]} onClick={() => gaTil(null)}>{tekst.lenke[0]}</a>
            <button type="button" className="rom-neste" onClick={velg(neste.id)}>Neste: {neste[who].navn}</button>
          </p>
        </aside>
      )}
    </div>
  )
}
