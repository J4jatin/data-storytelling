import raw from '../data/happiness.json'

export const data = raw
export const YEARS = [2015, 2016, 2017, 2018, 2019]

export const byYear = (year) => raw.filter((d) => d.year === year)

export const countries = [...new Set(raw.map((d) => d.country))].sort()

export const countrySeries = (country) =>
  YEARS.map((y) => raw.find((d) => d.country === country && d.year === y)).filter(Boolean)

export const worldAvg = YEARS.map((y) => {
  const rows = byYear(y)
  return { year: y, score: +(rows.reduce((s, d) => s + d.score, 0) / rows.length).toFixed(3) }
})

export const topN = (year, n = 10) =>
  byYear(year).slice().sort((a, b) => a.rank - b.rank).slice(0, n)

export const bottomN = (year, n = 10) =>
  byYear(year).slice().sort((a, b) => b.rank - a.rank).slice(0, n)

export const FACTORS = [
  ['gdp', 'GDP per capita'],
  ['social', 'Social support'],
  ['health', 'Life expectancy'],
  ['freedom', 'Freedom'],
  ['generosity', 'Generosity'],
  ['corruption', 'Trust (corruption)'],
]

export const CORRELATIONS = [
  { factor: 'GDP per capita', r: 0.794 },
  { factor: 'Life expectancy', r: 0.78 },
  { factor: 'Social support', r: 0.777 },
  { factor: 'Freedom', r: 0.567 },
  { factor: 'Trust (corruption)', r: 0.386 },
  { factor: 'Generosity', r: 0.076 },
]

export const MOVERS = {
  gainers: [
    { country: 'Benin', delta: 1.543 },
    { country: 'Ivory Coast', delta: 1.289 },
    { country: 'Togo', delta: 1.246 },
    { country: 'Honduras', delta: 1.072 },
    { country: 'Burkina Faso', delta: 1.0 },
  ],
  fallers: [
    { country: 'Venezuela', delta: -2.103 },
    { country: 'Lesotho', delta: -1.096 },
    { country: 'Zambia', delta: -1.022 },
    { country: 'Zimbabwe', delta: -0.947 },
    { country: 'Haiti', delta: -0.921 },
  ],
}

export const CHART_COLORS = ['#6c8cff', '#22d3ee', '#f472b6', '#34d399', '#fbbf24', '#a78bfa']

export const tooltipStyle = {
  contentStyle: {
    background: '#161b2c',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: 12,
    color: '#f4f6fb',
    fontSize: 13,
  },
  labelStyle: { color: '#f4f6fb', fontWeight: 600 },
}
