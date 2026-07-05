import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Explorer from './pages/Explorer.jsx'
import HumanStory from './pages/HumanStory.jsx'
import AIStory from './pages/AIStory.jsx'
import Comparison from './pages/Comparison.jsx'
import Evaluation from './pages/Evaluation.jsx'
import About from './pages/About.jsx'

const links = [
  ['/', 'Home'],
  ['/explorer', 'Data Explorer'],
  ['/human-story', 'Human Story'],
  ['/ai-story', 'AI Story'],
  ['/comparison', 'Comparison'],
  ['/evaluation', 'Evaluation'],
  ['/about', 'About'],
]

export default function App() {
  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="brand">
            <div className="brand-dot">📊</div>
            <span>DataTales <span style={{ color: 'var(--accent-2)', fontWeight: 500 }}>· AI Powered Data Storytelling</span></span>
          </div>
          <div className="nav-links">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
            ))}
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explorer" element={<Explorer />} />
        <Route path="/human-story" element={<HumanStory />} />
        <Route path="/ai-story" element={<AIStory />} />
        <Route path="/comparison" element={<Comparison />} />
        <Route path="/evaluation" element={<Evaluation />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <footer className="footer">
        AI Powered Data Storytelling · Interactive Media Lab, TU Dresden · CMS Team 2026 ·
        Dataset: World Happiness Report 2015–2019
      </footer>
    </>
  )
}
