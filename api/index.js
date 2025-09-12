import dotenv from 'dotenv'
import { appConfig } from '../app/app.js'

// Load environment variables
dotenv.config()

// Export for Vercel serverless function
export default function handler(req, res) {
  // Log original request details
  console.log(`[${new Date().toISOString()}] Original URL: ${req.url}`)
  
  // Pass request to Express app
  return new Promise((resolve, reject) => {
    appConfig(req, res)
    
    // Handle response completion
    res.on('finish', () => {
      console.log(`[${new Date().toISOString()}] Response sent: ${res.statusCode}`)
      resolve()
    })
    res.on('error', (error) => {
      console.error(`[${new Date().toISOString()}] Error:`, error)
      reject(error)
    })
  })
}