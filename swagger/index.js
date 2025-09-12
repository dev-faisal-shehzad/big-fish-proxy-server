import { tags } from './tags.js'

export const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      version: '1.0.0',
      title: 'HappyTenant Proxy Server API',
      description: 'API documentation for the HappyTenant Proxy Server'
    },
    tags,
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    }
  },
  apis: ['./app/routes/index.js', './app/routes/apiV1Routes.js', './app/controllers/api/v1/*.js']
}
