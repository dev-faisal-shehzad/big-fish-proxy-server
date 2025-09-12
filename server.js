import dotenv from 'dotenv'
import { appConfig } from './app/app.js'

dotenv.config({ path: './.env' })

const DEFAULT_PORT = parseInt(process.env.PORT, 10) || 3000
const MAX_PORT_RETRIES = parseInt(process.env.MAX_PORT_RETRIES, 10) || 10
const SHUTDOWN_TIMEOUT_MS = Number(process.env.SHUTDOWN_TIMEOUT_MS || 10000)

let server
let isShuttingDown = false
const sockets = new Set()

const startServer = async (port, retryCount = 0) => {
  try {
    if (retryCount >= MAX_PORT_RETRIES) {
      console.error(
        `\n❌ Failed to find an available port after ${MAX_PORT_RETRIES} attempts (tried ports ${port - retryCount} through ${port})`
      )
      process.exit(1)
    }

    server = appConfig.listen(port, () => {
      if (retryCount > 0) {
        console.log(`\n🔄 Port ${port - retryCount} was busy, successfully bound to port ${port}`)
      }
      console.log(`🚀 Server running at http://${process.env.APP_HOST || 'localhost'}:${port}`)
    })

    // track sockets
    server.on('connection', (socket) => {
      sockets.add(socket)
      socket.on('close', () => sockets.delete(socket))
    })

    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.log(`\n⚠️  Port ${port} is in use, trying ${port + 1}...`)
        try {
          server.removeAllListeners()
          server.close()
        } catch {}
        startServer(port + 1, retryCount + 1)
      } else {
        console.error('\n❌ Server error:', err)
        process.exit(1)
      }
    })
  } catch (err) {
    console.error('\n❌ Error during starting:', err.message)
    process.exit(1)
  }
}

// -------- Graceful shutdown --------
async function shutdown(reason = 'SIGTERM') {
  if (isShuttingDown) return
  isShuttingDown = true

  console.log(`\n🛑 Received ${reason}. Starting graceful shutdown...`)

  const timeout = setTimeout(() => {
    console.warn(`⏰ Force shutdown after ${SHUTDOWN_TIMEOUT_MS}ms`)
    process.exit(1)
  }, SHUTDOWN_TIMEOUT_MS)
  timeout.unref?.()

  for (const socket of sockets) {
    try {
      socket.setKeepAlive?.(false)
      socket.end?.()
      socket.unref?.()
    } catch {}
  }

  if (!server) {
    clearTimeout(timeout)
    console.log('✅ Shutdown complete (server was not started)')
    process.exit(0)
    return
  }

  server.close(async (err) => {
    clearTimeout(timeout)
    if (err) console.error('Error closing server:', err)

    try {
      // 🔧 add cleanup here (DB, Redis, queues)
    } catch (e) {
      console.error('Cleanup error:', e)
    } finally {
      console.log('✅ Shutdown complete. Bye!')
      process.exit(0)
    }
  })
}

process.on('SIGTERM', () => shutdown('SIGTERM'))
process.on('SIGINT', () => shutdown('SIGINT'))
process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err)
  shutdown('uncaughtException')
})
process.on('unhandledRejection', (reason) => {
  console.error('Unhandled rejection:', reason)
  shutdown('unhandledRejection')
})
process.once?.('SIGUSR2', () => shutdown('SIGUSR2'))

await startServer(DEFAULT_PORT)
