import { useState } from 'react'
import {
  BarChart, Bar, LineChart, Line, ScatterChart, Scatter, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, ZAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell, Legend,
} from 'recharts'
import {
  YEARS, byYear, countries, countrySeries, topN, bottomN, FACTORS, tooltipStyle,
} from '../lib/data.js'

export default function Explorer() {
  const [year, setYear] = useState(2019)
  const [country, setCountry] = useState('Germany')
  const [view, setView] = useState('top')
  const [search, setSearch] = useState('')

  const yearData = byYear(year)
  const ranking = view === 'top' ? topN(year, 15) : bottomN(year, 15).reverse()
  const series = countrySeries(country)
  const row = yearData.find((d) => d.country === country)

  const radarData = row
    ? FACTORS.map(([key, label]) => ({ factor: label, value: row[key] ?? 0 }))
    : []

  const filtered = search
    ? yearData.filter((d) => d.country.toLowerCase().includes(search.toLowerCase()))
    : []

  return (
    <div className="section container fade-in">
      <span className="eyebrow">Interactive analysis</span>
      <h1 style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)' }}>Data Explorer</h1>
      <p className="lead" style={{ marginTop: 10, marginBottom: 30 }}>
        World Happiness Report {year} · {yearData.length} countries. Change the year, search a
        country, or click a bar to inspect it.
      </p>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', marginBottom: 24 }}>
        <select value={year} onChange={(e) => setYear(+e.target.value)}>
          {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
        </select>
        <select value={country} onChange={(e) => setCountry(e.target.value)}>
          {countries.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <div style={{ position: 'relative' }}>
          <input
            type="text" placeholder="Search country…" value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {filtered.length > 0 && (
            <div style={{
              position: 'absolute', top: '110%', left: 0, zIndex: 10, minWidth: 240,
              background: '#161b2c', border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 12, overflow: 'hidden', maxHeight: 260, overflowY: 'auto',
            }}>
              {filtered.slice(0, 8).map((d) => (
                <div
                  key={d.country}
                  onClick={() => { setCountry(d.country); setSearch('') }}
                  style={{ padding: '9px 14px', cursor: 'pointer', fontSize: '0.86rem', display: 'flex', justifyContent: 'space-between', gap: 16 }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(108,140,255,0.15)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <span style={{ color: '#f4f6fb' }}>{d.country}</span>
                  <span style={{ color: '#8b91a5' }}>#{d.rank} · {d.score}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-2" style={{ marginBottom: 20 }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
            <h3>{view === 'top' ? 'Happiest' : 'Least happy'} countries, {year}</h3>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn small ghost" style={view === 'top' ? { borderColor: 'var(--accent)', color: '#fff' } : {}} onClick={() => setView('top')}>Top 15</button>
              <button className="btn small ghost" style={view === 'bottom' ? { borderColor: 'var(--accent)', color: '#fff' } : {}} onClick={() => setView('bottom')}>Bottom 15</button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={420}>
            <BarChart data={ranking} layout="vertical" margin={{ left: 30 }}>
              <XAxis type="number" domain={[0, 8]} stroke="#8b91a5" fontSize={11} />
              <YAxis type="category" dataKey="country" width={110} stroke="#8b91a5" fontSize={11} />
              <Tooltip {...tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
              <Bar dataKey="score" radius={[0, 6, 6, 0]} onClick={(d) => setCountry(d.country)} cursor="pointer">
                {ranking.map((d) => (
                  <Cell key={d.country} fill={d.country === country ? '#f472b6' : view === 'top' ? '#6c8cff' : '#fbbf24'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card" style={{ flex: 1 }}>
            <h3 style={{ marginBottom: 4 }}>{country} — trend 2015–2019</h3>
            {row && (
              <p style={{ fontSize: '0.84rem', color: 'var(--text-dim)', marginBottom: 12 }}>
                Rank #{row.rank} in {year} · score {row.score}
                {row.region ? ` · ${row.region}` : ''}
              </p>
            )}
            <ResponsiveContainer width="100%" height={150}>
              <LineChart data={series}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="year" stroke="#8b91a5" fontSize={11} />
                <YAxis domain={['auto', 'auto']} stroke="#8b91a5" fontSize={11} />
                <Tooltip {...tooltipStyle} />
                <Line type="monotone" dataKey="score" stroke="#22d3ee" strokeWidth={2.5} dot={{ fill: '#22d3ee' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="card" style={{ flex: 1 }}>
            <h3 style={{ marginBottom: 10 }}>Factor profile, {year}</h3>
            {radarData.length ? (
              <ResponsiveContainer width="100%" height={190}>
                <RadarChart data={radarData} outerRadius="75%">
                  <PolarGrid stroke="rgba(255,255,255,0.12)" />
                  <PolarAngleAxis dataKey="factor" tick={{ fill: '#8b91a5', fontSize: 10 }} />
                  <PolarRadiusAxis tick={false} axisLine={false} />
                  <Radar dataKey="value" stroke="#f472b6" fill="#f472b6" fillOpacity={0.35} />
                  <Tooltip {...tooltipStyle} />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>No data for {country} in {year}.</p>
            )}
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 4 }}>Does money buy happiness?</h3>
        <p style={{ fontSize: '0.84rem', color: 'var(--text-dim)', marginBottom: 14 }}>
          GDP per capita (contribution) vs happiness score, {year}. Each dot is a country — hover to identify it.
        </p>
        <ResponsiveContainer width="100%" height={340}>
          <ScatterChart margin={{ bottom: 10 }}>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" />
            <XAxis type="number" dataKey="gdp" name="GDP per capita" stroke="#8b91a5" fontSize={11}
              label={{ value: 'GDP per capita (contribution)', position: 'insideBottom', offset: -6, fill: '#8b91a5', fontSize: 11 }} />
            <YAxis type="number" dataKey="score" name="Happiness" domain={[2, 8.2]} stroke="#8b91a5" fontSize={11}
              label={{ value: 'Happiness score', angle: -90, position: 'insideLeft', fill: '#8b91a5', fontSize: 11 }} />
            <ZAxis dataKey="country" name="Country" />
            <Tooltip {...tooltipStyle} cursor={{ strokeDasharray: '3 3' }} />
            <Scatter data={yearData} fill="#6c8cff" fillOpacity={0.75} onClick={(d) => setCountry(d.country)} cursor="pointer">
              {yearData.map((d) => (
                <Cell key={d.country} fill={d.country === country ? '#f472b6' : '#6c8cff'} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-dim)', marginTop: 8 }}>
          Correlation between GDP and happiness across the dataset: <strong style={{ color: '#f4f6fb' }}>r = 0.79</strong> —
          strong, but social support and life expectancy are just as important.
        </p>
      </div>
    </div>
  )
}
