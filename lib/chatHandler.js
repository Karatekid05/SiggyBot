import { SIGGY_SYSTEM_PROMPT, SIGGY_EXAMPLES } from '../prompt.js'

function buildSystemContent() {
  let content = SIGGY_SYSTEM_PROMPT
  if (Array.isArray(SIGGY_EXAMPLES) && SIGGY_EXAMPLES.length > 0) {
    const examplesText = SIGGY_EXAMPLES.map(
      (e) => `User: ${e.user}\nSiggy: ${e.assistant}`
    ).join('\n\n')
    content += `\n\nEXAMPLE CONVERSATIONS (match this style):\n\n${examplesText}`
  }
  return content
}

/**
 * Builds messages for the LLM: system + conversation.
 * Uses OpenAI format: { role, content }.
 */
function buildMessages(userMessages) {
  const out = [{ role: 'system', content: buildSystemContent() }]
  if (Array.isArray(userMessages))
    userMessages.forEach((m) => {
      if (m?.role && m?.content) out.push({ role: m.role, content: m.content })
    })
  return out
}

/**
 * Calls OpenAI Chat Completions and returns the assistant reply.
 */
async function chatWithOpenAI(messages) {
  const key = process.env.OPENAI_API_KEY
  if (!key) throw new Error('OPENAI_API_KEY is not set')

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      messages,
      max_tokens: 1024,
      temperature: 0.85,
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error?.message || `OpenAI ${res.status}`)
  }

  const data = await res.json()
  const content = data.choices?.[0]?.message?.content
  if (content == null) throw new Error('No reply from OpenAI')
  return content.trim()
}

/**
 * Calls Anthropic Messages API and returns the assistant reply.
 */
async function chatWithAnthropic(messages) {
  const key = process.env.ANTHROPIC_API_KEY
  if (!key) throw new Error('ANTHROPIC_API_KEY is not set')

  const system = messages.find((m) => m.role === 'system')?.content || SIGGY_SYSTEM_PROMPT
  const conversation = messages.filter((m) => m.role !== 'system')

  const res = await fetch(
    'https://api.anthropic.com/v1/messages',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || 'claude-3-5-haiku-20241022',
        max_tokens: 1024,
        system: system,
        messages: conversation.map((m) => ({ role: m.role, content: m.content })),
      }),
    }
  )

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error?.message || `Anthropic ${res.status}`)
  }

  const data = await res.json()
  const text = data.content?.find((c) => c.type === 'text')?.text
  if (text == null) throw new Error('No reply from Anthropic')
  return text.trim()
}

/**
 * Returns Siggy's reply. Uses OpenAI if OPENAI_API_KEY is set, else Anthropic if ANTHROPIC_API_KEY is set.
 */
export async function getSiggyReply(userMessages) {
  const messages = buildMessages(userMessages)
  if (process.env.OPENAI_API_KEY) return chatWithOpenAI(messages)
  if (process.env.ANTHROPIC_API_KEY) return chatWithAnthropic(messages)
  throw new Error('Set OPENAI_API_KEY or ANTHROPIC_API_KEY in the environment')
}
