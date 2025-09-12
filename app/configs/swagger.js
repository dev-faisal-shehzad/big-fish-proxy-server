import swaggerJsdoc from 'swagger-jsdoc'
import swaggerUi from 'swagger-ui-express'
import basicAuth from 'express-basic-auth'
import { swaggerOptions } from '../../swagger/index.js'

export const setupSwagger = async (app) => {
  const username = process.env.SWAGGER_USERNAME || 'admin'
  const password = process.env.SWAGGER_PASSWORD || 'admin'

  // Generate Swagger spec
  const swaggerSpec = swaggerJsdoc(swaggerOptions)

  // Serve swagger.json
  app.get('/swagger.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json')
    res.send(swaggerSpec)
  })

  // Serve Swagger UI
  app.use(
    '/api-docs',
    basicAuth({
      users: { [username]: password },
      challenge: true,
      unauthorizedResponse: 'Unauthorized'
    }),
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
      explorer: true,
      customSiteTitle: 'HappyTenant API Documentation',
      swaggerOptions: {
        url: '/swagger.json',
        persistAuthorization: true,
        displayRequestDuration: true,
        docExpansion: 'list',
        filter: true,
        tryItOutEnabled: true
      }
    })
  )
}
