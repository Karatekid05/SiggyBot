import express from 'express'
import cors from 'cors'
import { chatHandler } from './chatHandler.js'

const app = express()
app.use(cors())
app.use(express.json())

app.post('/api/chat', chatHandler)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`Siggy API on http://localhost:${PORT}`))
