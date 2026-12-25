import { Schibsted_Grotesk } from "next/font/google"

// Tegnet for norske aviser: tydelig på skjerm, og med ordentlige æ, ø og å.
const face = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" })
export const fonts = face.variable
