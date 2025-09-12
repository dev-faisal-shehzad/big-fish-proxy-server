import swaggerJsdoc from 'swagger-jsdoc'
import swaggerUi from 'swagger-ui-express'
import basicAuth from 'express-basic-auth'
import { swaggerOptions } from '../../swagger/index.js'

export const setupSwagger = async (app) => {
  // Ensure environment variables are loaded
  if (!process.env.SWAGGER_USERNAME || !process.env.SWAGGER_PASSWORD) {
    console.warn('Warning: SWAGGER_USERNAME and/or SWAGGER_PASSWORD not set in environment. Using default credentials.')
  }

  const username = process.env.SWAGGER_USERNAME
  const password = process.env.SWAGGER_PASSWORD

  const users = {}
  users[username] = password

  app.use(
    '/api-docs',
    basicAuth({
      users,
      challenge: true,
      unauthorizedResponse: 'Unauthorized'
    }),
    swaggerUi.serve,
    swaggerUi.setup(swaggerJsdoc(swaggerOptions), {
      explorer: true,
      customSiteTitle: 'HappyTenant API Documentation',
      swaggerOptions: {
        persistAuthorization: true,
        displayRequestDuration: true,
        docExpansion: 'list',
        filter: true,
        tryItOutEnabled: true
      }
    })
  )
}
