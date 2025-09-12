import express from 'express'
import { v1PublicRouter } from './apiV1Routes.js'

const router = express.Router()

router.use('/api/v1', v1PublicRouter)

router.get('/', (req, res) => {
  res.send('Welcome to Big Fish Proxy Server')
})

router.get('/health', (req, res) => {
  res.json({ ok: true })
})

router.use((req, res) => {
  res.status(404)
  if (req.accepts('html')) {
    res.send('<h1>404 Not Found</h1>')
  } else if (req.accepts('json')) {
    res.json({ success: false, error: 'Not found' })
  } else {
    res.type('txt').send('Not found')
  }
})

export default router
