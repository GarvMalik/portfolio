'use client'
import { useState } from 'react'

// Category thresholds from Kajo's FORECAST_METHODOLOGY.md, section 7.
const CATEGORIES = [
  { min: 0.5, verdict: 'Go out now', outlook: 'highly promising' },
  { min: 0.3, verdict: 'Go out now', outlook: 'promising' },
  { min: 0.15, verdict: 'Keep watching', outlook: 'moderate' },
  { min: 0.06, verdict: 'Low chance', outlook: 'low' },
  { min: 0, verdict: 'Not favourable', outlook: 'very low' },
]
const PRESETS = [
  { label: 'Strong aurora, overcast', activity: 85, cloud: 100 },
  { label: 'Weak aurora, clear sky', activity: 10, cloud: 5 },
  { label: 'Both on your side', activity: 75, cloud: 15 },
]

export function VerdictDemo() {
  const [activity, setActivity] = useState(85)
  const [cloud, setCloud] = useState(100)
  const a = activity / 100
  const clear = 1 - cloud / 100
  const rank = CATEGORIES.findIndex(k => a * clear >= k.min)
  const { verdict, outlook } = CATEGORIES[rank]
  const limit = clear <= a ? 'Clouds are the limit.' : 'Aurora activity is the limit.'

  return (
    <div className="demo">
      <div className="picks" role="group" aria-label="Example nights">
        {PRESETS.map(p => (
          <button key={p.label} type="button" aria-pressed={p.activity === activity && p.cloud === cloud} onClick={() => { setActivity(p.activity); setCloud(p.cloud) }}>{p.label}</button>
        ))}
      </div>
      {[
        { id: 'kajo-activity', label: 'Aurora activity', value: activity, set: setActivity, text: `${activity} of 100` },
        { id: 'kajo-cloud', label: 'Cloud cover', value: cloud, set: setCloud, text: `${cloud} %` },
      ].map(s => (
        <div key={s.id}>
          <div className="row"><label htmlFor={s.id}>{s.label}</label><span aria-hidden="true">{s.text}</span></div>
          <input id={s.id} type="range" min={0} max={100} value={s.value} aria-valuetext={s.text} onChange={e => s.set(Number(e.target.value))} />
        </div>
      ))}
      <output htmlFor="kajo-activity kajo-cloud">
        <span className="caps">{verdict}</span>
        <span>Outlook: {outlook}. {rank > 1 && limit}</span>
        <span className="meter" aria-hidden="true">{CATEGORIES.map((k, i) => <span key={k.outlook} className={i < 5 - rank ? 'on' : undefined} />)}</span>
      </output>
      <p className="note">Simplified: one fully dark hour, with Kajo’s real category thresholds. Moonlight and model disagreement are left out.</p>
    </div>
  )
}
