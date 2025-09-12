const allowedOrigins = ['http://localhost:3000', 'http://localhost:3001', 'https://happytenant.dev', 'https://happytenant.tech']
const allowedMethods = ['GET', 'PUT', 'POST', 'DELETE', 'PATCH', 'OPTIONS']
const allowedHeaders = ['Content-Type', 'Authorization']

const corsConfig = {
  origin: function (origin, callback) {
    // Log origin in development mode
    if (process.env.NODE_ENV === 'development') {
      console.log('Request origin:', origin)
    }

    // Only allow if:
    // 1. It's a non-browser request (curl/Postman) AND it's a non-OPTIONS request
    // 2. OR the origin is in our allowed list
    if ((!origin && !this.methods.includes('OPTIONS')) || allowedOrigins.indexOf(origin) !== -1) {
      return callback(null, true)
    }

    const msg = '\n\tThe CORS policy for this site does not allow access from the specified Origin.'
    return callback(new Error(msg), false)
  },
  methods: allowedMethods,
  credentials: true,
  optionsSuccessStatus: 200, // fix legacy browsers (IE11)
  allowedHeaders: allowedHeaders,
  exposedHeaders: ['Content-Length', 'X-Foo', 'X-Bar']
}

export default corsConfig
