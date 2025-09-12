import morgan from 'morgan'
import fs from 'fs'
import path from 'path'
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

const __dirname = path.dirname(new URL(import.meta.url).pathname)
const logDirectory = path.join(__dirname, '../../logs')
if (!fs.existsSync(logDirectory)) {
  fs.mkdirSync(logDirectory)
}

// Set up rotating log file stream (daily rotation with compression)
const logStream = rfs.createStream('access-:date.log', {
  interval: '1d', // Rotate every day
  path: logDirectory,
  compress: 'gzip', // Compress rotated logs to save space
  maxFiles: 10 // Keep logs for 10 days
})

morgan.token('query', (req) => JSON.stringify(sanitizeSensitiveFields({ ...req.query })))
morgan.token('body', (req) => JSON.stringify(sanitizeSensitiveFields({ ...req.body })))

export const morganMiddleware =
  process.env.NODE_ENV === 'production' ? morgan('combined', { stream: logStream }): morgan(':method :url :query :body')