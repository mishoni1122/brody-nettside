// De tre vertene på kontoret: hvem som hører til hvor, og hva de sier.
// Vertene er tegnede AI-figurer, ikke ekte ansatte. Alt de sier, må også stå på siden ellers.
// Endrer du en setning, må lyden lages på nytt: se verktoy/kontor/LES-MEG.md («Stemmene»).
export const VERTER = {
  sara: { navn: "Sara", rom: ["pult", "moterom"] },
  jonas: { navn: "Jonas", rom: ["kunder", "regnskap"] },
  ingrid: { navn: "Ingrid", rom: ["salg", "oppsett"] },
}
export const vertFor = (rom) => Object.keys(VERTER).find((id) => VERTER[id].rom.includes(rom)) || "sara"

export const VELKOMST = [
  ["sara", "Hei, og velkommen til Brody! Jeg heter Sara. Jonas, Ingrid og jeg er AI-verter, og vi følger deg rundt på kontoret. Velg en dør, så blir en av oss med inn. Du kan også spørre oss om det du lurer på."],
]

// Det verten forteller når dere kommer inn i et rom.
export const ROMTEKST = {
  pult: {
    b: "Her ser du tilbudene våre. Kurset på 60 minutter er gratis. Vil dere ha Claude for Small Business ferdig satt opp, koster det 9 900 kroner for inntil fem brukere, og da er to timer opplæring med.",
    g: "Her ser du tilbudene våre til deg som starter for deg selv. Gründerkurset er gratis. En workshop på tre timer koster fra 1 990 kroner, og der lager vi plan og budsjett sammen med deg.",
  },
  kunder: {
    b: "Dette er kundeservice. Bruker dere kvelden på å svare kunder? Da kan AI lese henvendelsen og skrive et utkast i deres egen tone. Dere leser over, og sender når det er riktig.",
    g: "Her jobber vi med kunder og salg. Vi hjelper deg med å finne ut hvem som vil kjøpe, og med å skrive den første meldingen til dem.",
  },
  regnskap: {
    b: "Velkommen til regnskap. Ta bilde av bunken med kvitteringer, så får dere en ryddig liste med dato, beløp og kategori. Da er papirene klare til regnskapsføreren.",
    g: "Dette er økonomi. Beskriv inntekter og kostnader med vanlige ord, og få et budsjett i Excel. Du sjekker tallene og tar valgene selv.",
  },
  moterom: {
    b: "Slå deg ned! Alt starter med et gratis møte. Etterpå kan vi kartlegge hva dere sparer tid på, holde workshop for de ansatte, eller bygge løsningene for dere. Dere velger ett steg om gangen.",
    g: "Slå deg ned! Alt starter med et gratis møte om idéen din. Etterpå kan du velge workshop, lanseringspakke eller en egen AI-mentor. Du tar ett steg om gangen.",
  },
  salg: {
    b: "Her jobber vi med salg og tilbud. Skriv fem stikkord fra befaringen, så får dere et ferdig utkast til tilbud i deres egen mal. AI kan også lese en lang kontrakt og finne frister og risikoer.",
    g: "Her går vi fra idé til plan. Vi hjelper deg med å teste idéen, finne konkurrentene og skrive et førsteutkast til forretningsplan. Så skjerper du den selv.",
  },
  oppsett: {
    b: "Her setter vi opp verktøyene og kobler dem sammen for dere. Vi bygger også egne automatiseringer til fast pris, fra 10 000 kroner. Og vi lærer dere hva som aldri skal limes inn i en AI-tjeneste.",
    g: "Her blir du synlig. Vi hjelper deg med navn, logo og nettside, og med innlegg til sosiale medier for en hel måned. Nettsiden du er på nå, er også laget med AI.",
  },
}

// Spørsmål de kan svare på. `ord` er det vi lytter etter (starten av ordet holder, og flere ord med
// mellomrom må stå sammen). `rom` tar den besøkende med dit, og verten der forteller.
// `kort` er forslaget som står på en knapp.
export const SVAR = [
  { id: "gratis", kort: "Hva koster det?", ord: ["koste", "pris", "dyrt", "kroner", "betal", "billig", "budsjettet vårt", "hva tar dere"], b: "Kurset er helt gratis. Kartlegging koster fra 5 000 kroner, workshop fra 8 000, og løsninger vi bygger, fra 10 000. Prisene er veiledende, og vi avtaler alltid prisen på forhånd.", g: "Gründerkurset er gratis. Workshop koster fra 1 990 kroner, lanseringspakken fra 4 900, og AI-mentor fra 790 kroner i måneden. Vi avtaler alltid prisen på forhånd." },
  { id: "kurs", kort: "Hva er gratiskurset?", ord: ["binding", "kurs", "gratis", "haken", "forplikt", "60 minutter", "demo"], a: "Gratiskurset varer i 60 minutter. Vi viser AI på dine egne oppgaver, og går gjennom hva som er trygt. Du får med deg ferdige ledetekster. Det er ingen hake, og ingen binding." },
  { id: "bestill", kort: "Hvordan bestiller jeg?", ord: ["ring meg", "ringer dere", "bestill", "book", "avtale", "møte", "kontakt", "ringe", "telefon", "e-post adresse", "mail adresse", "snakke med et menneske", "snakke med noen", "ekte person", "meld", "skjema"], a: "Så fint! Fyll ut skjemaet lenger ned på siden, så ringer Mihail deg for en kort prat. Du kan også ringe selv, på 901 47 078.", lenke: true },
  { id: "hvem", kort: "Hvem er Brody?", ord: ["hvem er dere", "hvem er brody", "hvem står bak", "om dere", "om brody", "hva er brody", "hva gjør dere", "hva driver dere", "linnea", "mihail", "dennis", "ansatte", "firma", "selskap"], a: "Brody er et nytt firma i Østfold. Bak står Linnea, Mihail og Dennis. De hjelper bedrifter og gründere med å ta i bruk AI på en trygg måte, uten teknisk prat." },
  { id: "hvor", ord: ["hvor holder", "hvor ligger", "hvor er dere", "hvor i", "sted", "fredrikstad", "sarpsborg", "moss", "halden", "østfold", "digitalt", "teams", "komme til oss", "oslo"], a: "Vi kommer gjerne til deg i Fredrikstad, Sarpsborg, Moss og resten av Østfold. Vil du heller møtes digitalt, går det like fint." },
  { id: "trygt", kort: "Er det trygt?", ord: ["trygg", "trygt", "sikker", "gdpr", "personvern", "kundedata", "lekk", "hemmelig", "farlig"], a: "Godt spørsmål. Vi viser deg hva du aldri skal lime inn i en AI-tjeneste, og hva GDPR betyr for kundedata. Trygg bruk er en egen del av gratiskurset." },
  { id: "teknisk", ord: ["teknisk", "vanskelig", "kan ingenting", "kan ikke noe", "dårlig med data", "flink med", "god på data", "nybegynner", "kompetanse", "lære", "erfaring", "gammel"], a: "Du trenger ingen teknisk bakgrunn. Vi forklarer alt med vanlige ord, og bruker oppgaver du kjenner fra din egen arbeidsdag." },
  { id: "tid", ord: ["når kan", "hvor raskt", "hvor fort", "tid", "travel", "rekker", "hvor lenge", "hvor lang", "spare"], a: "Kurset tar én time, og vi finner et tidspunkt som passer deg. Den timen kan spare deg for flere timer hver uke." },
  { id: "claude", ord: ["claude", "small business", "anthropic", "partner", "abonnement"], b: "Claude for Small Business er en pakke fra Anthropic. Vi setter den opp for 9 900 kroner, for inntil fem brukere, med tre arbeidsflyter og opplæring. Brody er et uavhengig firma, ikke partner med Anthropic.", g: "Claude for Small Business er en pakke fra Anthropic. Vi setter den opp for deg for 2 490 kroner, med tre arbeidsflyter og 90 minutter opplæring. Brody er et uavhengig firma, ikke partner med Anthropic." },
  { id: "chatgpt", ord: ["chatgpt", "chat gpt", "gemini", "copilot", "bruker allerede", "bruker ai"], a: "Så bra at du er i gang! Da viser vi deg det neste steget, med faste rutiner og automatisering, og ikke bare chat." },
  { id: "app", ord: ["brody app", "brody-app", "appen", "app", "assistent", "pilot"], a: "Brody-appen er vår egen AI-assistent, som kjører på en PC på kontoret. Du kan snakke eller skrive til den. Den selges nå som pilot, og de tre første kundene får halv pris på oppstarten." },
  { id: "hjelp", kort: "Hva kan dere hjelpe med?", ord: ["kunstig intelligens", "hva er ai", "frisør", "rørlegger", "håndverker", "snekker", "elektriker", "butikk", "restaurant", "verksted", "bransje", "jeg driver", "jeg er en", "ja", "hva kan", "hvordan kan dere", "hva hjelper", "hjelpe meg", "hjelpe oss", "hva slags hjelp", "hva tilbyr"], a: "Vi hjelper deg med å svare kunder, rydde i bilag, skrive tilbud og få vekk oppgaver du gjør om og om igjen. Si hva som tar mest tid hos deg, så viser vi deg riktig dør." },
  { id: "ekte", ord: ["ekte", "robot", "er du ai", "er dere ai", "menneske", "menneskelig", "hvem er du", "hva heter du", "sara", "jonas", "ingrid"], a: "Jeg er en AI-vert, og ikke et menneske. Svarene mine er laget på forhånd. Vil du snakke med en ekte person, ringer Mihail deg gjerne." },
  { id: "hei", ord: ["norsk", "hei", "hallo", "god dag", "god morgen", "god kveld", "heisann", "står til", "hvordan går det"], a: "Hei! Så hyggelig at du kom innom. Hva kan jeg hjelpe deg med?" },
  { id: "takk", ord: ["nei", "ok", "greit", "den er god", "takk", "ha det", "hade", "supert", "fint", "flott", "bra"], a: "Bare hyggelig! Si fra hvis det er noe mer du lurer på." },
  { id: "uforstatt", ord: [], a: "Det har jeg ikke noe godt svar på. Prøv gjerne å spørre på en annen måte. Eller fyll ut skjemaet, så ringer vi deg." },
]
// Ord som tar den besøkende med til et rom.
export const TIL_ROM = {
  pult: ["tilbud dere har", "tilbudene", "hovedpult", "resepsjon"],
  kunder: ["svare på telefon", "kundeservice", "kunder", "innboks", "e-post", "epost", "mail", "chatbot", "chat bot", "henvendelse", "svare kunde"],
  regnskap: ["regnskap", "faktura", "kvittering", "bilag", "excel", "regneark", "økonomi", "budsjett", "årsoppgjør", "støtte", "lån"],
  moterom: ["møterom", "møterommet", "workshop", "kartlegg", "implementer", "mentor", "lanseringspakke", "hvordan jobber"],
  salg: ["salg", "tilbud", "anbud", "kontrakt", "referat", "forretningsplan", "idé", "ide", "plan"],
  oppsett: ["automatiser", "oppsett", "sette opp", "nettside", "logo", "sosiale medier", "instagram", "facebook", "markedsføring", "innlegg", "koble"],
}
// Det verten sier på vei til et rom noen har spurt om.
export const BLI_MED = "Det kan vi hjelpe deg med. Bli med meg!"

// Alle lydfilene: [navn, vert, tekst]. Brukes av verktøyet som lager stemmene.
export function alleLyder() {
  const ut = VELKOMST.map(([vert, tekst], nr) => [`velkommen-${nr}`, vert, tekst])
  for (const [rom, tekster] of Object.entries(ROMTEKST)) for (const [hvem, tekst] of Object.entries(tekster)) ut.push([`rom-${rom}-${hvem}`, vertFor(rom), tekst])
  for (const vert of Object.keys(VERTER)) {
    ut.push([`blimed-${vert}`, vert, BLI_MED])
    for (const { id, a, b, g } of SVAR) for (const [hvem, tekst] of Object.entries(a ? { a } : { b, g })) ut.push([`${id}-${hvem}-${vert}`, vert, tekst])
  }
  return ut
}
