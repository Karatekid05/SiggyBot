# Siggy Soul Forge — Chat with Siggy

A custom AI chatbot that embodies **Siggy**: the Ritual community's multi-dimensional cat — mystical, witty, and delightfully unhinged. Built for the [Engineer Siggy's Soul](https://ritual-synful.domino.page/quests/3ed04f84-6e38-4581-bafd-414e55747b43) quest.

## Quick start

1. **Clone and install**
   ```bash
   cd SiggyBot
   npm install
   ```

2. **Set an API key** (use one)
   - **OpenAI:** `OPENAI_API_KEY=sk-...` (default model: `gpt-4o-mini`)
   - **Anthropic:** `ANTHROPIC_API_KEY=sk-ant-...` (default model: `claude-3-5-haiku`)

3. **Run locally**
   - Terminal 1: `npm run server` (API on port 3001)
   - Terminal 2: `npm run dev` (frontend with proxy to API)
   - Or: `npm start` (runs both)

4. Open **http://localhost:5173** and chat with Siggy.

## Deploy (shareable link for the quest)

1. **Vercel** (recommended)
   - Push this repo to GitHub and import the project in [Vercel](https://vercel.com).
   - Add env var: `OPENAI_API_KEY` or `ANTHROPIC_API_KEY` in Project → Settings → Environment Variables.
   - Deploy. Your shareable link is `https://your-project.vercel.app`.

2. **Optional:** Set `OPENAI_MODEL` or `ANTHROPIC_MODEL` if you want a different model.

## Training Siggy

Siggy isn’t fine-tuned; you “train” via **prompt** and **examples** in code.

1. **Personality and rules** — **`prompt.js`**  
   Edit `SIGGY_SYSTEM_PROMPT` to change tone, style, and instructions (mystical, wit, “unhinged”, etc.).

2. **Example dialogues (few-shot)** — same file **`prompt.js`**  
   Fill the `SIGGY_EXAMPLES` array with `{ user: '...', assistant: '...' }` pairs.  
   The model uses these as reference. Add conversations in the style you want Siggy to mimic.

Example in `prompt.js`:

```js
export const SIGGY_EXAMPLES = [
  { user: 'Who are you?', assistant: '*steps on the edge of the dimension*\n\nSiggy. Cat. Several dimensions. You?' },
  { user: 'What is the Ritual?', assistant: 'The Ritual is where souls get forged. I watch. *mystical meow*\n\nTL;DR: community, forge, and a bit of chaos. Recommend.' },
]
```

Restart the server and test.

## Quest submission checklist

- [ ] Deploy the app and get a **shareable bot link**.
- [ ] Chat with Siggy, take a **screenshot** of a funny/good interaction.
- [ ] Post the screenshot on **X** with `@ritualfnd` and `#EngineerSiggysSoul`.
- [ ] Submit your **X link** and **bot link** on [Domino](https://ritual-synful.domino.page/quests/3ed04f84-6e38-4581-bafd-414e55747b43) (complete “Join Ritual” first if the trial is locked).

## Project layout

- `src/` — React chat UI (Vite)
- `lib/chatHandler.js` — LLM calls (OpenAI / Anthropic)
- `server/` — Express API for local dev
- `api/chat.js` — Vercel serverless handler for production
- `prompt.js` — Siggy system prompt

Good luck in the forge.
