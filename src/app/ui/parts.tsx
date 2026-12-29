import Image from 'next/image'
import Link from 'next/link'
import { ViewTransition } from 'react'
import { CopyEmail, ThemeToggle, Zoom } from './client'
import { ALL, project, type Crop, type Project, type Shot } from './projects'

export const EMAIL = 'thegarvmalik@gmail.com'
type Kids = { children: React.ReactNode }

/** Opens in a new tab, and says so to screen readers. */
export const Out = ({ href, children, className }: Kids & { href: string; className?: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
    {children}<span className="sr-only"> (opens in a new tab)</span>
  </a>
)

export const Header = ({ back }: { back?: string }) => (
  <>
    <a href="#main-content" className="skip">Skip to content</a>
    <header className="top">
      {back ? <Link href={`/#${back}`} transitionTypes={['close']} className="home"><span aria-hidden="true">← </span>All work</Link> : <Link href="/" className="home">Garv Malik</Link>}
      <nav aria-label="Main">
        {!back && <a href="#projects" className="wide">Work</a>}
        <Link href="/#about" className={back && 'wide'}>About</Link>
        <a href="/garv-malik-cv.pdf" target="_blank" rel="noopener">CV<span className="sr-only"> (PDF, opens in a new tab)</span></a>
        <a href="#contact">Contact</a>
      </nav>
      <ThemeToggle />
    </header>
  </>
)

export const Contact = () => (
  <footer id="contact" className="contact">
    <h2 className="caps">Open to internships and junior roles</h2>
    <p>UX/UI, in Finland and Europe. Email is the quickest way to reach me.</p>
    <a className="caps mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
    <div className="acts">
      <CopyEmail email={EMAIL} />
      <a className="btn" href="/garv-malik-cv.pdf" download>Download CV</a>
    </div>
    <ul className="links">
      <li><Out href="https://linkedin.com/in/thegarvmalik">LinkedIn</Out></li>
      <li><Out href="https://github.com/garvmalik">GitHub</Out></li>
      <li><Out href="https://www.behance.net/garvmalik">Behance</Out></li>
      <li>© 2026 Garv Malik</li>
    </ul>
  </footer>
)

/** Shows one region of a screenshot, scaled up. */
export const Cropped = ({ shot, crop, eager, sizes }: { shot: Shot; crop: Crop; eager?: boolean; sizes: string }) => (
  <span className="crop" style={{ aspectRatio: (crop.w * shot.w) / (crop.h * shot.h) }}>
    <Image
      src={shot.src} width={shot.w} height={shot.h} alt={crop.alt} sizes={sizes} loading={eager ? 'eager' : 'lazy'}
      style={{ width: `${100 / crop.w}%`, left: `${(-100 * crop.x) / crop.w}%`, transform: `translateY(${-100 * crop.y}%)` }}
    />
  </span>
)

/**
 * The answer on the homepage and the full screen on the case page share a name, so opening a
 * project zooms out from one to the other. Only the full screen is drawn during the move,
 * starting on the cropped region (object-position in globals.css), so nothing is seen double.
 */
export const Answer = ({ slug, children }: Kids & { slug: string }) => (
  <ViewTransition
    name={`answer-${slug}`}
    share={{ open: `morph open at-${slug}`, close: `morph close at-${slug}`, default: 'none' }}
    default="none"
  >
    {children}
  </ViewTransition>
)

const colours = (p: Project) => ({ '--c': p.colour, '--on': p.on, '--ad': p.accent[0], '--al': p.accent[1], '--pale': p.pale, '--mix': p.on === '#ffffff' ? '26%' : '11%' }) as React.CSSProperties

/** Page shell for a case study: question, plain answer, facts, and the screen the homepage crop came from. */
export function Case({ slug, lead, facts, hero, chart, children }: Kids & {
  slug: string
  lead: React.ReactNode
  facts: [string, React.ReactNode][]
  hero?: React.ReactNode
  /** For studies without screens: the main result, shown beside the question. */
  chart?: React.ReactNode
}) {
  const p = project(slug)
  const next = ALL[(ALL.indexOf(p) + 1) % ALL.length]
  return (
    <div className="world" style={colours(p)}>
      <Header back={slug} />
      <main id="main-content">
        <section className={hero ? 'open' : 'open charted'}>
          <div className="open-text">
            <p className="tag"><b>{p.name}</b> {p.kind}</p>
            <h1 className="caps q">{p.question}</h1>
            <div className="lead">{lead}</div>
            <dl className="facts">
              {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
          {hero && <div className="open-shot">{hero}</div>}
          {chart}
        </section>
        {children}
      </main>
      <nav aria-label="Next project">
        <Link className="next" href={`/projects/${next.slug}`} style={{ background: next.colour, color: next.on }}>
          <span className="tag">Next: <b>{next.name}</b> {next.kind}</span>
          <span className="caps q">{next.question}</span>
        </Link>
      </nav>
      <Contact />
    </div>
  )
}

/** The full phone screen a homepage crop grows into. */
export const HeroScreen = ({ slug }: { slug: string }) => {
  const { shot } = project(slug)
  if (!shot) return null
  return (
    <Answer slug={slug}>
      <span className="screen"><Image src={shot.src} width={shot.w} height={shot.h} alt={shot.alt} sizes="(max-width: 899px) 78vw, 380px" loading="eager" /></span>
    </Answer>
  )
}

/** One chapter: heading, text, and optionally a figure beside or under the text it explains. */
export const Sec = ({ id, title, side, under, flip, children }: { children?: React.ReactNode; id?: string; title: string; side?: React.ReactNode; under?: React.ReactNode; flip?: boolean }) => (
  <section id={id} className={`sec${side ? ' has-side' : ''}${flip ? ' flip' : ''}`}>
    {side
      ? <div className="talk"><h2 className="caps">{title}</h2><div className="txt">{children}</div></div>
      : <><h2 className="caps">{title}</h2>{children && <div className="txt">{children}</div>}</>}
    {side && <div className="side">{side}</div>}
    {under && <div className="under">{under}</div>}
  </section>
)

export const Fig = ({ src, w, h, alt, cap, sizes = '(max-width: 899px) 92vw, 600px', phone, full }: Shot & {
  cap?: React.ReactNode
  sizes?: string
  phone?: boolean
  /** A longer version to open when enlarged. */
  full?: { src: string; h: number }
}) => (
  <figure className={phone ? 'fig phone' : 'fig'}>
    <Zoom src={full?.src ?? src} w={w} h={full?.h ?? h} alt={alt}><Image src={src} width={w} height={h} alt={alt} sizes={phone ? '(max-width: 899px) 60vw, 300px' : sizes} /></Zoom>
    {cap && <figcaption>{cap}</figcaption>}
  </figure>
)

/** Numbered notes tied to exact spots on a screen. The numbers are the same on every screen size. */
export const Pins = ({ wide, tall, notes }: {
  wide: Shot
  tall: Shot
  /** Leave out `tall` when the phone picture doesn't show the thing. */
  notes: { wide: [number, number]; tall?: [number, number]; text: React.ReactNode }[]
}) => (
  <div className="pins">
    {([['wide', wide, '(max-width: 899px) 1px, 860px'], ['tall', tall, '(max-width: 899px) 80vw, 1px']] as const).map(([k, s, sizes]) => (
      <div key={k} className={`pinned on-${k}`}>
        <Zoom {...s}><Image src={s.src} width={s.w} height={s.h} alt="" sizes={sizes} /></Zoom>
        {notes.map((n, i) => {
          const at = n[k]
          return at && <span key={i} className="pin" aria-hidden="true" style={{ left: `${at[0] * 100}%`, top: `${at[1] * 100}%` }}>{i + 1}</span>
        })}
      </div>
    ))}
    <ol>{notes.map((n, i) => <li key={i} className={n.tall ? undefined : 'no-tall'}>{n.text}</li>)}</ol>
  </div>
)

/** Term and explanation pairs. */
export const Rows = ({ items }: { items: [React.ReactNode, React.ReactNode][] }) => (
  <dl className="rows">{items.map(([k, v], i) => <div key={i}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
)

/** A few numbers, each with what it means. */
export const Nums = ({ items, long }: { items: [string, string][]; long?: boolean }) => (
  <dl className={long ? 'nums long' : 'nums'}>{items.map(([n, t]) => <div key={t}><dt>{t}</dt><dd className="caps">{n}</dd></div>)}</dl>
)

/** Horizontal bars on a zero baseline, with the value written on each. */
export const Bars = ({ label, max, items }: { label: string; max: number; items: [name: string, value: number, text: string][] }) => (
  <figure className="chart">
    <figcaption>{label}</figcaption>
    <div role="img" aria-label={`${label}: ${items.map(([n, , t]) => `${n} ${t}`).join(', ')}`}>
      {items.map(([n, v, t]) => <div key={n}><span>{n}</span><span className="bar"><i style={{ width: `calc((100% - 5.5em) * ${v / max})` }} /><b>{t}</b></span></div>)}
    </div>
  </figure>
)

export { colours }
