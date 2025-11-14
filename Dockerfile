# FROM node:20-alpine AS builder
# WORKDIR /app
# COPY . .
# RUN npm ci
# RUN npm run build

# FROM node:20-alpine AS runner
# WORKDIR /app

# ENV NODE_ENV production

# COPY --from=builder /app/next.config.js ./
# COPY --from=builder /app/public ./public
# COPY --from=builder /app/.next ./.next
# COPY --from=builder /app/node_modules ./node_modules
# COPY --from=builder /app/package.json ./package.json

# EXPOSE 3000

# CMD ["npm", "start"]

# Builder stage
FROM node:20-alpine AS builder
ENV TZ=Africa/Lagos
WORKDIR /app

# Copy package files first for caching
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy the rest of the app
COPY . .

# Accept build-time argument
ARG NEXT_PUBLIC_BACKEND_URL
ENV NEXT_PUBLIC_BACKEND_URL=$NEXT_PUBLIC_BACKEND_URL

# Debug (optional)
RUN echo "Backend URL during build: $NEXT_PUBLIC_BACKEND_URL"

# Build Next.js
RUN npm run build

# Runner stage
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

# Copy necessary files from builder
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000

CMD ["npm", "start"]
