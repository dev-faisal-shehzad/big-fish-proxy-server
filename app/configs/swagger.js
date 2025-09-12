import swaggerJsdoc from 'swagger-jsdoc'
import swaggerUi from 'swagger-ui-express'
import basicAuth from 'express-basic-auth'
import { swaggerOptions } from '../../swagger/index.js'

export const setupSwagger = async (app) => {
  const username = process.env.SWAGGER_USERNAME || 'admin'
  const password = process.env.SWAGGER_PASSWORD || 'admin'

  // Middleware to generate Swagger spec with current URL
  const swaggerMiddleware = (req, res, next) => {
    // Get current URL from request
    const protocol = req.headers['x-forwarded-proto'] || req.protocol
    const host = req.headers.host || 'localhost:3000'
    const currentUrl = `${protocol}://${host}`

    // Create Swagger spec with current URL
    const swaggerSpec = swaggerJsdoc({
      ...swaggerOptions,
      definition: {
        ...swaggerOptions.definition,
        servers: [
          {
            url: currentUrl,
            description: 'Current Server'
          }
        ]
      }
    })

    // Attach to request for use in setup
    req.swaggerSpec = swaggerSpec
    next()
  }

  app.use(
    '/api-docs',
    swaggerMiddleware,
    basicAuth({
      users: { [username]: password },
      challenge: true,
      unauthorizedResponse: 'Unauthorized'
    }),
    swaggerUi.serve,
    (req, res, next) => {
      swaggerUi.setup(req.swaggerSpec, {
        explorer: true,
        customSiteTitle: 'HappyTenant API Documentation',
        swaggerOptions: {
          persistAuthorization: true,
          displayRequestDuration: true,
          docExpansion: 'list',
          filter: true,
          tryItOutEnabled: true
        }
      })(req, res, next)
    }
  )
}