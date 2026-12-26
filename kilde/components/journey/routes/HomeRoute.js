"use client"

import JourneyPage from "../JourneyPage"
import { HOME } from "../journeys/home"
import Kontor from "../kontor/Kontor"
import Omvisning from "../kontor/Omvisning"
import { eye } from "../kontor/gange"
import { HOME_COPY } from "./copy"

const JOURNEY = { ...HOME, Scene: Kontor, eye }

// Teksten er vanlig HTML over scenen. Begge utgavene ligger i siden, og <html data-mode> velger.
function panel(key) {
  return (
    <>
      <div className="journey-panel journey-panel--bare journey-panel--hero" data-journey-panel={key}>
        {["b", "g"].map((who) => {
          const { title, lede } = HOME_COPY[who]
          return (
            <div key={who} className={`ord for-${who}`}>
              <h1>{title}</h1>
              <p className="journey-lede">{lede} <span className="with-scene">Rull for å gå fra kontor til kontor, eller trykk på en dør.</span></p>
            </div>
          )
        })}
      </div>
      <Omvisning />
    </>
  )
}

export default function HomeRoute() {
  return <JourneyPage journey={JOURNEY} panel={panel} />
}
