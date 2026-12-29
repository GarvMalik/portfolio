import { Bars, Case, Nums, Rows, Sec } from '../../ui/parts'

const RESULTS: [string, string, string][] = [
  ['Reaction time, all three conditions', 'Friedman: χ²(2) = 0.75, p = .687', 'No'],
  ['Silent and moderate', 'Wilcoxon: Z = −1.68, p = .093', 'No'],
  ['Moderate and loud', 'Wilcoxon: Z = −.560, p = .575', 'No'],
  ['Silent and loud', 'Wilcoxon: Z = −.560, p = .575', 'No'],
  ['Ability to focus', 'F(2,14) = 5.25, p = .020', 'Yes'],
  ['Focus, silent and loud', 'p = .044', 'Yes'],
  ['Mental distraction', 'F(2,14) = 1.78, p = .206', 'No'],
  ['Hard to concentrate', 'F(2,14) = 2.12, p = .158', 'No'],
  ['Perceived performance', 'F(1.11, 7.77) = 0.54, p = .503', 'No'],
]

export default function Noise() {
  return (
    <Case
      slug="noise-experiment"
      lead={<p>We ran a controlled experiment to find out. We found no significant slowdown, but people felt less focused when it was loud.</p>}
      chart={<Bars label="Mean reaction time" max={591} items={[['Silent', 563, '563 ms'], ['Moderate noise', 591, '591 ms'], ['Loud noise', 569, '569 ms']]} />}
      facts={[
        ['My part', 'Researcher in a team of three with equal shares: Dilara Albayrak, Heejin Kang and me'],
        ['What', 'Study for the course Experimental Research (HTI.350) at Tampere University'],
        ['Tools', 'E-Prime 3.0, a Chronos response device and SPSS'],
      ]}
    >
      <Sec
        title="We found no significant slowdown"
      >
        <p>More than 20% of Europeans live with unhealthy noise levels, and noise is linked to poor sleep, cognitive impairment and heart disease. We expected that loud noise would also make people slower at a simple task.</p>
        <p>It didn’t, at least not that we could show. The largest gap between conditions was 28 ms, and silent and loud were only 6 ms apart. None of the differences was statistically significant (p = .687).</p>
      </Sec>

      <Sec title="But people noticed a difference">
        <p>After each round we asked people how it felt. They rated their focus significantly better in silence than in loud noise (p = .020 across the three conditions, p = .044 between silent and loud).</p>
        <p>Their ratings of their own performance didn’t change significantly, and neither did distraction. Focus was the only rating that did.</p>
        <p>If we had only measured the task, we would have missed it. People feeling less focused, even without a measurable drop in speed, can affect trust, satisfaction and whether they want to use a product again. That is why I want both kinds of measure: what people do, and how they feel about it.</p>
      </Sec>

      <Sec
        title="How we tested it"
        under={<Rows items={[
          ['The task', 'A number from 1 to 5 appeared on screen, and people pressed the matching button as fast and accurately as they could.'],
          ['Silent', 'Under 40 dB, wearing noise-cancelling headphones (Sony WH-1000XM5).'],
          ['Moderate', '40 to 60 dB of traffic noise.'],
          ['Loud', '60 to 80 dB of the same traffic noise.'],
          ['One session', 'Consent and background form, 10 practice trials, then 30 trials per condition with breaks of 1 to 2 minutes. About 20 minutes in all.'],
          ['The questions', 'Five Likert-scale items after each condition: focus, distraction, concentration, performance and speed.'],
        ]} />}
      >
        <p>Everyone did all three conditions, so each person was compared with themselves. We used a Latin square to vary the order, so practice or tiredness wouldn’t favour one condition.</p>
        <Nums items={[['8', 'people, with signed consent'], ['90', 'trials each'], ['25.5', 'mean age, from 21 to 29'], ['7', 'right-handed, and one left-handed']]} />
        <p>Everyone had normal hearing, normal or corrected vision and normal hand mobility, and no discomfort with loud sounds.</p>
      </Sec>

      <Sec
        title="All the results"
        under={<div className="scroll" tabIndex={0} role="region" aria-label="Table of results">
          <table>
            <thead><tr><th scope="col">What we compared</th><th scope="col">Test result</th><th scope="col">Significant</th></tr></thead>
            <tbody>{RESULTS.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2] === 'Yes' ? <b>Yes</b> : 'No'}</td></tr>)}</tbody>
          </table>
        </div>}
      >
        <p>Pairs of reaction times were compared with Wilcoxon signed-rank tests, with a Bonferroni-corrected threshold of p &lt; .017. That threshold applies to those three pairs only. The questionnaire used ANOVA, with a Greenhouse-Geisser correction where it was needed.</p>
      </Sec>

      <Sec
        title="What a null result taught me"
        under={<Rows items={[
          ['The task was easy', 'Pressing a button that matches a number takes little thought. Smith (1991) notes that noise mainly affects memory and attention, so a harder task might have shown more.'],
          ['Eight people is few', 'The study had little statistical power. A larger group might reveal effects we couldn’t see.'],
          ['What the three of us shared', 'Study design and research plan, consent forms, setup, recruiting, running sessions, the SPSS analysis and the report. A third each.'],
        ]} />}
      >
        <p>The null result was the most educational outcome. It forced us to think about effect size, statistical power, and whether our task was sensitive enough to pick up what we were measuring. Most real research looks like this.</p>
      </Sec>
    </Case>
  )
}
