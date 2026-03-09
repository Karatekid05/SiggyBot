/**
 * Renders message text with *asterisks* as emphasis (italic).
 * Escapes HTML so only *...* is turned into <em>.
 */
export function MessageContent({ text }) {
  if (typeof text !== 'string') return null

  const parts = []
  let rest = text
  let key = 0

  while (rest.length > 0) {
    const open = rest.indexOf('*')
    if (open === -1) {
      parts.push(<span key={key++}>{rest}</span>)
      break
    }
    if (open > 0) parts.push(<span key={key++}>{rest.slice(0, open)}</span>)
    rest = rest.slice(open + 1)
    const close = rest.indexOf('*')
    if (close === -1) {
      parts.push(<span key={key++}>*{rest}</span>)
      break
    }
    parts.push(<em key={key++}>{rest.slice(0, close)}</em>)
    rest = rest.slice(close + 1)
  }

  return <>{parts}</>
}
