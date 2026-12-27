# ============================================
# Skill-lense — Multi-stage Dockerfile
# Stage 1: Build React frontend
# Stage 2: Run Express server with built frontend
# ============================================

FROM node:20-alpine AS frontend

WORKDIR /app/client
COPY client/package.json client/package-lock.json* ./
RUN npm install
COPY client/ .
RUN npm run build

FROM node:20-alpine AS runtime

WORKDIR /app

# Install production dependencies
COPY package.json package-lock.json* ./
RUN npm install --production

# Copy built frontend from builder stage
COPY --from=frontend /app/client/dist ./client/dist

# Copy backend source
COPY server.js db.js ./
COPY scripts/ ./scripts/

# Environment variables (set at runtime)
ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["node", "server.js"]
