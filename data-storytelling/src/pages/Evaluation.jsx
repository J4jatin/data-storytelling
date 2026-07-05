import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { evaluationCriteria } from '../data/stories.jsx'
import { submitEvaluation } from '../api.js'
import { tooltipStyle } from '../lib/data.js'

const LABELS = ['1 · Poor', '2 · Fair', '3 · OK', '4 · Good', '5 · Excellent']

function RatingBlock({ story, ratings, setRatings, color }) {
  return (
    <div className="card" style={{ flex: 1, minWidth: 300 }}>
      <span className={`pill ${color}`} style={{ marginBottom: 18 }}>
        {story === 'human' ? '✍️ Human-written story' : '🤖 AI story (moderated)'}
      </span>
      {evaluationCriteria.map((c) => (
        <div key={c.key} style={{ margin: '18px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
            <div>
              <div style={{ color: 'var(--heading)', fontWeight: 600, fontSize: '0.9rem' }}>{c.label}</div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-dim)' }}>{c.desc}</div>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--accent-2)', fontWeight: 700, whiteSpace: 'nowrap' }}>
              {LABELS[ratings[c.key] - 1]}
            </div>
          </div>
          <input
            type="range" min="1" max="5" step="1"
            value={ratings[c.key]}
            onChange={(e) => setRatings({ ...ratings, [c.key]: +e.target.value })}
          />
        </div>
      ))}
    </div>
  )
}

const initial = Object.fromEntries(evaluationCriteria.map((c) => [c.key, 3]))

export default function Evaluation() {
  const [human, setHuman] = useState({ ...initial })
  const [ai, setAi] = useState({ ...initial })
  const [comment, setComment] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | done
  const [source, setSource] = useState('mock')

  async function submit() {
    setStatus('sending')
    const res = await submitEvaluation({ ratings: { human, ai }, comment })
    setSource(res.source)
    setStatus('done')
  }

  const chartData = evaluationCriteria.map((c) => ({
    criterion: c.label, Human: human[c.key], 'AI (moderated)': ai[c.key],
  }))

  return (
    <div className="section container fade-in">
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
        <span className="eyebrow">User study</span>
        <h1 style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)' }}>Evaluate the Stories</h1>
        <p className="lead" style={{ margin: '14px auto 0' }}>
          Read both stories first, then rate each on five criteria. Your ratings feed the
          evaluation section of the final report.
        </p>
      </div>

      {status !== 'done' ? (
        <>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            <RatingBlock story="human" ratings={human} setRatings={setHuman} color="green" />
            <RatingBlock story="ai" ratings={ai} setRatings={setAi} color="pink" />
          </div>

          <div className="card" style={{ marginTop: 20 }}>
            <h3 style={{ marginBottom: 10 }}>Your ratings at a glance</h3>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={chartData}>
                <XAxis dataKey="criterion" stroke="#8b91a5" fontSize={11} interval={0} />
                <YAxis domain={[0, 5]} stroke="#8b91a5" fontSize={11} />
                <Tooltip {...tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="Human" fill="#34d399" radius={[5, 5, 0, 0]} />
                <Bar dataKey="AI (moderated)" fill="#f472b6" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="card" style={{ marginTop: 20 }}>
            <h3 style={{ marginBottom: 10 }}>Comments (optional)</h3>
            <textarea
              rows={4} style={{ width: '100%', resize: 'vertical' }}
              placeholder="Which story did you prefer, and why? Did anything feel off?"
              value={comment} onChange={(e) => setComment(e.target.value)}
            />
            <button className="btn" style={{ marginTop: 16 }} onClick={submit} disabled={status === 'sending'}>
              {status === 'sending' ? 'Submitting…' : 'Submit evaluation'}
            </button>
          </div>
        </>
      ) : (
        <div className="card fade-in" style={{ maxWidth: 620, margin: '0 auto', textAlign: 'center', padding: 44 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
          <h2 style={{ marginBottom: 10 }}>Thank you!</h2>
          <p style={{ color: 'var(--text-dim)', marginBottom: 6 }}>
            Your evaluation has been recorded{source === 'backend' ? ' on the server' : ' locally (demo mode — backend not connected)'}.
          </p>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-dim)' }}>
            Human avg: <strong style={{ color: 'var(--good)' }}>
              {(Object.values(human).reduce((a, b) => a + b, 0) / 5).toFixed(1)}
            </strong>
            {' · '}AI avg: <strong style={{ color: 'var(--accent-3)' }}>
              {(Object.values(ai).reduce((a, b) => a + b, 0) / 5).toFixed(1)}
            </strong>
          </p>
          <button className="btn ghost" style={{ marginTop: 22 }} onClick={() => { setStatus('idle'); setHuman({ ...initial }); setAi({ ...initial }); setComment('') }}>
            Submit another response
          </button>
        </div>
      )}
    </div>
  )
}
