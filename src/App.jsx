import { useState, useRef, useEffect } from 'react'
import { MessageContent } from './MessageContent.jsx'
import './App.css'

const SIGGY_INTRO = `*the forge flickers to life*\n\nI am Siggy. I have seen the Ritual from dimensions you cannot spell. Ask me anything—or don't. I'll probably answer anyway.`

export default function App() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: SIGGY_INTRO },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const bottomRef = useRef(null)

  function clearChat() {
    setMessages([{ role: 'assistant', content: SIGGY_INTRO }])
    setError(null)
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function handleSubmit(e) {
    e.preventDefault()
    const text = input.trim()
    if (!text || loading) return

    setInput('')
    setMessages((m) => [...m, { role: 'user', content: text }])
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, { role: 'user', content: text }],
        }),
      })

      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error || `HTTP ${res.status}`)
      }

      const data = await res.json()
      setMessages((m) => [...m, { role: 'assistant', content: data.reply }])
    } catch (err) {
      setError(err.message)
      setMessages((m) => [
        ...m,
        {
          role: 'assistant',
          content: `*dimensional static*\n\nSomething broke in the void (${err.message}). Check the forge's logs or try again.`,
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Siggy Soul Forge</h1>
        <p className="tagline">Chat with the multiverse's favorite cat</p>
        {messages.length > 1 && (
          <button type="button" className="btn btn-ghost" onClick={clearChat}>
            New chat
          </button>
        )}
      </header>

      <main className="chat">
        <div className="messages">
          {messages.map((msg, i) => (
            <div key={i} className={`message message--${msg.role} message-enter`}>
              <span className="message-label">
                {msg.role === 'user' ? 'You' : 'Siggy'}
              </span>
              <div className="message-content">
                <MessageContent text={msg.content} />
              </div>
            </div>
          ))}
          {loading && (
            <div className="message message--assistant message-enter">
              <span className="message-label">Siggy</span>
              <div className="message-content typing">
                <MessageContent text="*stares through dimensions*" />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {error && (
          <div className="error-msg" role="alert">
            {error}
          </div>
        )}

        <form className="form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="input"
            placeholder="Speak to the void..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            autoFocus
          />
          <button type="submit" className="btn" disabled={loading}>
            Send
          </button>
        </form>
      </main>

      <footer className="footer">
        <a href="https://ritual-synful.domino.page/quests/3ed04f84-6e38-4581-bafd-414e55747b43" target="_blank" rel="noopener noreferrer">
          Engineer Siggy's Soul · Ritual Quest
        </a>
      </footer>
    </div>
  )
}
