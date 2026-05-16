# ---- Dockerfile ----
# Multi-stage build for the ApexGrid Vite application

# ---------- Builder Stage ----------
FROM node:20-alpine AS builder
WORKDIR /app

# Install dependencies (use package-lock for reproducibility)
COPY package.json package-lock.json ./
RUN npm ci --silent

# Copy source files
COPY . ./

# Build the production assets
RUN npm run build

# ---------- Production Stage ----------
FROM nginx:stable-alpine
# Remove default nginx static files
RUN rm -rf /usr/share/nginx/html/*

# Copy built assets from builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose standard HTTP port
EXPOSE 80

# Run nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]
