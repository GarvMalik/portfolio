'use client'
/**
 * Homepage work section: four featured case studies with real product
 * screenshots, then a compact "More work" grid.
 *
 * Layout is pure CSS (no JS breakpoint switch, no scroll pinning), so the
 * server-rendered HTML is already correct on every screen size.
 */
import Image from 'next/image'
import Link from 'next/link'
import type { Tokens } from '../projects/_shared'

type OnView = (e: React.MouseEvent<HTMLAnchorElement>, href: string, accent: string) => void
type Shot = { src: string; alt: string; w: number; h: number }

type Featured = {
  title: string
  question: string
  desc: string
  role: string
  tags: string[]
  accent: string
  href: string
  live?: string
  desktop?: Shot
  phones: Shot[]
}

const phone = (file: string, alt: string, w: number, h: number): Shot => ({ src: `/home/${file}.jpg`, alt, w, h })

const FEATURED: Featured[] = [
  {
    title: 'Valo',
    question: 'When will the light be right?',
    desc: 'Planning a photo shoot usually means one app for the sun, one for the weather and one for the moon. Valo puts them on a single timeline, maps where the light and the stars will be, and labels every value by how certain it is.',
    role: 'Personal project. Designed and directed by me, built with AI tools.',
    tags: ['Product design', 'Design system', 'Accessibility'],
    accent: '#8CC3CF',
    href: '/projects/valo',
    live: 'https://valo.garv-malik.workers.dev',
    desktop: { src: '/valo/day-light-desktop.jpg', alt: 'Valo day view for Tampere: light phases, sun, cloud, wind and temperature on one timeline', w: 1280, h: 900 },
    phones: [phone('valo-phone', 'Valo light map on a phone', 585, 996)],
  },
  {
    title: 'Talos Care',
    question: 'How do you say what you’re embarrassed to tell a doctor?',
    desc: 'Talos is a chat and voice assistant that asks sensitive health questions before the appointment. The patient reviews the summary first, then hands it to the doctor with a QR code.',
    role: 'Team project. UX engineer and system architect.',
    tags: ['Conversational UX', 'Voice design', 'AI integration', 'Prototyping'],
    accent: '#5B9B43',
    href: '/projects/talos',
    phones: [
      phone('talos-home', 'Talos Care home screen with a Start Screening button', 600, 1300),
      phone('talos-voice', 'Talos Care voice mode listening to the patient', 600, 1308),
      phone('talos-summary', 'Talos Care summary that the patient reviews before sharing', 600, 1308),
    ],
  },
  {
    title: 'MyTown',
    question: 'You’ve just moved to Finland. What do you do first?',
    desc: 'International students get their first weeks’ tasks from emails, websites and group chats. MyTown turns them into one ordered checklist, with local events and a support hub.',
    role: 'Group project. Co-creation workshop, data analysis, UI design with the team, and the design system.',
    tags: ['Service concept', 'Co-creation', 'UX research', 'Design system'],
    accent: '#FF844B',
    href: '/projects/mytown',
    phones: [
      phone('mytown-home', 'MyTown home screen with a first week checklist', 600, 1408),
      phone('mytown-sim', 'MyTown step-by-step guide to getting a SIM card', 600, 1408),
      phone('mytown-support', 'MyTown support hub with frequently asked questions by topic', 600, 1408),
    ],
  },
  {
    title: 'Kajo',
    question: 'Is it worth going outside for the aurora tonight?',
    desc: 'A single “chance of aurora” number hides the clouds. Kajo gives Finland one plain answer for tonight, shows the evidence behind it, and has a red night-vision mode for eyes used to the dark.',
    role: 'Personal project. Designed and directed by me, built with AI tools.',
    tags: ['Product design', 'Design system', 'Data visualisation'],
    accent: '#72E3B4',
    href: '/projects/kajo',
    live: 'https://kajo.garv-malik.workers.dev',
    desktop: { src: '/kajo/tonight-night-desktop.jpg', alt: 'Kajo on a cloudy night in Rovaniemi, with the verdict “Not favourable tonight”', w: 1280, h: 860 },
    phones: [phone('kajo-phone', 'Kajo in red night-vision mode on a phone', 585, 996)],
  },
]

const FRAME = 'absolute overflow-hidden border shadow-[0_18px_40px_rgba(0,0,0,0.35)]'
const FRAME_BORDER = 'rgba(128,128,128,0.35)'

const panelBg = (accent: string, c: Tokens) => `color-mix(in srgb, ${accent} 20%, ${c.surface})`

/* One desktop screen with a phone in front of it */
const DesktopAndPhone = ({ desktop, phone, eager }: { desktop: Shot; phone: Shot; eager?: boolean }) => (
  <>
    <div className={`${FRAME} rounded-lg left-[5%] top-[9%] w-[84%]`} style={{ borderColor: FRAME_BORDER }}>
      <Image src={desktop.src} alt={desktop.alt} width={desktop.w} height={desktop.h} loading={eager ? 'eager' : 'lazy'} sizes="(max-width: 1023px) 84vw, 48vw" className="block w-full h-auto" />
    </div>
    <div className={`${FRAME} rounded-xl md:rounded-2xl right-[4%] bottom-[-6%] w-[30%] md:w-[25%]`} style={{ borderColor: FRAME_BORDER }}>
      <Image src={phone.src} alt={phone.alt} width={phone.w} height={phone.h} sizes="(max-width: 1023px) 30vw, 15vw" className="block w-full h-auto" />
    </div>
  </>
)

/* Three phones side by side; two larger ones on small screens */
const PHONE_POS = [
  'left-[7%] w-[40%] top-[10%] md:left-[5%] md:w-[28.5%] md:top-[17%]',
  'left-[53%] w-[40%] top-[20%] md:left-[35.75%] md:w-[28.5%] md:top-[9%]',
  'hidden md:block md:left-[66.5%] md:w-[28.5%] md:top-[17%]',
]
const Phones = ({ shots }: { shots: Shot[] }) => shots.map((s, i) => (
  <div key={s.src} className={`${FRAME} rounded-xl md:rounded-2xl ${PHONE_POS[i]}`} style={{ borderColor: FRAME_BORDER }}>
    <Image src={s.src} alt={s.alt} width={s.w} height={s.h} sizes="(max-width: 767px) 40vw, (max-width: 1023px) 27vw, 16vw" className="block w-full h-auto" />
  </div>
))

const linkFocus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff4d00] rounded'

const FeaturedProject = ({ p, c, onView, eager }: { p: Featured; c: Tokens; onView: OnView; eager?: boolean }) => (
  <article className="group relative grid lg:grid-cols-12 gap-7 lg:gap-14 items-center">
    <div className="relative overflow-hidden rounded-xl aspect-[4/3] lg:col-span-7" style={{ background: panelBg(p.accent, c) }}>
      <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.015]">
        {p.desktop ? <DesktopAndPhone desktop={p.desktop} phone={p.phones[0]} eager={eager} /> : <Phones shots={p.phones} />}
      </div>
    </div>

    <div className="lg:col-span-5">
      <h3 className="text-5xl md:text-7xl uppercase" style={{ color: c.text }}>{p.title}</h3>
      <p className="mt-3 text-lg md:text-xl leading-snug" style={{ color: c.accentText }}>{p.question}</p>
      <p className="mt-4 text-sm md:text-[15px] leading-relaxed max-w-prose" style={{ color: c.text }}>{p.desc}</p>
      <p className="mt-4 text-[13px] leading-relaxed max-w-prose" style={{ color: c.textMuted }}>{p.role}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills used">
        {p.tags.map(t => (
          <li key={t} className="px-2.5 py-1 border rounded-sm text-[12px]" style={{ borderColor: c.border, color: c.textMuted }}>{t}</li>
        ))}
      </ul>
      <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-bold">
        {/* after:inset-0 stretches this link over the whole card */}
        <Link
          href={p.href}
          onClick={e => onView(e, p.href, p.accent)}
          className={`py-2 underline-offset-8 decoration-2 group-hover:underline after:absolute after:inset-0 after:content-[''] ${linkFocus}`}
          style={{ color: c.accentText }}
        >
          Read case study<span className="sr-only">: {p.title}</span> <span aria-hidden="true">→</span>
        </Link>
        {p.live && (
          <a href={p.live} target="_blank" rel="noopener noreferrer" className={`relative z-10 py-2 hover-accent ${linkFocus}`} style={{ color: c.text }}>
            Try the live app<span className="sr-only"> (opens in a new tab)</span> <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </div>
  </article>
)

/* ── More work ─────────────────────────────────────────────────────────── */

/* Mean reaction times from the study, on a zero baseline */
const NoiseChart = ({ accent, c }: { accent: string; c: Tokens }) => (
  <div className="absolute inset-0 flex items-end justify-center gap-[6%] px-[12%] pb-[9%]" role="img" aria-label="Mean reaction times: silent 563 ms, moderate noise 591 ms, loud noise 569 ms">
    {[['Silent', 563], ['Moderate', 591], ['Loud', 569]].map(([label, ms]) => (
      <div key={label} className="flex-1 h-full flex flex-col justify-end items-center gap-1.5 text-[11px]" style={{ color: c.text }}>
        <span>{ms} ms</span>
        <div className="w-full rounded-t-sm" style={{ height: `${(Number(ms) / 600) * 58}%`, background: accent }} />
        <span>{label}</span>
      </div>
    ))}
  </div>
)

/* Classifier accuracies from the thesis, on a zero baseline */
const ModelChart = ({ accent, c }: { accent: string; c: Tokens }) => (
  <div className="absolute inset-0 flex flex-col justify-center gap-[3.5%] px-[9%]" role="img" aria-label="Bar chart comparing the seven machine learning models tested in the thesis. LightGBM was the most accurate.">
    {([['Extra Trees', 75], ['Random Forest', 81], ['AdaBoost', 90], ['Logistic Regr.', 91], ['Gradient Boost.', 95], ['XGBoost', 97.8], ['LightGBM', 98.5]] as const).map(([name, acc]) => (
      <div key={name} className="flex items-center gap-3 text-[11px]" style={{ color: c.text }}>
        <span className="w-[42%] whitespace-nowrap">{name}</span>
        <div className="flex-1"><div className="h-2 rounded-r-sm" style={{ width: `${acc}%`, background: accent }} /></div>
      </div>
    ))}
  </div>
)

const TwoPhones = ({ shots }: { shots: Shot[] }) => shots.map((s, i) => (
  <div key={s.src} className={`${FRAME} rounded-lg w-[36%] ${i ? 'left-[53%] top-[20%]' : 'left-[11%] top-[10%]'}`} style={{ borderColor: FRAME_BORDER }}>
    <Image src={s.src} alt={s.alt} width={s.w} height={s.h} sizes="(max-width: 639px) 34vw, (max-width: 1279px) 17vw, 9vw" className="block w-full h-auto" />
  </div>
))

const MORE = [
  { title: 'CityLoop', kind: 'UX/UI design', desc: 'City discovery for Tampere, based on mood, weather and time of day.', accent: '#D95F30', href: '/projects/cityloop',
    shots: [phone('cityloop', 'CityLoop home screen with weather-based picks', 600, 1061), phone('cityloop-dining', 'CityLoop dining screen', 600, 1061)] },
  { title: 'PlayPal', kind: 'Interaction design', desc: 'Find people to play sports with, create a game and book a venue.', accent: '#2978FF', href: '/projects/playpal',
    shots: [phone('playpal', 'PlayPal home screen with upcoming games', 600, 1100), phone('playpal-book', 'PlayPal venue booking screen', 600, 1100)] },
  { title: 'Noise & Reaction', kind: 'Experimental research', desc: 'Does noise slow people down? A controlled experiment with three noise levels.', accent: '#E8B84B', href: '/projects/noise-experiment', Chart: NoiseChart },
  { title: 'EEG & ADHD', kind: 'Bachelor’s thesis', desc: 'Machine learning models that classify ADHD from the EEG recordings of 121 children.', accent: '#8B5CF6', href: '/projects/eeg-adhd', Chart: ModelChart },
]

export default function Work({ c, onView }: { c: Tokens; onView: OnView }) {
  return (
    <section id="projects" className="relative px-6 md:px-16 pt-20 md:pt-28 pb-24 md:pb-32 border-t transition-colors duration-300 scroll-mt-[52px]" style={{ background: c.bg, borderColor: c.border }} aria-labelledby="work-heading">
      <div className="max-w-7xl mx-auto">
        <h2 id="work-heading" className="text-6xl md:text-8xl uppercase mb-10 md:mb-16" style={{ color: c.text }}>Selected work</h2>
        <div className="flex flex-col gap-20 md:gap-28">
          {FEATURED.map((p, i) => <FeaturedProject key={p.title} p={p} c={c} onView={onView} eager={i === 0} />)}
        </div>

        <h2 className="text-4xl md:text-6xl uppercase mt-28 md:mt-40 mb-8 md:mb-10" style={{ color: c.text }}>More work</h2>
        <ul className="grid sm:grid-cols-2 xl:grid-cols-4 gap-x-6 gap-y-12">
          {MORE.map(({ title, kind, desc, accent, href, shots, Chart }) => (
            <li key={title} className="group relative">
              <div className="relative overflow-hidden rounded-xl aspect-[4/3]" style={{ background: panelBg(accent, c) }}>
                {shots && <TwoPhones shots={shots} />}
                {Chart && <Chart accent={accent} c={c} />}
              </div>
              <p className="mt-4 text-[12px]" style={{ color: c.textMuted }}>{kind}</p>
              <h3 className="mt-1 text-3xl uppercase">
                <Link href={href} onClick={e => onView(e, href, accent)} className={`group-hover:underline underline-offset-4 decoration-2 after:absolute after:inset-0 after:content-[''] ${linkFocus}`} style={{ color: c.text, fontFamily: 'inherit' }}>{title}</Link>
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed" style={{ color: c.textMuted }}>{desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
