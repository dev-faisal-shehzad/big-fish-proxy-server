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

## Environment Variables

The project uses a `.env` file for configuration. A sample configuration file `.env.sample` is provided with the following variables:

Copy `.env.sample` to `.env` and update the values according to your environment.

## Features

- CORS support with configurable origins
- Rate limiting
- Request logging
- Security headers with Helmet
- Error handling middleware
- API versioning
- Request parameter validation

## API Documentation

API documentation is available in the `/docs` directory.

## Project Structure

See [Project Structure Documentation](/docs/project-structure.md) for detailed information about the codebase organization.

## License

MIT