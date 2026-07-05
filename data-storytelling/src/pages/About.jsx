const tasks = [
  ['Analyse AI tools for data-story generation & agentic AI; write report', 'Report on AI tools analysis'],
  ['Find an exciting dataset', 'World Happiness Report 2015–2019 (Kaggle)'],
  ['Analyse dataset & write a human-authored story; integrate into interface', 'Human Story page'],
  ['Generate story with a general LLM + agentic LLM for emotional moderation', 'AI Story page with live pipeline'],
  ['Compare both stories; evaluate with metrics or user study', 'Comparison + Evaluation pages'],
]

const stack = [
  ['React 19 + Vite', 'UI framework & build tool'],
  ['React Router', 'Multi-page navigation'],
  ['Recharts', 'Interactive data visualisation'],
  ['REST API layer', 'Backend integration with mock fallback (see src/api.js)'],
  ['Python / pandas', 'Dataset cleaning & merging (5 CSVs → unified JSON)'],
]

export default function About() {
  return (
    <div className="section container fade-in">
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
        <span className="eyebrow">TU Dresden · Interactive Media Lab</span>
        <h1 style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)' }}>About the Project</h1>
        <p className="lead" style={{ margin: '14px auto 0' }}>
          "AI Powered Data Storytelling" — a curriculum project exploring how large language
          models and agentic AI transform structured data into narratives.
        </p>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3 style={{ marginBottom: 12 }}>🎯 Project goals</h3>
          <p style={{ fontSize: '0.9rem', marginBottom: 8 }}>
            <strong style={{ color: 'var(--heading)' }}>LLMs</strong> — transform structured data into natural-language stories.
          </p>
          <p style={{ fontSize: '0.9rem', marginBottom: 8 }}>
            <strong style={{ color: 'var(--heading)' }}>Interface</strong> — design how users interact with story-generation tools.
          </p>
          <p style={{ fontSize: '0.9rem', marginBottom: 8 }}>
            <strong style={{ color: 'var(--heading)' }}>Comparison</strong> — evaluate quality, readability, trust and engagement.
          </p>
          <p style={{ fontSize: '0.9rem' }}>
            <strong style={{ color: 'var(--heading)' }}>Agentic AI</strong> — adaptive, conversational, goal-oriented storytelling systems.
          </p>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: 12 }}>👥 Team & responsibilities</h3>
          <table>
            <thead><tr><th>Member</th><th>Responsibility</th></tr></thead>
            <tbody>
              <tr><td style={{ color: 'var(--heading)' }}>Jattin</td><td>Frontend: interface design, data visualisation, story integration, evaluation UI</td></tr>
              <tr><td style={{ color: 'var(--heading)' }}>Teammate</td><td>Backend: LLM integration, agentic moderation pipeline, evaluation API</td></tr>
            </tbody>
          </table>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginTop: 12 }}>
            A detailed task sheet (who did which task) is maintained separately as required by the
            project deliverables.
          </p>
        </div>
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <h3 style={{ marginBottom: 12 }}>📋 Project tasks → where they live in this app</h3>
        <table>
          <thead><tr><th>Task (from assignment)</th><th>Implementation</th></tr></thead>
          <tbody>
            {tasks.map(([t, i]) => (
              <tr key={t}><td>{t}</td><td style={{ color: 'var(--accent-2)' }}>{i}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-2" style={{ marginTop: 20 }}>
        <div className="card">
          <h3 style={{ marginBottom: 12 }}>🛠 Technology stack</h3>
          <table>
            <tbody>
              {stack.map(([t, d]) => (
                <tr key={t}><td style={{ color: 'var(--heading)', whiteSpace: 'nowrap' }}>{t}</td><td>{d}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: 12 }}>🔌 Backend integration</h3>
          <p style={{ fontSize: '0.88rem', marginBottom: 10 }}>
            The frontend runs fully standalone in demo mode. When the backend is ready, set
            <code style={{ background: 'var(--bg-2)', padding: '2px 8px', borderRadius: 6, margin: '0 4px', color: 'var(--accent-2)' }}>VITE_API_URL</code>
            in a <code style={{ background: 'var(--bg-2)', padding: '2px 8px', borderRadius: 6, color: 'var(--accent-2)' }}>.env</code> file.
          </p>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-dim)' }}>
            Expected endpoints: POST /api/story/generate, POST /api/story/moderate,
            POST /api/evaluation — full contract documented in src/api.js.
          </p>
        </div>
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <h3 style={{ marginBottom: 10 }}>📊 Dataset</h3>
        <p style={{ fontSize: '0.88rem' }}>
          World Happiness Report 2015–2019 (five annual CSVs, harmonised into a single dataset of
          782 country-year observations, 166 unique countries). Scores are national averages of
          Cantril-ladder life evaluations; factor columns estimate the contribution of GDP per
          capita, social support, healthy life expectancy, freedom, generosity and perceived
          corruption. Source: Sustainable Development Solutions Network via Kaggle.
        </p>
      </div>
    </div>
  )
}
