# Big Fish Proxy Server

A robust proxy server built with Express.js & node.js for handling API requests with security, rate limiting, and CORS support.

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

## Docker Setup

1. Copy the example environment file:
```bash
cp docker.env.example docker.env
```

2. Start the server:
```bash
# Build and start
docker-compose up --build

# Start in detached mode
docker-compose up -d

# Stop the server
docker-compose down
```

3. Access the server:
- API: http://localhost:3000
- Swagger Documentation: http://localhost:3000/api-docs

## Project Structure

See [Project Structure Documentation](/docs/project-structure.md) for detailed information about the codebase organization.

## License

MIT
