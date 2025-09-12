import express from 'express'
import { v1PublicRouter } from './apiV1Routes.js'

const router = express.Router()

router.use('/api/v1', v1PublicRouter)

router.get('/', (req, res) => {
  res.sendFile('home.html', { root: './public' })
})

router.get('/health', (req, res) => {
  res.json({ ok: true })
})

// Handle 404 errors for undefined routes
router.use((req, res) => {
  if (req.accepts('html')) {
    res.status(404).sendFile('404.html', { root: './public' })
  } else if (req.accepts('json')) {
    res.status(404).json({
      success: false,
      error: 'Not Found',
      status: 404
    })
  } else {
    res.status(404).type('txt').send('Not Found')
  }
})

// Error handling middleware
router.use((err, req, res, _next) => {
  const statusCode = err.status || err.statusCode || 505
  console.error('Server Error:', err)

  if (req.accepts('html')) {
    res.status(statusCode).sendFile('505.html', { root: './public' })
  } else if (req.accepts('json')) {
    res.status(statusCode).json({
      success: false,
      error: err.message || 'Server Error',
      status: statusCode
    })
  } else {
    res
      .status(statusCode)
      .type('txt')
      .send(err.message || 'Server Error')
  }
})

export default router
