# Multi-stage Dockerfile for JobTracker

# 1. Build frontend assets
FROM node:18-alpine AS frontend
WORKDIR /app

# Install dependencies and build
COPY package.json package-lock.json ./
COPY postcss.config.js tailwind.config.js ./
COPY tsconfig.json tsconfig.app.json tsconfig.node.json vite.config.ts ./
COPY index.html ./
COPY src ./src

RUN npm ci && npm run build

# 2. Production image
FROM node:18-alpine
WORKDIR /app

# Install openssl for Prisma
RUN apk add --no-cache openssl

# Copy and install server dependencies (including tsx and prisma)
COPY server/package.json server/package-lock.json ./
RUN npm ci

# Copy Prisma schema and generate client
COPY server/prisma ./prisma
RUN npx prisma generate

# Copy server source files
COPY server/src ./server/src

# Copy built frontend into server/src/public for static serving
COPY --from=frontend /app/dist ./server/src/public

# Set production environment
ENV NODE_ENV=production
EXPOSE 3001

# Start the server (uses tsx to run TypeScript)
CMD ["npx", "tsx", "server/src/server.ts"]
