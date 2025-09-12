# Big Fish Proxy Server

A robust proxy server built with Express.js for handling API requests with security, rate limiting, and CORS support.

## Requirements

- Node.js >= 20.18.0
- npm >= 10.8.0

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.sample .env
```
Then edit `.env` with your specific configuration.

## Development

Start the development server:

```bash
npm run dev
```

The server will be available at `http://localhost:3000`

## Features

- CORS support with configurable origins
- Rate limiting
- Request logging
- Security headers with Helmet
- Error handling middleware
- API versioning
- Request parameter validation

## Project Structure

See [Project Structure Documentation](/docs/project-structure.md) for detailed information about the codebase organization.

## License

MIT