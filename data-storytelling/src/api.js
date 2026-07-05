/**
 * API layer — connects to the backend when available, falls back to
 * built-in mock responses so the frontend works fully standalone.
 *
 * Backend contract (for the backend developer):
 *   POST /api/story/generate   { dataset, prompt }        -> { story: string }
 *   POST /api/story/moderate   { story }                  -> { story: string, log: [{severity, note}] }
 *   POST /api/evaluation       { ratings, comment }       -> { ok: true }
 *
 * Set VITE_API_URL in a .env file to point at the backend, e.g.
 *   VITE_API_URL=http://localhost:8000
 */
import { aiStoryRaw, aiStoryModerated, moderationLog } from './data/stories.jsx'

const BASE = import.meta.env.VITE_API_URL || ''
const TIMEOUT = 4000

async function post(path, body) {
  const ctrl = new AbortController()
  const t = setTimeout(() => ctrl.abort(), TIMEOUT)
  try {
    const res = await fetch(BASE + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json()
  } finally {
    clearTimeout(t)
  }
}

const delay = (ms) => new Promise((r) => setTimeout(r, ms))

export async function generateStory(dataset = 'world-happiness') {
  try {
    return { ...(await post('/api/story/generate', { dataset })), source: 'backend' }
  } catch {
    await delay(1200) // simulate LLM latency
    return { story: aiStoryRaw, source: 'mock' }
  }
}

export async function moderateStory(story) {
  try {
    return { ...(await post('/api/story/moderate', { story })), source: 'backend' }
  } catch {
    await delay(900)
    return { story: aiStoryModerated, log: moderationLog, source: 'mock' }
  }
}

export async function submitEvaluation(payload) {
  try {
    return { ...(await post('/api/evaluation', payload)), source: 'backend' }
  } catch {
    await delay(500)
    const saved = JSON.parse(sessionStorage.getItem('evaluations') || '[]')
    saved.push({ ...payload, ts: Date.now() })
    sessionStorage.setItem('evaluations', JSON.stringify(saved))
    return { ok: true, source: 'mock' }
  }
}
