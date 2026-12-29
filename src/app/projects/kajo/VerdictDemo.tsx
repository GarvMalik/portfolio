"use client"
import { useState } from 'react'
import type { Tokens } from '../_shared'

// Category thresholds from Kajo's FORECAST_METHODOLOGY.md, section 7.
const CATEGORIES = [
  { min: 0.5,  verdict: 'Go out now',     outlook: 'highly promising' },
  { min: 0.3,  verdict: 'Go out now',     outlook: 'promising' },
  { min: 0.15, verdict: 'Keep watching',  outlook: 'moderate' },
  { min: 0.06, verdict: 'Low chance',     outlook: 'low' },
  { min: 0,    verdict: 'Not favourable', outlook: 'very low' },
]
const PRESETS = [
  { label: 'Strong aurora, overcast', activity: 85, cloud: 100 },
  { label: 'Weak aurora, clear sky',  activity: 10, cloud: 5 },
  { label: 'Both on your side',       activity: 75, cloud: 15 },
]

export const VerdictDemo = ({ c, accent }: { c: Tokens, accent: string }) => {
  const [activity, setActivity] = useState(85)
  const [cloud, setCloud] = useState(100)
  const a = activity / 100
  const clear = 1 - cloud / 100
  const rank = CATEGORIES.findIndex(k => a * clear >= k.min)
  const { verdict, outlook } = CATEGORIES[rank]
  const limit = clear <= a ? 'Clouds are the limit.' : 'Aurora activity is the limit.'

  return (
    <div className="border p-5 md:p-8 space-y-6" style={{ borderColor: c.border, background: c.cardBg }}>
      <div className="flex flex-wrap gap-2">
        {PRESETS.map(p => (
          <button
            key={p.label}
            type="button"
            onClick={() => { setActivity(p.activity); setCloud(p.cloud) }}
            className="min-h-11 px-4 border font-mono text-xs cursor-pointer hover:border-[#ff4d00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4d00]"
            style={{ borderColor: c.textFaint, color: c.text }}
          >
            {p.label}
          </button>
        ))}
      </div>
      {[
        { id: 'kajo-activity', label: 'Aurora activity', value: activity, set: setActivity, text: `${activity} of 100` },
        { id: 'kajo-cloud',    label: 'Cloud cover',     value: cloud,    set: setCloud,    text: `${cloud} %` },
      ].map(s => (
        <div key={s.id}>
          <div className="flex justify-between font-mono text-sm" style={{ color: c.text }}>
            <label htmlFor={s.id}>{s.label}</label>
            <span aria-hidden="true">{s.text}</span>
          </div>
          <input
            id={s.id} type="range" min={0} max={100} value={s.value}
            aria-valuetext={s.text}
            onChange={e => s.set(Number(e.target.value))}
            className="w-full h-11 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff4d00]"
            style={{ accentColor: accent }}
          />
        </div>
      ))}
      <div className="border-t pt-6" style={{ borderColor: c.border }}>
        <output htmlFor="kajo-activity kajo-cloud" className="block">
          <span className="block text-2xl font-black uppercase tracking-tight" style={{ color: c.text }}>{verdict}</span>
          <span className="block font-mono text-sm mt-2" style={{ color: c.textMuted }}>
            Outlook: {outlook}. {rank > 1 && limit}
          </span>
        </output>
        <div className="flex gap-1 max-w-60 mt-4" aria-hidden="true">
          {CATEGORIES.map((k, i) => (
            <span key={k.outlook} className="h-1.5 flex-1 rounded-full"
              style={{ background: i < 5 - rank ? accent : 'transparent', border: `1px solid ${i < 5 - rank ? accent : c.textFaint}` }} />
          ))}
        </div>
      </div>
      <p className="font-mono text-xs leading-relaxed" style={{ color: c.textMuted }}>
        Simplified: one fully dark hour, with Kajo’s real category thresholds. Moonlight and model disagreement are left out.
      </p>
    </div>
  )
}
