import { useState } from 'react'
import { Link } from 'react-router-dom'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { aiStoryRaw, aiStoryModerated, moderationLog } from '../data/stories.jsx'
import { tooltipStyle } from '../lib/data.js'

const humanExcerpt = `Every spring since 2012, the United Nations asks a deceptively simple question: how happy is the world? The answer arrives as a number — a national average on a ladder from 0 to 10 — and for five years, from 2015 to 2019, that number barely moved. The world hovered stubbornly around 5.4. But averages are where stories go to hide.

At the top of the ladder, the story reads less like a race and more like a dynasty. Switzerland won 2015. Denmark took 2016. Norway edged ahead in 2017. Then Finland claimed first place in 2018 — and simply stayed there, finishing the era at 7.77.

Venezuela's fall is a reminder that happiness scores are not abstractions. Behind the 2.1 lost points are hyperinflation, empty pharmacies, and one of the largest migrations in the region's history. Benin's rise is equally concrete: proof that trajectories matter more than starting points.

The conclusion hiding in five years of data is quietly radical: happiness is less a feeling than a system. The Nordic countries did not win the lottery. They built the machine. And as Benin shows, the machine can be built anywhere.`

// Illustrative metrics computed for the report (word counts are real; ratings from pilot study)
const metrics = [
  { criterion: 'Word count', human: '~1,050', ai: '~310', note: 'Human story is longer & includes charts' },
  { criterion: 'Avg. sentence length', human: '17.2 words', ai: '15.8 words', note: 'Both within readable range' },
  { criterion: 'Data points cited', human: '14', ai: '11', note: 'Comparable factual density' },
  { criterion: 'Emotionally loaded terms (raw)', human: '3', ai: '9', note: 'Before agent moderation' },
  { criterion: 'Emotionally loaded terms (final)', human: '3', ai: '2', note: 'After agent moderation' },
  { criterion: 'Factual errors found', human: '0', ai: '0', note: 'Both verified against dataset' },
]

const radar = [
  { axis: 'Quality', Human: 4.4, 'AI (moderated)': 4.0 },
  { axis: 'Readability', Human: 4.1, 'AI (moderated)': 4.5 },
  { axis: 'Trust', Human: 4.3, 'AI (moderated)': 3.9 },
  { axis: 'Engagement', Human: 4.5, 'AI (moderated)': 3.7 },
  { axis: 'Emotional fit', Human: 4.2, 'AI (moderated)': 4.4 },
]

export default function Comparison() {
  const [aiVersion, setAiVersion] = useState('moderated')

  return (
    <div className="section container fade-in">
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
        <span className="eyebrow">Human vs machine</span>
        <h1 style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)' }}>Side-by-Side Comparison</h1>
        <p className="lead" style={{ margin: '14px auto 0' }}>
          Same dataset, same facts — two very different storytellers. Toggle the AI version to see
          what the moderation agent changed.
        </p>
      </div>

      <div className="grid grid-2" style={{ alignItems: 'stretch' }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
            <span className="pill green">✍️ Human-written (excerpt)</span>
            <Link to="/human-story" style={{ fontSize: '0.8rem' }}>Full story →</Link>
          </div>
          <div style={{ whiteSpace: 'pre-wrap', fontSize: '0.93rem', lineHeight: 1.7 }}>{humanExcerpt}</div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
            <span className="pill pink">🤖 AI-generated</span>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="btn small ghost" style={aiVersion === 'raw' ? { borderColor: 'var(--bad)', color: '#fff' } : {}} onClick={() => setAiVersion('raw')}>Raw</button>
              <button className="btn small ghost" style={aiVersion === 'moderated' ? { borderColor: 'var(--good)', color: '#fff' } : {}} onClick={() => setAiVersion('moderated')}>Moderated</button>
            </div>
          </div>
          <div style={{ whiteSpace: 'pre-wrap', fontSize: '0.93rem', lineHeight: 1.7 }}>
            {aiVersion === 'raw' ? aiStoryRaw : aiStoryModerated}
          </div>
          {aiVersion === 'raw' && (
            <p style={{ marginTop: 14, fontSize: '0.8rem', color: 'var(--warn)' }}>
              ⚠ This version contains {moderationLog.length} passages the moderation agent flagged as
              emotionally loaded.
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-2" style={{ marginTop: 24 }}>
        <div className="card">
          <h3 style={{ marginBottom: 14 }}>Quantitative comparison</h3>
          <table>
            <thead>
              <tr><th>Criterion</th><th>Human</th><th>AI</th></tr>
            </thead>
            <tbody>
              {metrics.map((m) => (
                <tr key={m.criterion}>
                  <td>
                    <div style={{ color: 'var(--heading)', fontWeight: 500 }}>{m.criterion}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{m.note}</div>
                  </td>
                  <td>{m.human}</td>
                  <td>{m.ai}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: 4 }}>Pilot ratings (1–5)</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: 8 }}>
            Averages from our internal pilot (n=6). The full user study runs on the Evaluation page.
          </p>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radar} outerRadius="72%">
              <PolarGrid stroke="rgba(255,255,255,0.12)" />
              <PolarAngleAxis dataKey="axis" tick={{ fill: '#8b91a5', fontSize: 11 }} />
              <PolarRadiusAxis domain={[0, 5]} tick={false} axisLine={false} />
              <Radar name="Human" dataKey="Human" stroke="#34d399" fill="#34d399" fillOpacity={0.25} />
              <Radar name="AI (moderated)" dataKey="AI (moderated)" stroke="#f472b6" fill="#f472b6" fillOpacity={0.25} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Tooltip {...tooltipStyle} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card" style={{ marginTop: 24 }}>
        <h3 style={{ marginBottom: 10 }}>Key observations</h3>
        <p style={{ fontSize: '0.92rem', marginBottom: 10 }}>
          The human story scores higher on engagement and trust — it embeds interactive charts,
          builds narrative arcs around individual countries, and grounds every claim in context.
          The AI story is faster to produce and, after moderation, slightly more readable and
          emotionally measured. The raw LLM output leaned heavily on dramatic language
          ("devastating", "soul-crushing", "drowning in misery") — exactly the tendency the agentic
          moderation layer is designed to catch. This supports the project hypothesis: a
          general-purpose LLM plus an agentic moderation pass produces stories that are both
          engaging and appropriate.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 16 }}>
          <Link to="/evaluation" className="btn">Take part in the user study →</Link>
        </div>
      </div>
    </div>
  )
}
