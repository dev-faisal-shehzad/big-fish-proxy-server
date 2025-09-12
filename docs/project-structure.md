# Project Structure

This document provides an overview of the project's directory structure and the purpose of each component.

## Directory Structure

```
/Users/happytenant/big-fish-proxy-server/
├── app/                    # Application source code
│   ├── app.js             # Express application setup
│   ├── configs/           # Configuration files
│   │   ├── console.js     # Console logging configuration
│   │   ├── cors.js        # CORS policy configuration
│   │   ├── helmet.js      # Security headers configuration
│   │   ├── index.js       # Configuration exports
│   │   ├── logger.js      # Logger configuration
│   │   ├── morgan.js      # HTTP request logger configuration
│   │   └── rateLimits.js  # Rate limiting configuration
│   ├── controllers/       # Request handlers
│   │   ├── api/          # API controllers
│   │   │   ├── v1/      # Version 1 API controllers
│   │   │   │   ├── authController.js
│   │   │   │   ├── index.js
│   │   │   │   └── leadsController.js
│   │   │   └── index.js
│   │   └── index.js
│   ├── routes/           # Route definitions
│   │   ├── apiV1Routes.js # Version 1 API routes
│   │   └── index.js      # Route aggregation
│   └── utils/            # Utility functions
│       ├── errorHandler.js # Error handling middleware
│       ├── index.js       # Utility exports
│       ├── paramsUtils.js # Parameter validation utilities
│       └── pathUtils.js   # Path manipulation utilities
├── docker-compose.yml    # Docker compose configuration
├── Dockerfile           # Docker container definition
├── docs/               # Documentation
├── eslint.config.js    # ESLint configuration
├── logs/               # Application logs
├── nodemon.json        # Nodemon configuration
├── package.json        # Project dependencies and scripts
├── public/             # Static files
│   ├── 404.html       # Not found error page
│   ├── 422.html       # Unprocessable entity error page
│   └── 505.html       # Server error page
├── README.md          # Project documentation
└── server.js          # Application entry point
```

## Key Components

### Configurations (`app/configs/`)
- **cors.js**: CORS policy configuration for handling cross-origin requests
- **helmet.js**: Security headers configuration using Helmet
- **rateLimits.js**: Rate limiting configuration to prevent abuse
- **logger.js**: Application logging configuration
- **morgan.js**: HTTP request logging configuration

### Controllers (`app/controllers/`)
- **api/v1/**: Version 1 API controllers
  - **authController.js**: Authentication and authorization handling
  - **leadsController.js**: Lead management endpoints

### Routes (`app/routes/`)
- **apiV1Routes.js**: Route definitions for version 1 API
- **index.js**: Route aggregation and middleware application

### Utils (`app/utils/`)
- **errorHandler.js**: Centralized error handling
- **paramsUtils.js**: Request parameter validation
- **pathUtils.js**: URL and file path utilities

### Docker Support
- **Dockerfile**: Container definition for the application
- **docker-compose.yml**: Multi-container Docker setup

### Documentation (`docs/`)
- Project structure documentation
- API documentation
- Development guides
