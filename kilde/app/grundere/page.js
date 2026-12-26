import Entreprenor from "@/components/innhold/Entreprenor"
import Data from "@/components/site/Data"
import { HOME_COPY } from "@/components/journey/routes/copy"
import { brodsmuler, meta } from "@/data/seo"
import { siteG } from "@/data/site"
import "@/components/innhold/innhold.css"

// Samme tilbud som forsiden viser med bryteren på «Entreprenør», men med egen adresse som kan finnes i søk.
export const metadata = meta("grundere", siteG.title, siteG.description)

export default function Grundere() {
  return (
    <>
      <Data json={{ "@context": "https://schema.org", "@graph": [brodsmuler("grundere", "For gründere")] }} />
      <main id="innhold" className="innhold" tabIndex={-1}>
        <section className="band start"><div className="in">
          <h1>Gratis AI-kurs for gründere i Østfold</h1>
          <p className="lead">{HOME_COPY.g.title}. På 60 minutter ser vi på din idé, og hva AI kan ta av grovarbeidet.</p>
          <a className="btn g" href="#g-bestill">Bestill et gratis kurs</a>
        </div></section>
        <Entreprenor />
      </main>
    </>
  )
}
