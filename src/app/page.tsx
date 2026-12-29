import Link from 'next/link'
import { Answer, Contact, Cropped, Header, Out, Rows, colours } from './ui/parts'
import { FEATURED, MORE, type Project } from './ui/projects'

const Panel = ({ p, first }: { p: Project; first: boolean }) => (
  <article id={p.slug} className="panel" style={colours(p)}>
    <div className="ask">
      <p className="tag"><b>{p.name}</b> {p.kind}</p>
      <h2 className="caps q"><span className="sr-only">{p.name}: </span>{p.question}</h2>
    </div>
    <Answer slug={p.slug}>
      <div className="shots">
        {p.crops!.map(c => <Cropped key={c.y} shot={p.shot!} crop={c} eager={first} sizes="(max-width: 899px) 100vw, 42vw" />)}
      </div>
    </Answer>
    <div className="more">
      <p>{p.summary}</p>
      <p className="part">{p.part}.</p>
      <div className="ways">
        <Link className="go" transitionTypes={['open']} href={`/projects/${p.slug}`}>{p.cta}<span className="sr-only">: {p.name} case study</span> <i aria-hidden="true">→</i></Link>
        {p.live && <Out className="also" href={p.live}>Try the app</Out>}
      </div>
    </div>
  </article>
)

/* Real numbers from the two studies, drawn on a zero baseline. */
const BARS: Record<string, { label: string; max: number; rows: [string, number, string][] }> = {
  'noise-experiment': { label: 'Mean reaction times', max: 640, rows: [['Silent', 563, '563 ms'], ['Moderate', 591, '591 ms'], ['Loud', 569, '569 ms']] },
  'eeg-adhd': { label: 'Accuracy on six-second segments of EEG', max: 100, rows: [['Extra Trees', 75, '75%'], ['LightGBM', 98.5, '98.5%'], ['CNN', 98.53, '98.53%']] },
}

const Small = ({ p }: { p: Project }) => {
  const bars = BARS[p.slug]
  return (
    <article id={p.slug} className="small" style={colours(p)}>
      <p className="tag"><b>{p.name}</b> {p.kind}</p>
      <h2 className="caps q"><span className="sr-only">{p.name}: </span>{p.question}</h2>
      {p.shot && <Answer slug={p.slug}><div className="pic"><Cropped shot={p.shot} crop={p.crops![0]} sizes="(max-width: 479px) 100vw, 480px" /></div></Answer>}
      {bars && (
        <div className="bars" role="img" aria-label={`${bars.label}: ${bars.rows.map(r => `${r[0]} ${r[2]}`).join(', ')}`}>
          {bars.rows.map(([name, n, text]) => <div key={name}><span>{name}</span><span><span style={{ width: `${(n / bars.max) * 100}%` }}>{text}</span></span></div>)}
        </div>
      )}
      <div>
        <p>{p.summary} {p.part}.</p>
        <Link className="go" transitionTypes={['open']} href={`/projects/${p.slug}`}>{p.cta}<span className="sr-only">: {p.name}</span> <i aria-hidden="true">→</i></Link>
      </div>
    </article>
  )
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="hello">
          <h1 className="caps name">Garv <span>Malik</span></h1>
          <div>
            <p className="role">UX/UI designer who takes ideas from first research to working product.</p>
            <p className="now">I study Human-Technology Interaction at Tampere University, and I’m looking for internships and junior roles in Finland and Europe.</p>
            <div className="acts">
              <a className="btn main" href="#projects">See 8 projects</a>
              <a className="btn" href="/garv-malik-cv.pdf" download>Download CV</a>
            </div>
          </div>
        </section>

        <section id="projects" aria-label="Work">
          {FEATURED.map((p, i) => <Panel key={p.slug} p={p} first={i === 0} />)}
          <div className="others">{MORE.map(p => <Small key={p.slug} p={p} />)}</div>
        </section>

        <section id="manifesto" className="belief" aria-label="What I believe about design">
          <p className="caps">Good design is not what you see first. It’s what you don’t notice <em>while everything just works.</em></p>
        </section>

        <section id="about" className="about">
          <h2 className="caps">Who am I?</h2>
          <div>
            <p className="first">I’m Garv. I studied computer science, then moved to design. Now I’m doing a Master’s in Human-Technology Interaction at Tampere University.</p>
            <p>I like taking something that feels complicated and making it feel obvious in hindsight. With MyTown and PlayPal, that started with talking to people and finding out where they get stuck, before anyone drew a screen.</p>
            <p>So far I’ve worked on a city guide that starts from your mood, a relocation guide for international students, an app for finding people to play sports with, an assistant that helps patients say things they’re too embarrassed to tell their doctor, and two weather apps: one for photographers, one for aurora watchers.</p>
            <p>Different problems, same instinct: figure out what’s actually in someone’s way, then get out of it.</p>
          </div>
          <div id="about-skills" className="rows-wrap">
            <Rows items={[
              ['Design', 'UX/UI, design systems, user flows, prototyping'],
              ['Research', 'Interviews, testing, affinity mapping'],
              ['Tools', 'Figma, Miro, Mural'],
              ['Curious about', 'Emotional interaction, and why people behave the way they do'],
            ]} />
          </div>
        </section>
      </main>
      <Contact />
    </>
  )
}
