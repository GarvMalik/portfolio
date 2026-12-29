/**
 * One entry per project: the question it starts from, the piece of its real
 * interface that answers it, and its colours. The homepage, the case-study
 * openings and the "next project" links all read from here.
 */

/** A window onto a screenshot. All values are fractions of the full image. */
export type Crop = { x: number; y: number; w: number; h: number; alt: string }
export type Shot = { src: string; w: number; h: number; alt: string }

export type Project = {
  slug: string
  name: string
  kind: string
  part: string
  question: string
  summary: string
  /** Panel colour, text on it, and a readable accent for dark and light pages. */
  colour: string
  on: string
  accent: [dark: string, light: string]
  /** Reading background in the light theme. */
  pale: string
  shot?: Shot
  crops?: Crop[]
  cta: string
  live?: string
}

export const FEATURED: Project[] = [
  {
    slug: 'kajo',
    name: 'Kajo',
    kind: 'Aurora outlook for Finland',
    part: 'Designed and directed by me, built with AI tools',
    question: 'Is it worth going outside for the aurora tonight?',
    summary:
      'A single “chance of aurora” number hides the clouds. Kajo gives Finland one plain answer for tonight, shows the evidence behind it, and has a red night-vision mode for eyes used to the dark.',
    colour: '#14285a',
    on: '#ffffff',
    accent: ['#72e3b4', '#1d5b43'],
    pale: '#e8eef9',
    shot: { src: '/kajo/tonight-night-screen.jpg', w: 585, h: 994, alt: 'Kajo’s Tonight screen on a phone' },
    crops: [{ x: 0.045, y: 0.1248, w: 0.91, h: 0.461, alt: 'Kajo answers: Not favourable tonight. Clouds, about 98 percent, are likely to block the view over Rovaniemi around 21:00. Outlook very low, high confidence.' }],
    cta: 'How I designed the answer',
    live: 'https://kajo.garv-malik.workers.dev',
  },
  {
    slug: 'talos',
    name: 'Talos Care',
    kind: 'Health questions by chat or voice',
    part: 'Team of four. I was UX engineer and system architect',
    question: 'How do you say what you’re embarrassed to tell a doctor?',
    summary:
      'Talos asks sensitive health questions before the appointment. The patient reviews the summary first, then hands it to the doctor with a QR code.',
    colour: '#1f5a2c',
    on: '#ffffff',
    accent: ['#a7c957', '#2c5a33'],
    pale: '#e9f1e3',
    shot: { src: '/talos/chat-welcome.png', w: 658, h: 1434, alt: 'The first question in Talos’s chat' },
    crops: [
      { x: 0.03, y: 0.132, w: 0.94, h: 0.238, alt: 'Talos says: You can answer in your own words, choose an option, or skip anything you prefer. What brings you here today?' },
      { x: 0.03, y: 0.833, w: 0.94, h: 0.152, alt: 'Two buttons that stay on screen: Prefer not to answer, and Skip this question.' },
    ],
    cta: 'How Talos asks',
    live: 'https://garvmalik.github.io/talos-app',
  },
  {
    slug: 'valo',
    name: 'Valo',
    kind: 'Light planner for photographers',
    part: 'Designed and directed by me, built with AI tools',
    question: 'When will the light be right?',
    summary:
      'Planning a photo shoot usually means one app for the sun, one for the weather and one for the moon. Valo puts them on a single timeline, and labels every value by how certain it is.',
    colour: '#f2b13c',
    on: '#221503',
    accent: ['#f2b13c', '#7a4b00'],
    pale: '#fbf0d8',
    shot: { src: '/valo/timeline-phone.jpg', w: 1048, h: 1420, alt: 'Valo’s timeline for Tampere on 29 December' },
    crops: [{ x: 0.012, y: 0.2, w: 0.976, h: 0.44, alt: 'Valo’s timeline: night, a golden band through the short day, then night again, with the sun’s path and cloud cover underneath.' }],
    cta: 'Why there is no score',
    live: 'https://valo.garv-malik.workers.dev',
  },
  {
    slug: 'mytown',
    name: 'MyTown',
    kind: 'Relocation app concept for students',
    part: 'Group project. Workshop, analysis, screens and the design system',
    question: 'You’ve just moved to Finland. What do you do first?',
    summary:
      'International students get their first weeks’ tasks from emails, websites and group chats. MyTown turns them into one ordered checklist, with local events and a support hub.',
    colour: '#ff844b',
    on: '#250d02',
    accent: ['#ff844b', '#9a3a0c'],
    pale: '#fdebdf',
    shot: { src: '/mytown/home.jpg', w: 720, h: 1690, alt: 'MyTown’s home screen' },
    crops: [{ x: 0.02, y: 0.651, w: 0.96, h: 0.301, alt: 'MyTown’s first week checklist: get a SIM card, register at DVV, get the Poliisi card, get your public transport card.' }],
    cta: 'What students told us',
  },
]

export const MORE: Project[] = [
  {
    slug: 'cityloop',
    name: 'CityLoop',
    kind: 'City discovery app concept',
    part: 'Team of four',
    question: 'It’s raining in Tampere. Where do you go?',
    summary: 'City discovery for Tampere, based on mood, weather and time of day.',
    colour: '#7a2f12',
    on: '#ffffff',
    accent: ['#f08a5f', '#9a3a14'],
    pale: '#f8e9e0',
    shot: { src: '/cityloop/moodcast.jpg', w: 780, h: 1657, alt: 'CityLoop’s Moodcast screen: 12 degrees, a rain alert, and places picked for the weather' },
    crops: [{ x: 0, y: 0.2927, w: 1, h: 0.5063, alt: 'CityLoop shows 12 degrees and a rain alert, then suggests a folk spa for a rainy day: A warm spot to unwind while it rains outside.' }],
    cta: 'Read the case study',
  },
  {
    slug: 'playpal',
    name: 'PlayPal',
    kind: 'Sports community app concept',
    part: 'Team of three',
    question: 'You want to play. Who with?',
    summary: 'Find people to play sports with, create a game and book a venue.',
    colour: '#23479c',
    on: '#ffffff',
    accent: ['#8db4ff', '#23479c'],
    pale: '#e8effd',
    shot: { src: '/playpal/play.jpg', w: 780, h: 2068, alt: 'PlayPal’s Play screen: open games you can join, by sport and date' },
    crops: [{ x: 0.056, y: 0.6, w: 0.888, h: 0.196, alt: 'An open game in PlayPal: doubles, 3 going, 1 spot left, Tuesday 14:30 in Hervanta, for proficient to master players.' }],
    cta: 'Read the case study',
  },
  {
    slug: 'noise-experiment',
    name: 'Noise & Reaction',
    kind: 'Controlled experiment',
    part: 'Team of three, equal shares',
    question: 'Does noise slow people down?',
    summary: 'A controlled experiment with three noise levels and eight people.',
    colour: '#4a3a6e',
    on: '#ffffff',
    accent: ['#c9b6f5', '#4a3a6e'],
    pale: '#eeeaf7',
    cta: 'Read the study',
  },
  {
    slug: 'eeg-adhd',
    name: 'EEG & ADHD',
    kind: 'Bachelor’s thesis in computer science',
    part: 'Sole author',
    question: 'Can a model recognise ADHD in brainwaves?',
    summary: 'Accuracy on six-second pieces of EEG, not on new children. Eight models, recordings of 121 children.',
    colour: '#0f5a55',
    on: '#ffffff',
    accent: ['#6fd3c6', '#0f5a55'],
    pale: '#e3f1ee',
    cta: 'Read the thesis summary',
  },
]

export const ALL = [...FEATURED, ...MORE]
export const project = (slug: string) => ALL.find(p => p.slug === slug)!
