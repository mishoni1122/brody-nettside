import { Demoer, Plan, Priser, Skjema, Svar } from "./deler"
import { G } from "./lister"

export default function Entreprenor() {
  return (
    <>
<Plan />
<section className="band strip" aria-labelledby="g-why"><div className="in">
  <h2 id="g-why">Du trenger ikke ansette fem personer for å komme i gang</h2>
  <div className="stats">
    <div className="stat"><div className="n">1 dag</div><p>Så lang tid tok det å lage denne nettsiden med AI. Logoen vår ble også laget med AI. Vi viser deg hvordan.</p></div>
    <div className="stat"><div className="n">0 kr</div><p>for gratiskurset. Du betaler bare hvis du vil ha mer hjelp etterpå, og prisen avtales alltid på forhånd.</p></div>
    <div className="stat"><div className="n">60 min</div><p>med live demoer på din idé, ikke på generelle eksempler. Du går hjem med en plan og ferdige ledetekster.</p></div>
  </div>
</div></section>

<section className="band" id="g-kurset" aria-labelledby="g-k"><div className="in two">
  <div>
    <h2 id="g-k">Gratiskurset for gründere (60 minutter)</h2>
    <p className="lead">Alene, sammen med medgründeren din, eller i en gruppe med andre gründere. Vi møtes i Østfold eller digitalt. Før kurset tar vi en telefon på 15 minutter om idéen din og hva som stopper deg nå.</p>
    <p>Du får med deg en prompt-pakke for gründere, med ferdige ledetekster til forretningsplan, markedsføring og salg, og en gratis oppfølging på 20 minutter etter to uker.</p>
    <p>Driver du et gründernettverk, en inkubator eller et kontorfellesskap? Vi holder gjerne kurset for hele gruppen.</p>
    <a className="btn" href="#g-bestill">Finn en dato</a>
  </div>
  <ol className="agenda">
    <li><span className="t">0–10<small> min</small></span><div><h3>Hva AI kan gjøre for en gründer</h3><p>Kort og uten teknisk prat. Hvilke verktøy som er verdt pengene, og hvilke du kan droppe.</p></div></li>
    <li><span className="t">10–35<small> min</small></span><div><h3>Tre live demoer på din idé</h3><p>For eksempel forretningsplan, nettsidetekst eller første salgsmelding, laget mens du ser på. Vi viser også hva Claude for Small Business kan gjøre for deg.</p></div></li>
    <li><span className="t">35–45<small> min</small></span><div><h3>Trygg bruk</h3><p>Hva du ikke bør lime inn, og hva du bør sjekke før du bruker tekst og bilder laget med AI.</p></div></li>
    <li><span className="t">45–55<small> min</small></span><div><h3>Din 30-dagers plan</h3><p>Vi setter opp de neste stegene sammen, så du vet hva du skal gjøre i morgen.</p></div></li>
    <li><span className="t">55–60<small> min</small></span><div><h3>Prompt-pakke og neste steg</h3><p>Du får verktøyene med deg, og vi avtaler oppfølging hvis du ønsker det.</p></div></li>
  </ol>
</div></section>

<section className="band strip" aria-labelledby="g-d"><div className="in">
  <h2 id="g-d">Dette kan vi vise deg</h2>
  <p className="lead">Et utvalg av demoene for gründere. Vi velger tre som passer din idé.</p>
  <Demoer liste={G.demos} />
</div></section>

<section className="band" id="g-priser" aria-labelledby="g-hj"><div className="in">
  <h2 id="g-hj">Tjenester og priser for gründere</h2>
  <p className="lead">Gründerpriser, laget for et stramt budsjett. Kurset er gratis og uten forpliktelser. Prisene er veiledende og avtales alltid på forhånd.</p>
  <Priser liste={G.steps} />
  <div className="cl-note" id="g-claude" style={{marginTop:"24px"}}><b>Nytt: Claude for Small Business satt opp for deg, 2 490 kr.</b> Claude for Small Business er en pakke fra Anthropic med ferdige arbeidsflyter for småbedrifter. Vi setter opp Claude Pro med pakken, kobler til e-post, kalender og dokumentene dine, tilpasser tre arbeidsflyter (for eksempel tilbud, fakturapåminnelser og innlegg til sosiale medier) og gir deg 90 minutter opplæring. Abonnementet, i desember 2026 rundt 20 USD i måneden, betaler du direkte til Anthropic. Brody er ikke partner med Anthropic.</div>
  <p className="mute small">Driver du en etablert bedrift med ansatte? <a href="/#hjelp">Se tjenester og priser for bedrifter</a>.</p>
</div></section>

<section className="band strip" aria-labelledby="g-fit"><div className="in two">
  <div>
    <h2 id="g-fit">Passer for deg som</h2>
    <p className="lead">Du trenger ingen teknisk bakgrunn. Har du en mobil og en idé, er du klar.</p>
  </div>
  <div>
    <ul className="safe">
      <li>Har en idé, men ikke vet hvor du skal begynne</li>
      <li>Nettopp har startet enkeltpersonforetak eller AS</li>
      <li>Gjør alt selv og mangler timer i døgnet</li>
      <li>Vil ha nettside og markedsføring uten å betale byrå</li>
      <li>Skal søke om støtte eller lån og trenger en plan</li>
      <li>Vil bruke AI trygt fra første dag</li>
    </ul>
    <div className="tags"><span>Håndverkere som starter for seg selv</span><span>Frisører og hudpleiere</span><span>Nettbutikker</span><span>Konsulenter og frilansere</span><span>Kafé og mat</span><span>Treningsinstruktører</span><span>Kreative yrker</span><span>Tech og app-idéer</span></div>
  </div>
</div></section>

<section className="band" id="g-om" aria-labelledby="g-om-h"><div className="in two">
  <div>
    <h2 id="g-om-h">Vi er gründere selv</h2>
    <p className="lead">Brody er et nytt selskap i Østfold. Vi bruker AI hver dag til å bygge vår egen bedrift, og viser deg nøyaktig hvordan.</p>
    <p>Nettsiden, logoen, kursmateriellet og innleggene våre er laget med hjelp fra AI. Det vi lærer underveis, deler vi med deg.</p>
  </div>
  <div className="team">
    <div className="who"><img className="av" src="/linnea.png" alt="Portrett av Linnea Johansen" width="120" height="120"/><div><h3>Linnea Johansen</h3><p className="role">Ingeniør og Lean Black Belt</p><p className="bio">Spesialist i innovasjon og effektivisering, bærekraftige løsninger og prosjektledelse, fra både internasjonale og lokale prosjekter.</p></div></div>
    <div className="who"><img className="av" src="/mihail.png" alt="Portrett av Mihail Mihaylov" width="120" height="120"/><div><h3>Mihail Mihaylov</h3><p className="role">Data og maskinlæring</p><p className="bio">Jobber med datahåndtering, maskinlæring og effektivisering, og har bred erfaring med nettverksbygging og kundeservice.</p></div></div>
    <div className="who"><img className="av" src="/dennis.png" alt="Portrett av Dennis Johansen" width="120" height="120"/><div><h3>Dennis Johansen</h3><p className="role">AI- og cybersikkerhetsspesialist</p><p className="bio">Jobber med kunstig intelligens og cybersikkerhet, og passer på at AI tas i bruk på en trygg måte.</p></div></div>
  </div>
</div></section>

<section className="band strip" id="g-faq" aria-labelledby="g-fq"><div className="in two">
  <div><h2 id="g-fq">Vanlige spørsmål fra gründere</h2><p className="lead">Finner du ikke svaret? Ta kontakt, så svarer vi raskt.</p></div>
  <Svar liste={G.qa} />
</div></section>

<section className="band book" id="g-bestill" aria-labelledby="g-b"><div className="in two">
  <div>
    <h2 id="g-b">Bestill et gratis gründerkurs</h2>
    <p className="lead">Fyll inn skjemaet, så ringer vi deg for en kort prat om idéen din. Kurset tar 60 minutter, i Østfold eller digitalt.</p>
    <div className="contact">
      <span><b>Kontaktperson:</b> Mihail Mihaylov</span>
      <span><b>Telefon:</b> <a href="tel:+4790147078">901 47 078</a></span>
      <span><b>E-post:</b> <a href="mailto:post@brody.no">post@brody.no</a></span>
    </div>
  </div>
  <Skjema art="grunder" />
</div></section>
    </>
  )
}
