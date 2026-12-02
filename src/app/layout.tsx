import type { Metadata } from "next"
import { Instrument_Sans, Newsreader, IBM_Plex_Mono } from "next/font/google"
import "./globals.css"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://garvmalik.lol"),
  title: {
    default: "Garv Malik — UX/UI & Product Designer",
    template: "%s — Garv Malik",
  },
  description:
    "Portfolio of Garv Malik, a UX/UI and product designer in Tampere, Finland. M.Sc. Human-Technology Interaction candidate at Tampere University with a Computer Science background.",
  authors: [{ name: "Garv Malik", url: "https://garvmalik.lol" }],
  creator: "Garv Malik",
  keywords: [
    "Garv Malik",
    "UX Designer",
    "UI Designer",
    "Product Designer",
    "Human-Technology Interaction",
    "Tampere University",
    "Finland",
    "Conversational UX",
    "Design Systems",
  ],
  alternates: {
    canonical: "https://garvmalik.lol",
  },
  openGraph: {
    title: "Garv Malik — UX/UI & Product Designer",
    description:
      "Designing calm interfaces for complicated problems — across mobile products, service systems, and conversational AI. Based in Tampere, Finland.",
    url: "https://garvmalik.lol",
    siteName: "Garv Malik",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Garv Malik — UX/UI & Product Designer",
    description:
      "UX/UI & product designer in Tampere, Finland. M.Sc. Human-Technology Interaction at Tampere University.",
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

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('gm-theme');
    if (saved === 'dark' || saved === 'light') {
      document.documentElement.dataset.theme = saved;
    } else {
      document.documentElement.dataset.theme = 'light';
    }
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
})();
`

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Garv Malik",
  url: "https://garvmalik.lol",
  jobTitle: "UX/UI & Product Designer",
  email: "mailto:thegarvmalik@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Tampere",
    addressCountry: "FI",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Tampere University",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "BML Munjal University",
    },
  ],
  sameAs: [
    "https://linkedin.com/in/thegarvmalik",
    "https://github.com/garvmalik",
    "https://www.behance.net/garvmalik",
  ],
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${instrumentSans.variable} ${newsreader.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  )
}
