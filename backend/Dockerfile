FROM node:18-alpine

# Install dependencies for Prisma (OpenSSL, etc)
RUN apk add --no-cache openssl libc6-compat

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Copy source code and prisma
COPY prisma ./prisma
COPY src ./src
COPY tsconfig.json ./

# Generate Prisma Client
RUN npx prisma generate

# Build TypeScript
RUN npm run build

# Copy .env if exists (optional, usually env vars are passed via docker-compose)
# COPY .env ./

# Expose port
EXPOSE 4000

# Start command: Migrate deploy (for prod) -> Start server
# Using shell form to allow &&
CMD npx prisma migrate deploy && node -r dotenv/config dist/server.js
