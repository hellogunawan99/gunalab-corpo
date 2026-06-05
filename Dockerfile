# syntax=docker/dockerfile:1.7
# =============================================================
# Stage 1 — Build: compile the Vite SPA with Node + npm ci
# =============================================================
FROM node:20-alpine AS builder

# Disable interactive prompts & enable reproducible npm behavior
ENV NPM_CONFIG_LOGLEVEL=warn \
    CI=true
# NOTE: do NOT set NODE_ENV=production here — that would make npm ci
# skip devDependencies (TypeScript, Vite) and the `npm run build` would fail.

WORKDIR /app

# ---- Layer 1: install deps (cached unless manifests change) ----
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund --include=dev

# ---- Layer 2: build source (invalidated when src/ changes) ----
COPY . .
RUN npm run build

# =============================================================
# Stage 2 — Runtime: serve static dist/ via nginx (non-root)
# =============================================================
FROM nginxinc/nginx-unprivileged:1.27-alpine AS runtime

# Re-declare metadata
LABEL org.opencontainers.image.title="gunalab" \
      org.opencontainers.image.description="GunaLab marketing site (Vite + React SPA)" \
      org.opencontainers.image.source="https://github.com/gunalab/gunalab" \
      org.opencontainers.image.licenses="MIT"

# Runtime environment (overrideable at `docker run -e ...` or compose)
ENV NGINX_ENVSUBST_OUTPUT_DIR=/etc/nginx/conf.d \
    NGINX_ENTRYPOINT_QUIET_LOGS=1 \
    APP_PORT=8080 \
    APP_NAME=gunalab \
    APP_VERSION=0.1.0

# nginx-unprivileged listens on 8080 by default — copy baked config
COPY --from=builder --chown=nginx:nginx /app/dist /usr/share/nginx/html
COPY --chown=nginx:nginx nginx.conf /etc/nginx/conf.d/default.conf

# Persistent storage for nginx cache, logs, and tmp uploads
VOLUME ["/var/cache/nginx", "/var/log/nginx", "/tmp/nginx"]

# Expose the unprivileged HTTP port
EXPOSE 8080

# Sanity-check that the image can talk to itself
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/ >/dev/null 2>&1 || exit 1

# Use the image's default entrypoint; image already runs as `nginx` (uid 101)
# No USER directive needed — nginx-unprivileged enforces it.

# Optional version stamp baked at build time
ARG BUILD_SHA=unknown
LABEL org.opencontainers.image.revision=${BUILD_SHA}
