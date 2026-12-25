// Det nettstedet sier om seg selv, samlet ett sted.
export const site = {
  name: "Brody",
  title: "Gratis AI-kurs for bedrifter i Fredrikstad, Sarpsborg og Moss | Brody",
  description:
    "Gratis AI-kurs på 60 minutter for små og mellomstore bedrifter i Fredrikstad, Sarpsborg og Moss. Live demoer på deres egne oppgaver, trygg bruk og hjelp til å effektivisere arbeidsflyten.",
  url: "https://brody.no",
  loader: "Brody",
}

// Tittel og beskrivelse når siden viser tilbudet for entreprenører (/?for=entreprenor).
export const siteG = {
  title: "Gratis AI-kurs for gründere og entreprenører i Østfold | Brody",
  description:
    "Gratis AI-kurs på 60 minutter for gründere og entreprenører i Fredrikstad, Sarpsborg og Moss. Lær å bruke AI til forretningsplan, nettside, markedsføring og salg. Gründerpriser.",
}

export const LENKER = {
  bedrift: [["#kurset", "Gratiskurset"], ["#hjelp", "Priser"], ["#appen", "Brody-appen"], ["#trygg", "Trygg bruk"], ["#om", "Om oss"], ["#faq", "Spørsmål"]],
  grunder: [["#g-kurset", "Gratiskurset"], ["#g-priser", "Priser"], ["#g-om", "Om oss"], ["#g-faq", "Spørsmål"]],
}

// Ord som aldri skal stå på siden (npm test sier fra).
export const NEVER = ["vi hjelper mange", "partner med Anthropic siden"]
export const navigation = []
