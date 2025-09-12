import express from 'express'
import { v1PublicRouter } from './apiV1Routes.js'
import { serveErrorPage, createError } from '../utils/errorHandler.js'

const router = express.Router()

router.use('/api/v1', v1PublicRouter)

router.get('/', (req, res) => {
  res.send('Welcome to Big Fish Proxy Server')
})

router.get('/health', (req, res) => {
  res.json({ ok: true })
})

// Handle 404 errors for undefined routes
router.use((req, res, next) => {
  next(createError(404, 'Not Found'))
})

// Error handling middleware
router.use((err, req, res, _next) => {
  // Handle server errors (505)
  if (!err.status || err.status === 500) {
    err.status = 505
    console.error('Server Error:', err)
  }

  serveErrorPage(err, req, res)
})

export default router
