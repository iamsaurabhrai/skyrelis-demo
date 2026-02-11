# Skyrelis Demo Monorepo

Production-oriented demo stack for client showcase:

- `apps/web`: React + Material UI + TanStack Query + Auth0
- `apps/api`: NestJS + PostgreSQL + JWT auth (Auth0)
- `packages/ui`: shared UI primitives
- `packages/config`: shared lint/ts config
- `infra`: ECS Fargate + RDS + ALB skeleton (Terraform)

## Quick start

1. Install dependencies:
   - `pnpm install`
2. Copy env files:
   - `cp apps/web/.env.example apps/web/.env`
   - `cp apps/api/.env.example apps/api/.env`
3. Run dev:
   - `pnpm dev`

## Security baselines

- JWT validation via Auth0 JWKS
- CORS allowlist and Helmet enabled in API
- ValidationPipe with whitelist/forbidNonWhitelisted
- Rate limiting enabled
- Parameterized DB queries via Prisma
- Structured audit logging hooks
