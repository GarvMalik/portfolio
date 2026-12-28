import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Talos Care — Conversational AI Pre-Screening',
  description:
    'Case study by Garv Malik. Talos Care is a chat and voice assistant that asks sensitive health questions before the appointment. The patient approves the summary, then shares it with the doctor by QR code.',
  alternates: { canonical: 'https://garvmalik.lol/projects/talos' },
  openGraph: {
    title: 'Talos Care — Garv Malik',
    description:
      'Conversational AI for sensitive health pre-screening. UX engineering case study by Garv Malik — Groq API, voice design, QR clinical handoff.',
    url: 'https://garvmalik.lol/projects/talos',
    images: [{ url: '/og/talos.jpg', width: 1200, height: 630, alt: 'Talos Care project by Garv Malik' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Talos Care — Garv Malik',
    images: ['/og/talos.jpg'],
  },
}

export default function TalosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
