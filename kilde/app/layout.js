import { themeStyles } from "@/components/journey/theme"
import Data from "@/components/site/Data"
import SiteFooter from "@/components/site/SiteFooter"
import SiteHeader from "@/components/site/SiteHeader"
import ld from "@/data/ld.json"
import { site } from "@/data/site"
import { fonts } from "./fonts"
import "./globals.css"

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  icons: { icon: [{ url: "/favicon.png", type: "image/png", sizes: "64x64" }], apple: "/logo.png" },
  openGraph: {
    type: "website", locale: "nb_NO", siteName: "Brody", url: "/", title: "Gratis AI-kurs for bedrifter i Østfold | Brody",
    description: "60 minutter med live demoer på deres egne oppgaver. Se hvor mye tid AI kan spare bedriften din.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  other: { "geo.region": "NO-31", "geo.placename": "Fredrikstad" },
}

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#0e1117" }

// Bedrift eller entreprenør avgjøres før noe tegnes, så siden aldri blinker. Undersidene har ikke
// kontoret øverst, så linjen er lys fra start.
const modus = `try{var p=location.pathname,d=document.documentElement;if(/^\\/grundere/.test(p))d.dataset.mode="grunder";if(/^\\/(grundere|ai-|claude-)/.test(p))d.setAttribute("data-over-innhold","");var q=new URLSearchParams(location.search).get("for");if((q&&/entrepren|grunder|gründer/i.test(q))||location.hash.indexOf("#g-")===0)document.documentElement.dataset.mode="grunder"}catch(e){}`

export default function RootLayout({ children }) {
  return (
    <html lang="nb" className={fonts} data-mode="bedrift" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeStyles() }} />
        <script dangerouslySetInnerHTML={{ __html: modus }} />
        <Data json={ld} />
      </head>
      <body>
        <a className="skip-link" href="#innhold">Hopp til innholdet</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}
