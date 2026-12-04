# syntax=docker/dockerfile:1

FROM node:24-slim AS base
ENV PNPM_HOME=/pnpm PATH=/pnpm:$PATH NEXT_TELEMETRY_DISABLED=1
RUN corepack enable
WORKDIR /app

# --- Dependencies -----------------------------------------------------------
FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile

# --- Tools: migrations and admin creation -----------------------------------
FROM deps AS tools
COPY tsconfig.json drizzle.config.ts ./
COPY drizzle ./drizzle
COPY scripts ./scripts
COPY lib/db/schema.ts ./lib/db/schema.ts
CMD ["pnpm", "db:migrate"]

# --- Build ------------------------------------------------------------------
FROM deps AS builder
COPY . .
# NEXT_PUBLIC_* variables are inlined at build time.
ARG NEXT_PUBLIC_SITE_URL=http://localhost:3000
ARG NEXT_PUBLIC_OWNER_NAME
ARG NEXT_PUBLIC_OWNER_ADDRESS
ARG NEXT_PUBLIC_OWNER_EMAIL
ARG NEXT_PUBLIC_OWNER_VAT
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_OWNER_NAME=$NEXT_PUBLIC_OWNER_NAME \
    NEXT_PUBLIC_OWNER_ADDRESS=$NEXT_PUBLIC_OWNER_ADDRESS \
    NEXT_PUBLIC_OWNER_EMAIL=$NEXT_PUBLIC_OWNER_EMAIL \
    NEXT_PUBLIC_OWNER_VAT=$NEXT_PUBLIC_OWNER_VAT
# The database is not reachable during "docker build": data-driven sections
# are rendered on the first request and then cached.
RUN SKIP_BUILD_DATA=1 BETTER_AUTH_SECRET=build-only-placeholder-not-used-at-runtime pnpm build

# --- Runtime ----------------------------------------------------------------
FROM node:24-slim AS runner
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 3000
CMD ["node", "server.js"]
