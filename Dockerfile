# --------------------------
# Stage 1: Base
# --------------------------
FROM node:20-alpine AS base

# Set working directory
WORKDIR /usr/src/app

# Install pnpm globally
RUN npm install -g pnpm

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source and Prisma schema
COPY . .

# Generate Prisma client
RUN pnpm prisma generate

# --------------------------
# Stage 2: Development
# --------------------------
FROM base AS development

# Expose port for dev server
EXPOSE 3000

# Use dev environment
ENV NODE_ENV=development

# Command for hot-reload development
CMD ["pnpm", "run", "dev"]

# --------------------------
# Stage 3: Production
# --------------------------
FROM base AS production

# Set environment
ENV NODE_ENV=production
ENV CI=true

# Build NestJS app
RUN pnpm build

# Remove dev dependencies to reduce image size
RUN pnpm prune --prod

# Expose port
EXPOSE 3000

# Command to run production app
CMD ["node", "dist/main.js"]
