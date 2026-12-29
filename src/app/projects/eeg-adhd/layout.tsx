import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'EEG-based ADHD Classification — B.Tech Thesis',
  description:
    'B.Tech final thesis by Garv Malik. Seven classic models and a CNN tested on EEG recordings of 121 children. The best reached 98.53% on six-second segments, and the page explains what that does and doesn’t show. BML Munjal University, 2024.',
  alternates: { canonical: 'https://garvmalik.lol/projects/eeg-adhd' },
  openGraph: {
    title: 'EEG-based ADHD Classification — Garv Malik',
    description:
      'Can a model recognise ADHD in brainwaves? Bachelor’s thesis on EEG recordings of 121 children. BML Munjal University, 2024.',
    url: 'https://garvmalik.lol/projects/eeg-adhd',
    images: [{ url: '/og/eeg-adhd.jpg', width: 1200, height: 630, alt: 'EEG-based ADHD classification thesis by Garv Malik' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EEG-based ADHD Classification — Garv Malik',
    images: ['/og/eeg-adhd.jpg'],
  },
}

export default function EEGLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
