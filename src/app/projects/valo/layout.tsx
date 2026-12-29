import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Valo — Light & Weather Planning for Photographers',
  description:
    'Case study by Garv Malik. Valo puts the sun, moon, stars and forecast sky in one accessible planner for photographers, with every value labelled by how certain it is. Designed and directed by Garv, built with AI tools.',
  alternates: { canonical: 'https://garvmalik.lol/projects/valo' },
  openGraph: {
    title: 'Valo — Garv Malik',
    description:
      'Light and weather planning for photographers. Information first, honest about uncertainty, built to WCAG 2.2 AA.',
    url: 'https://garvmalik.lol/projects/valo',
    images: [{ url: '/valo/cover.jpg', width: 1920, height: 1080 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Valo — Garv Malik',
  },
}

export default function ValoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
