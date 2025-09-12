import { tags } from './tags.js'

export const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      version: '1.0.0',
      title: 'HappyTenant Proxy Server API',
      description: 'API documentation for the HappyTenant Proxy Server'
    },
    servers: [
      {
        url: process.env.API_URL || 'http://localhost:3000',
        description: 'API Server'
      }
    ],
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
  apis: ['./app/routes/*.js', './app/routes/**/*.js', './app/controllers/**/*.js']
}
