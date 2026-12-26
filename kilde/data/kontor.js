// Hva som står i hvert rom på kontoret. b er for bedrift, g for entreprenør.
// Endre tekster og priser her: både panelene, skiltene og skjermene i 3D leser herfra.
// `lenke` er [tekst, mål, verdi i skjemafeltet «Hva gjelder det?»].
export const ROM = [
  {
    id: "pult", slag: "pult",
    b: {
      navn: "Hovedpult", tittel: "Tilbudene våre", tekst: "Dette kan dere bestille i dag. Prisene er veiledende og avtales alltid på forhånd.",
      priser: [
        ["Gratis AI-kurs", "0 kr", "60 minutter med live demoer på deres egne oppgaver."],
        ["Claude for Small Business, ferdig satt opp", "9 900 kr", "Fastpris for inntil 5 brukere, med to timer opplæring."],
        ["Brody-appen for pilotkunder", "12 500 kr", "Halv pris på oppstarten for de tre første. Deretter 3 990 kr/mnd."],
      ],
      lenke: ["Bestill gratis kurs", "#bestill"],
    },
    g: {
      navn: "Hovedpult", tittel: "Tilbudene våre", tekst: "Laget for et stramt gründerbudsjett. Prisene er veiledende og avtales alltid på forhånd.",
      priser: [
        ["Gratis gründerkurs", "0 kr", "60 minutter med live demoer på din idé."],
        ["Gründerworkshop", "fra 1 990 kr", "3 timer der vi lager plan, budsjett og 30-dagers plan sammen."],
        ["Claude for Small Business, satt opp for deg", "2 490 kr", "Med tre tilpassede arbeidsflyter og 90 minutter opplæring."],
      ],
      lenke: ["Bestill gratis kurs", "#g-bestill"],
    },
  },
  {
    id: "kunder", slag: "dør",
    b: {
      navn: "Kundeservice", tittel: "Kundeservice", tekst: "For dere som bruker kvelden på å svare kunder. AI skriver utkastet, dere leser over og sender.",
      hjelp: [
        ["Kunde-e-post på 10 sekunder", "Lim inn en ekte henvendelse og få et svar i bedriftens egen tone."],
        ["Automatisk innboks", "Henvendelser blir sortert og får svarutkast av seg selv."],
        ["Chatbot på nettsiden", "Svarer på åpningstider, priser og timebestilling, også om natta."],
      ],
      lenke: ["Få hjelp med kundeservice", "#bestill"],
    },
    g: {
      navn: "Kunder og salg", tittel: "Kunder og salg", tekst: "Finn ut hvem som vil kjøpe, og få den første meldingen ut av døra.",
      hjelp: [
        ["Hvem er kundene dine?", "Kundeprofil, konkurrenter og prisnivå i en oversikt du kan sjekke videre."],
        ["Første salgsmelding", "E-post og pitch til de første kundene, til banken eller til en investor."],
        ["Svar raskere", "Svarutkast til e-post og meldinger, i din egen tone."],
      ],
      lenke: ["Få hjelp med kunder og salg", "#g-bestill"],
    },
  },
  {
    id: "regnskap", slag: "dør",
    b: {
      navn: "Regnskap", tittel: "Regnskap", tekst: "For dere med skoeske, bilag og regneark. Vi gjør papirene klare for regnskapsføreren.",
      hjelp: [
        ["Skoeske med kvitteringer, sortert", "Ta bilde av bunken og få en liste med dato, beløp og kategori."],
        ["Snakk med Excel", "Still spørsmål til regnearket på norsk. Få svar og graf."],
        ["Oppfølging av ubetalte fakturaer", "Høflige påminnelser som utkast, klare til å sendes."],
      ],
      lenke: ["Få hjelp med regnskap", "#bestill"],
    },
    g: {
      navn: "Økonomi", tittel: "Økonomi", tekst: "Tall du forstår, før du tar første telefon til banken.",
      hjelp: [
        ["Budsjett uten formelskrekk", "Beskriv inntekter og kostnader med vanlige ord og få et budsjett i Excel."],
        ["Søknad om støtte", "Utkast til søknad om oppstartsstøtte eller lån. Du kontrollerer hvert tall."],
        ["Rydd i papirene", "Mal for tilbud og faktura, og en enkel rutine for kvitteringer."],
      ],
      lenke: ["Få hjelp med økonomi", "#g-bestill"],
    },
  },
  {
    id: "moterom", slag: "glass",
    b: {
      navn: "Møterom", tittel: "Slik jobber vi sammen", tekst: "Alt starter med et gratis møte. Resten velger dere selv, ett steg om gangen.",
      priser: [
        ["Gratis AI-kurs", "0 kr", "60 minutter, hos dere eller digitalt."],
        ["Kartlegging", "fra 5 000 kr", "Vi finner 3 til 5 konkrete automatiseringer, med hva de sparer."],
        ["Workshop", "fra 8 000 kr", "Halv- eller heldags for hele staben."],
        ["Implementering", "fra 10 000 kr", "Vi bygger og setter opp løsningene. Fastpris per løsning."],
        ["Løpende støtte", "fra 2 000 kr/mnd", "Support, opplæring av nyansatte og forbedringer."],
      ],
      lenke: ["Avtal et møte", "#bestill"],
    },
    g: {
      navn: "Møterom", tittel: "Slik jobber vi sammen", tekst: "Alt starter med et gratis møte om idéen din. Resten velger du selv.",
      priser: [
        ["Gratis gründerkurs", "0 kr", "60 minutter, alene eller i gruppe."],
        ["Gründerworkshop", "fra 1 990 kr", "3 timer med forretningsplan, budsjett og 30-dagers plan."],
        ["Lanseringspakke", "fra 4 900 kr", "Navn og logo, enkel nettside og sosiale medier."],
        ["Automatisering", "fra 3 900 kr", "Booking, tilbud og faktura som går nesten av seg selv."],
        ["AI-mentor", "fra 790 kr/mnd", "En time i måneden og svar på spørsmål underveis."],
      ],
      lenke: ["Avtal et møte", "#g-bestill"],
    },
  },
  {
    id: "salg", slag: "dør",
    b: {
      navn: "Salg og tilbud", tittel: "Salg og tilbud", tekst: "For dere som mister jobber fordi tilbudet tar for lang tid å skrive.",
      hjelp: [
        ["Tilbud fra stikkord", "Skriv fem stikkord og få et ferdig utkast i deres mal."],
        ["Les en lang kontrakt", "Finn risikoer, frister og viktige punkter i en kontrakt eller et anbud."],
        ["Møtereferat på stedet", "Referat og oppgaveliste før kunden har gått ut døra."],
      ],
      lenke: ["Få hjelp med salg og tilbud", "#bestill"],
    },
    g: {
      navn: "Idé og plan", tittel: "Idé og plan", tekst: "Fra løse stikkord til en plan du kan stå for.",
      hjelp: [
        ["Test idéen", "Finn konkurrentene og lag fem spørsmål du stiller ekte kunder."],
        ["Forretningsplan på en kveld", "Skriv stikkord og få et ryddig førsteutkast. Du skjerper det."],
        ["Din 30-dagers plan", "Hva du gjør uke for uke, fra idé til de første kundene."],
      ],
      lenke: ["Få hjelp med planen", "#g-bestill"],
    },
  },
  {
    id: "oppsett", slag: "dør",
    b: {
      navn: "Automatisering", tittel: "Automatisering og trygg bruk", tekst: "Vi setter opp verktøyene, kobler dem sammen og lærer dere å bruke dem trygt.",
      hjelp: [
        ["Claude for Small Business, satt opp", "Riktig abonnement, koblinger og tre arbeidsflyter tilpasset dere. 9 900 kr."],
        ["Egne automatiseringer", "Oppgaver dere gjør hver uke, bygget til fastpris fra 10 000 kr."],
        ["Trygg bruk", "Hva som aldri skal limes inn, og hva GDPR betyr for kundedata."],
      ],
      lenke: ["Spør om oppsett", "#bestill", "Oppsett av Claude for Small Business"],
    },
    g: {
      navn: "Nettside og profil", tittel: "Nettside og profil", tekst: "Bli synlig uten byrå. Nettsiden du ser på nå er laget med AI.",
      hjelp: [
        ["Navn og logo", "Navneforslag og ledetekster til logo. Vår egen ble laget slik."],
        ["Nettside på en dag", "Vi viser deg veien fra tom side til publisert."],
        ["En måned med innlegg", "Innleggsplan, tekster og bildeideer på under en time."],
      ],
      lenke: ["Få hjelp med nettside", "#g-bestill"],
    },
  },
]
export const rom = (id) => ROM.find((ett) => ett.id === id)
