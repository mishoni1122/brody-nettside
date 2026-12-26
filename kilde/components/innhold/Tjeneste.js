import { TJENESTER } from "@/data/tjenester"
import { Skjema, Svar } from "./deler"
import "./innhold.css"

const Rekke = ({ id, del: [overskrift, liste], klasse = "" }) => (
  <section className={`band ${klasse}`} aria-labelledby={id}><div className="in two">
    <h2 id={id}>{overskrift}</h2>
    <ul className="rekke">{liste.map(([navn, tekst]) => <li key={navn}><h3>{navn}</h3><p>{tekst}</p></li>)}</ul>
  </div></section>
)

export default function Tjeneste({ side }) {
  const andre = TJENESTER.filter(({ sti }) => sti !== side.sti)
  const [prisSporsmal, pris, prisTekst] = side.pris
  return (
    <main id="innhold" className="innhold" tabIndex={-1}>
      <section className="band start"><div className="in">
        <h1>{side.h1}</h1>
        <p className="lead">{side.ingress}</p>
        <a className="btn g" href="#bestill">Bestill et gratis kurs</a>
      </div></section>
      <Rekke id="kan" del={side.kan} klasse="strip" />
      <Rekke id="deg" del={side.deg} />
      <section className="band strip" aria-labelledby="pris"><div className="in two">
        <h2 id="pris">{prisSporsmal}</h2>
        <div><p className="stor-pris">{pris}</p><p>{prisTekst}</p><p className="small mute">Prisene er veiledende og avtales alltid på forhånd.</p></div>
      </div></section>
      <section className="band" aria-labelledby="fq"><div className="in two">
        <div>
          <h2 id="fq">Vanlige spørsmål</h2>
          <p>Se også {andre.map(({ sti, kort }, nr) => <span key={sti}>{nr > 0 && " og "}<a href={`/${sti}`}>{kort}</a></span>)}, eller <a href="/#kurset">hva som skjer på gratiskurset</a>.</p>
        </div>
        <Svar liste={side.sporsmal} />
      </div></section>
      <section className="band book" id="bestill" aria-labelledby="b"><div className="in two">
        <div>
          <h2 id="b">Vil dere se det på egne oppgaver?</h2>
          <p className="lead">Fyll inn skjemaet, så ringer vi deg for en kort prat. Vi kommer til dere i Fredrikstad, Sarpsborg, Moss og resten av Østfold, eller tar det digitalt.</p>
          <div className="contact">
            <span><b>Telefon:</b> <a href="tel:+4790147078">901 47 078</a></span>
            <span><b>E-post:</b> <a href="mailto:post@brody.no">post@brody.no</a></span>
          </div>
        </div>
        <Skjema art="bedrift" gjelder={side.gjelder} />
      </div></section>
    </main>
  )
}
