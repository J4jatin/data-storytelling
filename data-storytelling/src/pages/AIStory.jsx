import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { generateStory, moderateStory } from '../api.js'

const STEPS = [
  { id: 'prompt', label: 'Build prompt from dataset statistics', icon: '🧾' },
  { id: 'generate', label: 'General LLM generates the story', icon: '🤖' },
  { id: 'agent', label: 'Agentic LLM reviews emotional content', icon: '🕵️' },
  { id: 'done', label: 'Moderated story ready', icon: '✅' },
]

function Typewriter({ text, speed = 6, onDone }) {
  const [shown, setShown] = useState('')
  const doneRef = useRef(false)
  useEffect(() => {
    doneRef.current = false
    setShown('')
    let i = 0
    const int = setInterval(() => {
      i += 3
      setShown(text.slice(0, i))
      if (i >= text.length && !doneRef.current) {
        doneRef.current = true
        clearInterval(int)
        onDone?.()
      }
    }, speed)
    return () => clearInterval(int)
  }, [text])
  const typing = shown.length < text.length
  return (
    <div className={typing ? 'typing-cursor' : ''} style={{ whiteSpace: 'pre-wrap' }}>{shown}</div>
  )
}

export default function AIStory() {
  const [phase, setPhase] = useState('idle') // idle | generating | raw | moderating | moderated
  const [rawStory, setRawStory] = useState('')
  const [modStory, setModStory] = useState('')
  const [log, setLog] = useState([])
  const [tab, setTab] = useState('moderated')
  const [source, setSource] = useState('mock')

  const step = { idle: -1, generating: 1, raw: 1, moderating: 2, moderated: 3 }[phase]

  async function run() {
    setPhase('generating')
    setRawStory(''); setModStory(''); setLog([])
    const gen = await generateStory('world-happiness')
    setSource(gen.source)
    setRawStory(gen.story)
    setPhase('raw')
  }

  async function moderate() {
    setPhase('moderating')
    const mod = await moderateStory(rawStory)
    setModStory(mod.story)
    setLog(mod.log || [])
    setPhase('moderated')
    setTab('moderated')
  }

  return (
    <div className="section container fade-in">
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
        <span className="pill pink">🤖 AI-generated story</span>
        <h1 style={{ marginTop: 18, fontSize: 'clamp(1.8rem,4vw,2.6rem)' }}>The Machine Tells the Story</h1>
        <p className="lead" style={{ margin: '14px auto 0' }}>
          The same World Happiness dataset — but this time a general LLM writes the narrative,
          and an <strong style={{ color: 'var(--heading)' }}>agentic LLM</strong> moderates its emotional
          content before publication.
        </p>
      </div>

      {/* Pipeline */}
      <div className="card" style={{ maxWidth: 860, margin: '0 auto 28px' }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {STEPS.map((s, i) => {
            const state = i < step ? 'done' : i === step ? 'active' : 'todo'
            return (
              <div key={s.id} style={{
                flex: '1 1 180px', display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 12px', borderRadius: 12, fontSize: '0.8rem',
                background: state === 'active' ? 'rgba(108,140,255,0.14)' : 'transparent',
                border: `1px solid ${state === 'done' ? 'rgba(52,211,153,0.35)' : state === 'active' ? 'rgba(108,140,255,0.4)' : 'rgba(255,255,255,0.07)'}`,
                opacity: state === 'todo' ? 0.55 : 1,
              }}>
                <span style={{ fontSize: 18 }}>{state === 'done' ? '✅' : s.icon}</span>
                <span style={{ color: state === 'todo' ? 'var(--text-dim)' : 'var(--heading)' }}>{s.label}</span>
              </div>
            )
          })}
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 20, flexWrap: 'wrap', alignItems: 'center' }}>
          <button className="btn" onClick={run} disabled={phase === 'generating' || phase === 'moderating'}>
            {phase === 'idle' ? '▶ Generate story' : '↻ Regenerate'}
          </button>
          {phase === 'raw' && (
            <button className="btn" style={{ background: 'linear-gradient(135deg,#22d3ee,#34d399)' }} onClick={moderate}>
              🕵️ Run agentic moderation
            </button>
          )}
          {(phase === 'generating' || phase === 'moderating') && (
            <span style={{ fontSize: '0.84rem', color: 'var(--text-dim)' }}>
              {phase === 'generating' ? 'LLM is writing…' : 'Agent is reviewing emotional content…'}
            </span>
          )}
          {phase !== 'idle' && (
            <span className={`pill ${source === 'backend' ? 'green' : 'amber'}`} style={{ marginLeft: 'auto' }}>
              {source === 'backend' ? 'Live backend' : 'Demo mode (mock LLM) — backend not connected'}
            </span>
          )}
        </div>
      </div>

      {/* Story output */}
      {phase !== 'idle' && phase !== 'generating' && (
        <div className="prose card" style={{ padding: 34 }}>
          {(phase === 'moderated') && (
            <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
              <button className="btn small ghost" style={tab === 'raw' ? { borderColor: 'var(--bad)', color: '#fff' } : {}} onClick={() => setTab('raw')}>
                Unmoderated (raw LLM)
              </button>
              <button className="btn small ghost" style={tab === 'moderated' ? { borderColor: 'var(--good)', color: '#fff' } : {}} onClick={() => setTab('moderated')}>
                Moderated (agent-approved)
              </button>
            </div>
          )}

          {phase === 'raw' || phase === 'moderating' || tab === 'raw' ? (
            <>
              <span className="pill amber" style={{ marginBottom: 16 }}>⚠ Raw LLM output — not yet moderated</span>
              <div style={{ marginTop: 16 }}>
                <Typewriter text={rawStory} />
              </div>
            </>
          ) : (
            <>
              <span className="pill green" style={{ marginBottom: 16 }}>✅ Approved by moderation agent</span>
              <div style={{ marginTop: 16 }}>
                <Typewriter text={modStory} />
              </div>
            </>
          )}
        </div>
      )}

      {/* Moderation log */}
      {phase === 'moderated' && log.length > 0 && (
        <div className="card fade-in" style={{ marginTop: 24 }}>
          <h3 style={{ marginBottom: 6 }}>🕵️ Agent moderation log</h3>
          <p style={{ fontSize: '0.83rem', color: 'var(--text-dim)', marginBottom: 14 }}>
            The agentic LLM flagged {log.length} passages for emotional intensity and rewrote them.
            Full transparency: every edit is listed below.
          </p>
          <div className="moderation-log">
            {log.map((l, i) => (
              <div className="log-line" key={i}>
                <span className={`pill ${l.severity === 'high' ? 'pink' : l.severity === 'medium' ? 'amber' : ''}`} style={{ flexShrink: 0, height: 'fit-content' }}>
                  {l.severity}
                </span>
                <div>
                  <div><s style={{ color: 'var(--bad)', opacity: 0.85 }}>{l.before}</s> → <span style={{ color: 'var(--good)' }}>{l.after}</span></div>
                  <div style={{ color: 'var(--text-dim)', fontSize: '0.78rem' }}>{l.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {phase === 'moderated' && (
        <div style={{ textAlign: 'center', marginTop: 36, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/comparison" className="btn">Compare with the human story →</Link>
          <Link to="/evaluation" className="btn ghost">Rate this story</Link>
        </div>
      )}
    </div>
  )
}
