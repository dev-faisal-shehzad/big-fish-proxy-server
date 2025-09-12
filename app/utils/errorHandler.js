import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

/**
 * Serves an error page based on the error status code
 * @param {Error} err - The error object
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 */
export const serveErrorPage = async (err, req, res) => {
  const statusCode = err.status || err.statusCode || 500
  const errorPages = {
    404: '404.html',
    422: '422.html',
    505: '505.html'
  }

  try {
    if (req.accepts('html')) {
      const errorFile = errorPages[statusCode] || '505.html'
      const errorPath = path.join(__dirname, '../../public', errorFile)
      const errorPage = await fs.readFile(errorPath, 'utf-8')
      res.status(statusCode).send(errorPage)
    } else if (req.accepts('json')) {
      res.status(statusCode).json({
        success: false,
        error: err.message || 'An error occurred'
      })
    } else {
      res
        .status(statusCode)
        .type('txt')
        .send(err.message || 'An error occurred')
    }
  } catch (error) {
    // Fallback if error page cannot be read
    res.status(statusCode).send(`Error ${statusCode}: ${err.message || error.message || 'An error occurred'}`)
  }
}

/**
 * Creates an error with a specific status code
 * @param {number} statusCode - HTTP status code
 * @param {string} message - Error message
 * @returns {Error} Error object with status code
 */
export const createError = (statusCode, message) => {
  const error = new Error(message)
  error.status = statusCode
  return error
}
