import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Kajo — An Honest Northern Lights Outlook for Finland',
  description:
    'Case study by Garv Malik. Kajo answers whether it is worth going outside to see the aurora tonight, with a five-step outlook instead of an uncalibrated percentage, a red night-vision mode and a 217-variable Figma design system.',
  alternates: { canonical: 'https://garvmalik.lol/projects/kajo' },
  openGraph: {
    title: 'Kajo — Garv Malik',
    description:
      'An honest Northern Lights and viewing-weather outlook for Finland: one clear answer for tonight, with the evidence one tap away.',
    url: 'https://garvmalik.lol/projects/kajo',
    images: [{ url: '/kajo/cover.jpg', width: 1920, height: 1080 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kajo — Garv Malik',
  },
}

export default function KajoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
