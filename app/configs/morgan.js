import morgan from 'morgan'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import * as rfs from 'rotating-file-stream'

const FILTERED_KEYS = ['password']

const sanitizeSensitiveFields = (data) => {
  if (Array.isArray(data)) {
    return data.map((item) => sanitizeSensitiveFields(item))
  }
  if (data && typeof data === 'object') {
    const sanitizedData = {}
    for (const key in data) {
      if (data[key] && typeof data[key] === 'object') {
        sanitizedData[key] = sanitizeSensitiveFields(data[key])
      } else {
        sanitizedData[key] = FILTERED_KEYS.includes(key) ? '[FILTERED]' : data[key]
      }
    }
    return sanitizedData
  }
  return data
}

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const logDirectory = path.join(__dirname, '../../logs')
if (!fs.existsSync(logDirectory)) {
  fs.mkdirSync(logDirectory, { recursive: true })
}

// filename generator for rotating-file-stream
const pad = (n) => (n < 10 ? '0' + n : '' + n)

const filename = (time, index) => {
  const d = time || new Date()
  const date = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

  // for rotated files: add index + .gz
  if (time) return `access-${date}-${index}.log.gz`

  // current file (no .gz, stays open until next rotation)
  return `access-${date}.log`
}

// rotating log file stream
const logStream = rfs.createStream(filename, {
  interval: '1d',     // rotate daily
  path: logDirectory,
  compress: 'gzip',   // compress old logs
  maxFiles: 10        // keep logs for ~10 days
})

morgan.token('query', (req) => JSON.stringify(sanitizeSensitiveFields({ ...req.query })))
morgan.token('body', (req) =>JSON.stringify(sanitizeSensitiveFields({ ...req.body })))

export const morganMiddleware =
  process.env.NODE_ENV === 'production' ? morgan('combined', { stream: logStream }) : morgan(':method :url :query :body')
