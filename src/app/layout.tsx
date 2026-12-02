import type { Metadata } from "next"
import { Geist, Geist_Mono, Newsreader } from "next/font/google"
import "./globals.css"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { MotionProvider } from "@/components/MotionProvider"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://garvmalik.lol"),
  title: {
    default: "Garv Malik, Product Designer",
    template: "%s · Garv Malik",
  },
  description:
    "Garv Malik is a product and UX/UI designer in Tampere, Finland, studying Human-Technology Interaction at Tampere University with a degree in Computer Science.",
  authors: [{ name: "Garv Malik", url: "https://garvmalik.lol" }],
  creator: "Garv Malik",
  keywords: [
    "Garv Malik",
    "Product Designer",
    "UX Designer",
    "Design Engineer",
    "Tampere",
    "Finland",
    "Human-Technology Interaction",
    "Design Systems",
  ],
  alternates: {
    canonical: "https://garvmalik.lol",
  },
  openGraph: {
    title: "Garv Malik, Product Designer",
    description:
      "Product designer in Tampere, Finland. Research-first interfaces, token-bound design systems, and working front-end software.",
    url: "https://garvmalik.lol",
    siteName: "Garv Malik",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Garv Malik, Product Designer",
    description:
      "Product designer in Tampere, Finland. M.Sc. Human-Technology Interaction at Tampere University.",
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
  jobTitle: "Product & UX/UI Designer",
  email: "mailto:thegarvmalik@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Tampere",
    addressCountry: "FI",
  },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Tampere University" },
    { "@type": "CollegeOrUniversity", name: "BML Munjal University" },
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
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable}`}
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
        <MotionProvider>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  )
}
