import { site } from "./site"

export const meta = (sti, tittel, om) => ({
  title: { absolute: tittel },
  description: om,
  alternates: { canonical: `/${sti}` },
  openGraph: { type: "website", locale: "nb_NO", siteName: site.name, url: `/${sti}`, title: tittel, description: om, images: [{ url: "/og.png", width: 1200, height: 630 }] },
})

export const brodsmuler = (sti, navn) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Forsiden", `${site.url}/`], [navn, `${site.url}/${sti}`]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
})
