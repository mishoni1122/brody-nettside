import Tjeneste from "@/components/innhold/Tjeneste"
import Data from "@/components/site/Data"
import { brodsmuler, meta } from "@/data/seo"
import { site } from "@/data/site"
import { TJENESTER } from "@/data/tjenester"

export const dynamicParams = false
export const generateStaticParams = () => TJENESTER.map(({ sti }) => ({ tjeneste: sti }))
const hent = async (params) => {
  const { tjeneste } = await params
  return TJENESTER.find(({ sti }) => sti === tjeneste)
}

export async function generateMetadata({ params }) {
  const { sti, tittel, om } = await hent(params)
  return meta(sti, tittel, om)
}

export default async function Side({ params }) {
  const side = await hent(params)
  const { navn, pris, fra } = side.tilbud
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service", "@id": `${site.url}/${side.sti}#tjeneste`, name: navn, description: side.om, url: `${site.url}/${side.sti}`,
        provider: { "@id": `${site.url}/#bedrift` }, areaServed: { "@type": "AdministrativeArea", name: "Østfold" },
        offers: { "@type": "Offer", priceCurrency: "NOK", ...(pris ? { price: String(pris) } : { priceSpecification: { "@type": "PriceSpecification", minPrice: String(fra), priceCurrency: "NOK" } }) },
      },
      brodsmuler(side.sti, side.kort),
    ],
  }
  return (
    <>
      <Data json={ld} />
      <Tjeneste side={side} />
    </>
  )
}
