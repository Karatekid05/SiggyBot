import { getSiggyReply } from '../lib/chatHandler.js'

export async function chatHandler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { messages } = req.body || {}

  try {
    const reply = await getSiggyReply(messages)
    res.json({ reply })
  } catch (err) {
    console.error('Siggy API error:', err.message)
    res.status(500).json({ error: err.message })
  }
}
