#!/usr/bin/env bash
# Production deployment script for fiw.kaichon-plus.com (/home/ubuntu/project/fiw-portfolio)
# Stack: Apache2 (/, /admin/, /api/ -> :3001) + PM2 (fiw-portfolio-api) + PostgreSQL (portfolio_db)
set -euo pipefail

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$APP_DIR"

echo "==> [1/6] Pulling latest code..."
git pull --ff-only

echo "==> [2/6] Installing dependencies..."
npm ci

echo "==> [3/6] Generating Prisma client & running migrations..."
npm --workspace=backend exec -- prisma generate
npm --workspace=backend exec -- prisma migrate deploy

echo "==> [4/6] Running TypeScript check..."
npm run typecheck

echo "==> [5/6] Building backend & frontends..."
npm run build

echo "==> [6/6] Reloading PM2 process..."
if pm2 describe fiw-portfolio-api >/dev/null 2>&1; then
  pm2 reload deploy/ecosystem.config.cjs --update-env
else
  pm2 start deploy/ecosystem.config.cjs
fi
pm2 save

echo "==> Deployment finished successfully!"

