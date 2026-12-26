import { Fragment } from "react"
import { TJENESTER } from "@/data/tjenester"
import { Demoer, Kalkulator, Priser, Skjema, Svar } from "./deler"
import { B } from "./lister"

export default function Bedrift() {
  return (
    <>
<Kalkulator />
<section className="band strip" aria-labelledby="why"><div className="in">
  <h2 id="why">Hvorfor nå?</h2>
  <div className="stats">
    <div className="stat"><div className="n">3 av 10</div><p>norske foretak med minst 10 ansatte brukte KI i 2025. De fleste har altså ikke kommet i gang.</p></div>
    <div className="stat"><div className="n">77 %</div><p>av dem som ikke bruker KI, sier at manglende kompetanse er hovedgrunnen. Det er akkurat det kurset løser.</p></div>
    <div className="stat"><div className="n">4 av 10</div><p>er bekymret for personvern og juss. Derfor har kurset en egen del om trygg bruk.</p></div>
  </div>
  <p className="src mute">Kilde: <a href="https://www.ssb.no/teknologi-og-innovasjon/informasjons-og-kommunikasjonsteknologi-ikt/statistikk/bruk-av-ikt-i-naeringslivet/artikler/bruken-av-ki-har-skutt-fart-det-siste-aret">SSB, Bruk av IKT i næringslivet 2025</a>.</p>
</div></section>

<section className="band" id="kurset" aria-labelledby="k"><div className="in two">
  <div>
    <h2 id="k">Slik foregår gratiskurset (60 minutter)</h2>
    <p className="lead">Vi kommer til dere i Fredrikstad, Sarpsborg, Moss og områdene rundt, eller holder kurset digitalt. Før kurset tar vi en telefon på 15 minutter og spør hvilke tre oppgaver som tar mest tid hos dere. Da blir demoene på deres egen hverdag, ikke på generelle eksempler.</p>
    <p>Dere får med dere en prompt-pakke laget for bransjen deres, med 10 til 15 ferdige ledetekster, og en gratis oppfølging på 20 minutter etter to uker.</p>
    <a className="btn" href="#bestill">Finn en dato</a>
  </div>
  <ol className="agenda">
    <li><span className="t">0–10<small> min</small></span><div><h3>Hvor står AI i dag?</h3><p>Kort og uten teknisk prat. Hva bruker dere allerede, og hva er mulig nå?</p></div></li>
    <li><span className="t">10–35<small> min</small></span><div><h3>Tre live demoer</h3><p>På oppgaver dere faktisk gjør hver uke. Vi velger de tre som passer dere best, og viser hva Claude for Small Business kan gjøre med verktøyene dere allerede bruker.</p></div></li>
    <li><span className="t">35–45<small> min</small></span><div><h3>Trygg bruk</h3><p>Hva du aldri skal lime inn, gratis- mot bedriftsversjoner, og hva GDPR betyr for dere.</p></div></li>
    <li><span className="t">45–55<small> min</small></span><div><h3>Tidstyv-regnestykket</h3><p>Vi regner ut, sammen, hvor mye tid og penger dere kan spare.</p></div></li>
    <li><span className="t">55–60<small> min</small></span><div><h3>Prompt-pakke og neste steg</h3><p>Dere får verktøyene med dere, og vi avtaler oppfølging hvis dere ønsker det.</p></div></li>
  </ol>
</div></section>

<section className="band strip" aria-labelledby="d"><div className="in">
  <h2 id="d">Dette kan vi vise dere</h2>
  <p className="lead">Et utvalg av demoene. Vi velger tre som treffer bedriften deres.</p>
  <Demoer liste={B.demos} />
  <p className="mer">Les mer om {TJENESTER.map(({ sti, kort }, nr) => <Fragment key={sti}>{nr > 0 && (nr === TJENESTER.length - 1 ? " og " : ", ")}<a href={`/${sti}`}>{kort}</a></Fragment>)}.</p>
</div></section>

<section className="band" id="hjelp" aria-labelledby="hj"><div className="in">
  <h2 id="hj">Etter kurset: hjelp når dere vil gå videre</h2>
  <p className="lead">Kurset er gratis og uten forpliktelser. Vil dere ha mer, finnes det et tydelig neste steg. Prisene er veiledende og avtales alltid på forhånd.</p>
  <Priser liste={B.steps} />
</div></section>

<section className="band strip" id="claude" aria-labelledby="cl"><div className="in two">
  <div>
    <p className="kick">Nytt: ferdig oppsett</p>
    <h2 id="cl">Vi setter opp Claude for Small Business for dere</h2>
    <p className="lead">Claude for Small Business er en pakke fra Anthropic med ferdige arbeidsflyter og koblinger til verktøy småbedrifter allerede bruker, som Google Workspace, Microsoft 365, HubSpot og regnskapsprogram. Pakken er laget, men noen må sette den opp riktig. Det gjør vi.</p>
    <ul className="cl-list">
      <li>Vi oppretter riktig abonnement (Pro eller Team) og slår på Small Business-pakken.</li>
      <li>Vi kobler til verktøyene dere bruker, og sjekker at hver ansatt bare ser det de har tilgang til fra før.</li>
      <li>Vi tilpasser tre arbeidsflyter til hverdagen deres, for eksempel ukebrief på mandag, tilbud fra stikkord eller oppfølging av ubetalte fakturaer.</li>
      <li>Vi holder to timer opplæring og lager en enkel rutine for trygg bruk.</li>
    </ul>
    <p className="cl-note"><b>Ærlig om pakken:</b> Mange av de ferdige koblingene er laget for amerikanske verktøy. Norske systemer som Tripletex kan ofte kobles til på andre måter, og vi sjekker hva som virker for dere før dere betaler. Claude gjør forarbeidet og sender, poster eller betaler ingenting før dere har godkjent det.</p>
  </div>
  <div className="lcard">
    <div className="row"><h3>Oppsett, inntil 5 brukere</h3><span className="amt">9 900 kr</span><p>Fastpris. Abonnement, koblinger, tre tilpassede arbeidsflyter og to timer opplæring.</p></div>
    <div className="row"><h3>Flere brukere</h3><span className="amt">990 kr</span><p>Per ekstra bruker, inkludert kort opplæring.</p></div>
    <div className="row"><h3>Løpende støtte</h3><span className="amt">fra 2 000 kr/mnd</span><p>Nye arbeidsflyter, hjelp til nyansatte og forbedringer. Valgfritt.</p></div>
    <a className="btn" href="#bestill" data-gjelder="Oppsett av Claude for Small Business">Spør om oppsett</a>
    <p className="fine">Claude-abonnementet betaler dere direkte til Anthropic (i desember 2026 rundt 20 USD i måneden for én bruker på Pro, og rundt 25 USD per bruker i måneden på Team). Claude og Claude for Small Business er produkter fra Anthropic. Brody er et uavhengig firma og ikke partner med Anthropic. Prisene er veiledende og avtales alltid på forhånd.</p>
  </div>
</div></section>

<section className="band app" id="appen" aria-labelledby="ap"><div className="in two">
  <div>
    <p className="kick">Toppen av stigen</p>
    <h2 id="ap">Brody-appen: en AI-assistent som står på kontoret deres</h2>
    <p className="lead">Brody er vår egen AI-assistent. Den kjører på en Windows-PC hos dere. Dere kan snakke til den eller skrive, og den kan lese svarene høyt. Fra mobilen kan dere bruke den over kontornettet.</p>
    <ul className="ticks">
      <li>Vi kommer ut, installerer Brody og setter opp avdelingene deres i appen.</li>
      <li>Vi holder en halv dags opplæring for de som skal bruke den.</li>
      <li>Etterpå tar vi oss av vedlikehold, oppdateringer og support, og vi møtes én gang i måneden for å følge opp.</li>
    </ul>
    <p className="honest"><b>Ærlig om hvor langt vi er:</b> I dag kjører Brody på én PC. Flere brukere med egne kontoer er planlagt, men ikke ferdig. Derfor selger vi appen nå som pilot.</p>
  </div>
  <div className="pcard">
    <div className="row"><h3>Oppstart</h3><span className="amt">25 000 kr</span><p>Installasjon, oppsett av avdelingene og en halv dags opplæring.</p></div>
    <div className="row"><h3>Abonnement</h3><span className="amt">3 990 kr/mnd</span><p>Vedlikehold, oppdateringer, support og ett oppfølgingsmøte i måneden.</p></div>
    <div className="pilot"><b>Pilotkunder:</b> De tre første kundene betaler halv pris for oppstarten, 12 500 kr, mot tilbakemeldinger og en referanse.</div>
    <a className="btn g" href="#bestill" data-gjelder="Brody-appen (pilot)">Meld interesse som pilotkunde</a>
    <p className="fine">Prisene er veiledende og avtales alltid på forhånd.</p>
  </div>
</div></section>

<section className="band strip" id="trygg" aria-labelledby="tr"><div className="in two">
  <div>
    <h2 id="tr">Trygg bruk fra første dag</h2>
    <p className="lead">Mange lar være å bruke AI fordi de er usikre på personvern. Vi går gjennom det konkret, så de ansatte vet hva som er greit.</p>
  </div>
  <div>
    <ul className="safe">
      <li>Hva som aldri skal limes inn i en AI-tjeneste</li>
      <li>Forskjellen på gratis- og bedriftsversjoner</li>
      <li>Hva GDPR betyr for kundedata</li>
      <li>Enkle rutiner de ansatte kan følge</li>
    </ul>
    <h3 style={{marginTop:"28px"}}>Passer særlig godt for bedrifter i Østfold som</h3>
    <div className="tags"><span>Regnskapsbyråer</span><span>Frisører og salonger</span><span>Restauranter og butikker</span><span>Bilverksteder</span><span>Eiendomsmeglere</span><span>Håndverkere og bygg</span><span>Entreprenører</span><span>Advokatfirma</span><span>Klinikker</span><span>Nettbutikker og byråer</span><a href="/grundere" data-mode-to="grunder" style={{textDecoration:"none"}}><span>Gründere og oppstart →</span></a></div>
  </div>
</div></section>

<section className="band" id="om" aria-labelledby="om-h"><div className="in two">
  <div>
    <h2 id="om-h">Hvem står bak Brody?</h2>
    <p className="lead">Vi hjelper små og mellomstore bedrifter med å ta i bruk AI på en trygg og praktisk måte, uten teknisk prat.</p>
    <p>Målet er enkelt: at dere bruker mindre tid på rutinearbeid og mer tid på kundene. Kurset starter alltid med det dere faktisk gjør i hverdagen.</p>
  </div>
  <div className="team">
    <div className="who"><img className="av" src="/linnea.png" alt="Portrett av Linnea Johansen" width="120" height="120"/><div><h3>Linnea Johansen</h3><p className="role">Ingeniør og Lean Black Belt</p><p className="bio">Spesialist i innovasjon og effektivisering, bærekraftige løsninger og prosjektledelse. Erfaren Lean Black Belt med lang erfaring fra både internasjonale og lokale prosjekter.</p></div></div>
    <div className="who"><img className="av" src="/mihail.png" alt="Portrett av Mihail Mihaylov" width="120" height="120"/><div><h3>Mihail Mihaylov</h3><p className="role">Data og maskinlæring</p><p className="bio">Jobber med datahåndtering, maskinlæring og effektivisering, og har bred erfaring med nettverksbygging og kundeservice.</p></div></div>
    <div className="who"><img className="av" src="/dennis.png" alt="Portrett av Dennis Johansen" width="120" height="120"/><div><h3>Dennis Johansen</h3><p className="role">AI- og cybersikkerhetsspesialist</p><p className="bio">Jobber med kunstig intelligens og cybersikkerhet, og passer på at AI tas i bruk på en trygg måte.</p></div></div>
  </div>
</div></section>

<section className="band strip" id="faq" aria-labelledby="fq"><div className="in two">
  <div><h2 id="fq">Vanlige spørsmål</h2><p className="lead">Finner du ikke svaret? Ta kontakt, så svarer vi raskt.</p></div>
  <Svar liste={B.qa} />
</div></section>

<section className="band book" id="bestill" aria-labelledby="b"><div className="in two">
  <div>
    <h2 id="b">Bestill et gratis AI-kurs</h2>
    <p className="lead">Fyll inn skjemaet, så ringer vi deg for en kort prat om hvilke oppgaver som tar mest tid hos dere. Kurset tar 60 minutter, hos dere eller digitalt.</p>
    <div className="contact">
      <span><b>Kontaktperson:</b> Mihail Mihaylov</span>
      <span><b>Telefon:</b> <a href="tel:+4790147078">901 47 078</a></span>
      <span><b>E-post:</b> <a href="mailto:post@brody.no">post@brody.no</a></span>
    </div>
  </div>
  <Skjema art="bedrift" />
</div></section>
    </>
  )
}
