// Ordene på turen over skrivebordet, ett sett for bedrift (b) og ett for entreprenør (g).
export const HOME_COPY = {
  hero: {
    b: {
      title: "Gratis AI-kurs som gir bedriften din timer tilbake hver uke",
      lede: "På 60 minutter viser vi, live og på deres egne oppgaver, hvordan AI kan svare på kunde-e-post, skrive tilbud og lage møtereferater. For små og mellomstore bedrifter i Fredrikstad, Sarpsborg, Moss og resten av Østfold.",
      action: ["Bestill gratis kurs", "#bestill"],
    },
    g: {
      title: "Fra idé til første kunde, med AI som medgründer",
      lede: "Som gründer gjør du alt selv: forretningsplan, nettside, markedsføring, salg og regnskap. På et gratis kurs på 60 minutter viser vi, på din egen idé, hvordan AI tar grovarbeidet. I Østfold eller digitalt.",
      action: ["Bestill gratis kurs", "#g-bestill"],
    },
  },
  papirer: {
    b: { title: "Kvitteringene sorterer seg", lede: "Ta bilde av bunken og se den bli en ryddig liste med dato, beløp og kategori, klar til regnskapsføreren." },
    g: { title: "Papirene på plass fra start", lede: "Mal for tilbud og faktura, og en enkel rutine for kvitteringer til regnskapet." },
  },
  tilbud: {
    b: { title: "Tilbud fra stikkord", lede: "Skriv fem stikkord og få et ferdig utkast til tilbud eller dokument i deres mal. Første utkast på ett minutt." },
    g: { title: "Fra stikkord til plan", lede: "Skriv stikkord om idéen din og få et ryddig førsteutkast. Du skjerper det og står for tallene." },
  },
  epost: {
    b: { title: "Kunde-e-post på 10 sekunder", lede: "Lim inn en ekte henvendelse og få et svar i bedriftens egen tone. Dere leser over og sender." },
    g: { title: "Svar kunden med en gang", lede: "Svarutkast til kunde-e-post og meldinger, i din egen tone. Du leser over og sender." },
  },
  ferdig: {
    b: { title: "Pulten er ryddet", lede: "Hvor mange timer er det verdt hos dere? Regn det ut rett under.", action: ["Regn ut tiden", "#regnestykket"] },
    g: { title: "Pulten er ryddet", lede: "Hva bruker du de første 30 dagene på? Velg fasen din rett under.", action: ["Se planen din", "#planen"] },
  },
}
