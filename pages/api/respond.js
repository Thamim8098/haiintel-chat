import fs from 'fs'
import path from 'path'

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const { message } = req.body || {}
  if (!message) return res.status(400).json({ error: 'Missing message' })

  const filePath = path.join(process.cwd(), 'public', 'static-responses.json')
  const raw = fs.readFileSync(filePath, 'utf8')
  const data = JSON.parse(raw)
  const responses = data.responses || []

  const lower = message.toLowerCase()
  const match = responses.find(r =>
    (r.input_examples || []).some(ex => lower.includes(ex.toLowerCase()))
  ) || responses.find(r => r.id === 'fallback')

  return res.status(200).json({ reply: match.reply, followups: match.followups || [] })
}