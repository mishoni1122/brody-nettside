"use client"

import JourneyPage from "../JourneyPage"
import Desk from "../desk/Desk"
import { HOME } from "../journeys/home"
import { HOME_COPY } from "./copy"

const JOURNEY = { ...HOME, Scene: Desk }

// Teksten er vanlig HTML over scenen. Begge utgavene ligger i siden, og <html data-mode> velger.
function panel(key) {
  const first = key === "hero"
  const H = first ? "h1" : "h2"
  return (
    <div className={`journey-panel ${first ? "journey-panel--bare journey-panel--hero" : "journey-panel--sheet"}`} data-journey-panel={key}>
      {["b", "g"].map((who) => {
        const { title, lede, action } = HOME_COPY[key][who]
        return (
          <div key={who} className={`ord for-${who}`}>
            <H>{title}</H>
            <p className="journey-lede">{lede}</p>
            {action && <p className="journey-actions"><a className="btn g" href={action[1]}>{action[0]}</a></p>}
          </div>
        )
      })}
    </div>
  )
}

export default function HomeRoute() {
  return <JourneyPage journey={JOURNEY} panel={panel} />
}
