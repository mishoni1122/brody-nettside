import { TJENESTER } from "@/data/tjenester"

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>Brody · AI-kurs for bedrifter, gründere og entreprenører i Fredrikstad, Sarpsborg, Moss og Østfold · Telefon <a href="tel:+4790147078">901 47 078</a></span>
      <nav aria-label="Tjenester">{TJENESTER.map(({ sti, kort }) => <a key={sti} href={`/${sti}`}>{kort}</a>)}</nav>
      <span><a href="/" data-mode-to="bedrift">For bedrifter</a> · <a href="/grundere" data-mode-to="grunder">For entreprenører</a> · Org.nr. kommer · <a href="/personvern.html">Personvern</a></span>
    </footer>
  )
}
