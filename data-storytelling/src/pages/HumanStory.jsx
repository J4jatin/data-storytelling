import { Link } from 'react-router-dom'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, ReferenceLine,
} from 'recharts'
import { worldAvg, topN, MOVERS, CORRELATIONS, countrySeries, tooltipStyle } from '../lib/data.js'
import { humanStoryMeta } from '../data/stories.jsx'

const finland = countrySeries('Finland')
const venezuela = countrySeries('Venezuela')
const benin = countrySeries('Benin')
const trendData = [2015, 2016, 2017, 2018, 2019].map((y, i) => ({
  year: y,
  Finland: finland[i]?.score,
  Venezuela: venezuela[i]?.score,
  Benin: benin[i]?.score,
}))
const movers = [...MOVERS.gainers, ...MOVERS.fallers].sort((a, b) => b.delta - a.delta)

function ChartCard({ title, note, children }) {
  return (
    <figure className="card" style={{ margin: '2.2em 0' }}>
      <h3 style={{ marginBottom: 4 }}>{title}</h3>
      {note && <p style={{ fontSize: '0.82rem', color: 'var(--text-dim)', marginBottom: 14 }}>{note}</p>}
      {children}
    </figure>
  )
}

export default function HumanStory() {
  return (
    <div className="section container fade-in">
      <div className="prose">
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <span className="pill green">✍️ Human-written story</span>
          <h1 style={{ marginTop: 18 }}>{humanStoryMeta.title}</h1>
          <p className="lead" style={{ margin: '14px auto 0' }}>{humanStoryMeta.subtitle}</p>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: 14 }}>
            {humanStoryMeta.author} · {humanStoryMeta.readTime}
          </p>
        </div>

        <p className="drop">
          Every spring since 2012, the United Nations asks a deceptively simple question: how happy
          is the world? The answer arrives as a number — a national average on a ladder from 0 to
          10 — and for five years, from 2015 to 2019, that number barely moved. The world hovered
          stubbornly around 5.4. But averages are where stories go to hide. Zoom in, and the flat
          line dissolves into hundreds of individual journeys: nations climbing, collapsing,
          and quietly holding on.
        </p>

        <ChartCard title="The world, holding steady" note="Global average happiness score, 2015–2019">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={worldAvg}>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="year" stroke="#8b91a5" fontSize={12} />
              <YAxis domain={[5.2, 5.5]} stroke="#8b91a5" fontSize={12} />
              <Tooltip {...tooltipStyle} />
              <Line type="monotone" dataKey="score" stroke="#6c8cff" strokeWidth={2.5} dot={{ fill: '#6c8cff', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <h2>The quiet dynasty of the North</h2>
        <p>
          At the top of the ladder, the story reads less like a race and more like a dynasty.
          Switzerland won 2015. Denmark took 2016. Norway edged ahead in 2017. Then Finland
          claimed first place in 2018 — and simply stayed there, finishing the era at 7.77, the
          highest score of the half-decade. Every single year, the top ten was dominated by the
          same cast: Nordic countries, the Netherlands, Switzerland, Canada, New Zealand.
        </p>
        <blockquote>
          Happiness at the top is not an event. It is a habit — built from trust, healthcare,
          and the unglamorous machinery of functioning institutions.
        </blockquote>

        <ChartCard title="The 2019 top ten" note="Happiness score, World Happiness Report 2019">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={topN(2019, 10)} layout="vertical" margin={{ left: 30 }}>
              <XAxis type="number" domain={[0, 8]} stroke="#8b91a5" fontSize={11} />
              <YAxis type="category" dataKey="country" width={100} stroke="#8b91a5" fontSize={11} />
              <Tooltip {...tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
              <Bar dataKey="score" fill="#22d3ee" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <h2>Three countries, three destinies</h2>
        <p>
          If the averages hide the story, three countries tell it. Finland, the steady champion.
          Venezuela, which recorded the steepest fall in the entire dataset — 2.1 points lost
          between 2015 and 2019, as economic crisis pushed millions to leave the country.
          And Benin, one of the lowest-income countries measured, which did something remarkable:
          it gained more happiness than any other nation on Earth, climbing over 1.5 points.
        </p>

        <ChartCard title="Diverging paths" note="Happiness score, 2015–2019">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={trendData}>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="year" stroke="#8b91a5" fontSize={12} />
              <YAxis domain={[3, 8.2]} stroke="#8b91a5" fontSize={12} />
              <Tooltip {...tooltipStyle} />
              <Line type="monotone" dataKey="Finland" stroke="#22d3ee" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="Venezuela" stroke="#f87171" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="Benin" stroke="#34d399" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <p>
          Venezuela's fall is a reminder that happiness scores are not abstractions. Behind the
          2.1 lost points are hyperinflation, empty pharmacies, and one of the largest migrations
          in the region's history. Benin's rise is equally concrete: steady economic growth and
          improving health outcomes, proof that trajectories matter more than starting points.
        </p>

        <ChartCard title="The biggest movers, 2015 → 2019" note="Change in happiness score over five years">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={movers} layout="vertical" margin={{ left: 40 }}>
              <XAxis type="number" domain={[-2.5, 2]} stroke="#8b91a5" fontSize={11} />
              <YAxis type="category" dataKey="country" width={110} stroke="#8b91a5" fontSize={11} />
              <Tooltip {...tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
              <ReferenceLine x={0} stroke="rgba(255,255,255,0.25)" />
              <Bar dataKey="delta" radius={4}>
                {movers.map((d) => (
                  <Cell key={d.country} fill={d.delta > 0 ? '#34d399' : '#f87171'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <h2>What actually buys happiness</h2>
        <p>
          Across all 782 observations, wealth is the strongest single correlate of happiness
          (r = 0.79). But it is nearly tied with two quieter forces: having someone to count on
          (social support, r = 0.78) and expecting to live a long, healthy life (r = 0.78).
          Freedom to choose one's path matters too (r = 0.57). And generosity — the factor we
          might romantically expect to matter most — barely registers at all (r = 0.08).
        </p>

        <ChartCard title="What correlates with happiness" note="Correlation (r) with happiness score, 2019">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={CORRELATIONS} layout="vertical" margin={{ left: 50 }}>
              <XAxis type="number" domain={[0, 1]} stroke="#8b91a5" fontSize={11} />
              <YAxis type="category" dataKey="factor" width={130} stroke="#8b91a5" fontSize={11} />
              <Tooltip {...tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
              <Bar dataKey="r" fill="#a78bfa" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <p>
          The conclusion hiding in five years of data is quietly radical: happiness is less a
          feeling than a system. It is built — through institutions people can trust, health
          systems that work, and societies where no one has to face hardship alone. The Nordic
          countries did not win the lottery. They built the machine. And as Benin shows, the
          machine can be built anywhere.
        </p>

        <div style={{ textAlign: 'center', margin: '48px 0 12px', display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/ai-story" className="btn">Now read the AI version →</Link>
          <Link to="/evaluation" className="btn ghost">Rate this story</Link>
        </div>
      </div>
    </div>
  )
}
