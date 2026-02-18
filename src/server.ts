import express from 'express'
import { readFileSync } from 'fs'
import { join } from 'path'

const app = express()
const PORT = 3000

app.use(express.json())
app.use(express.static(join(import.meta.dirname, 'public')))

// GET /api/questions
app.get('/api/questions', (req, res) => {
  const data = JSON.parse(readFileSync(join(import.meta.dirname, 'data/questions.json'), 'utf-8'))
  res.json(data)
})

// POST /api/scores
app.post('/api/scores', (req, res) => {
  // TODO: store scores
  res.json({ ok: true })
})

// GET /api/leaderboard
app.get('/api/leaderboard', (req, res) => {
  // TODO: return leaderboard
  res.json([])
})

app.listen(PORT, () => {
  console.log(`ACME Trivia running on http://localhost:${PORT}`)
})
