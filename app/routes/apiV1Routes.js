import express from 'express'
import { leads, auth_token } from '../controllers/api/v1/index.js'

export const v1PublicRouter = express.Router()
export const v1ProtectedRouter = express.Router()

v1PublicRouter.post('/auth/token', auth_token)
v1PublicRouter.get('/leads', leads)
