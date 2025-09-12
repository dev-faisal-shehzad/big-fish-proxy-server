import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { corsConfig, helmetConfig, ratelimiter, speedLimiter } from './configs/index.js'
import { setupSwagger } from './configs/swagger.js'
import router from './routes/index.js'
// import logger from './configs/logger.js'

const appConfig = express()

// Trust proxy - required for rate limiting behind Vercel
appConfig.set('trust proxy', 1)

appConfig.use(ratelimiter)
appConfig.use(speedLimiter)
appConfig.use(express.json({ limit: '16kb' }))
appConfig.use(express.urlencoded({ extended: true, limit: '16kb' }))
appConfig.use(cookieParser())
appConfig.use(cors(corsConfig))
appConfig.use(helmetConfig)
// appConfig.use(morganMiddleware)

// Serve static files from public directory
appConfig.use(express.static('public'))

// Setup Swagger UI
setupSwagger(appConfig)

// Routes
appConfig.use('/', router)

export { appConfig }
