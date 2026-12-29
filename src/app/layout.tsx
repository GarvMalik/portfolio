import type { Metadata } from "next"
import { Atkinson_Hyperlegible_Next, Bebas_Neue } from "next/font/google"
import "./globals.css"

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
})

// Drawn by the Braille Institute for low-vision readers.
const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-atkinson",
  display: "swap",
})

// Runs before first paint, so a saved light theme never flashes dark.
const THEME = `try{if(localStorage.getItem("gm-theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`

export const metadata: Metadata = {
  metadataBase: new URL("https://garvmalik.lol"),
  title: {
    default: "Garv Malik — UX/UI Designer",
    template: "%s — Garv Malik",
  },
  description:
    "Portfolio of Garv Malik, a UX/UI Designer based in Tampere, Finland. Pursuing an MSc in Human-Technology Interaction at Tampere University. Open to UX/UI internships and junior roles in Finland and Europe.",
  authors: [{ name: "Garv Malik", url: "https://garvmalik.lol" }],
  keywords: [
    "Garv Malik",
    "UX designer",
    "UI designer",
    "portfolio",
    "Tampere",
    "Finland",
    "Human-Technology Interaction",
    "Tampere University",
    "interaction design",
    "Figma",
  ],
  creator: "Garv Malik",
  alternates: {
    canonical: "https://garvmalik.lol",
  },
  openGraph: {
    title: "Garv Malik — UX/UI Designer",
    description:
      "Portfolio of Garv Malik — UX/UI Designer based in Tampere, Finland. Research-led, accessible design across apps, services, and conversational AI.",
    url: "https://garvmalik.lol",
    siteName: "Garv Malik",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Garv Malik — UX/UI Designer portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Garv Malik — UX/UI Designer",
    description:
      "Portfolio of Garv Malik — UX/UI Designer based in Tampere, Finland.",
    images: ["/og-image.png"],
    creator: "@thegarvmalik",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth" className={`${bebasNeue.variable} ${atkinson.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
