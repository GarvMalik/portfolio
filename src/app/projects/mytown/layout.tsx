import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'MyTown — Student Relocation Service',
  description:
    'Case study by Garv Malik. MyTown turns an international student’s first weeks in Finland into one ordered checklist, with local events and a support hub. Co-creation workshop, UI design and design system.',
  alternates: { canonical: 'https://garvmalik.lol/projects/mytown' },
  openGraph: {
    title: 'MyTown — Garv Malik',
    description:
      'Student relocation service concept for international students in Finland. Product design case study by Garv Malik.',
    url: 'https://garvmalik.lol/projects/mytown',
    images: [{ url: '/og/mytown.jpg', width: 1200, height: 630, alt: 'MyTown project by Garv Malik' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MyTown — Garv Malik',
    images: ['/og/mytown.jpg'],
  },
}

export default function MyTownLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
