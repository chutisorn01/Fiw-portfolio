# Personal Developer Portfolio & Project Management CMS

Full-stack Personal Developer Portfolio & CMS built with **React + TypeScript (Feature-Sliced Design)**, **NestJS**, **Prisma ORM**, and **PostgreSQL**.

## Architecture

- `backend/` — NestJS REST API (`/api/v1`), Prisma ORM, JWT + HttpOnly Refresh Token Auth, RBAC, Media Upload, Swagger (`/api/v1/docs`)
- `frontend/public-app/` — Public Portfolio (TH/EN `/th`, `/en`, Home, About, Projects, Project Detail, Skills, Experience, Printable Resume, Contact)
- `frontend/admin-app/` — Admin Dashboard (`/admin/login`, Dashboard, Projects, Categories, Technologies, Media Library, Profile, Skills, Experience, Education, Messages, Settings)
- `deploy/` — Production scripts (`deploy.sh`, `backup-db.sh`, `git-push.sh`, `ecosystem.config.cjs`, `apache.fiw.conf`)

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Configure backend/.env (copy from .env.example)
cp .env.example backend/.env

# 3. Run Prisma migration & seed
npm --workspace=backend exec -- prisma migrate dev
npm --workspace=backend run prisma:seed

# 4. Run all apps in separate terminals
npm run dev:backend   # http://localhost:3001/api/v1
npm run dev:public    # http://localhost:5173
npm run dev:admin     # http://localhost:5174
```

### Quality Gate Commands

```bash
npm run typecheck
npm test
npm run build
```

## Production Deployment (Oracle Cloud Ubuntu 24.04 — `fiw.kaichon-plus.com`)

- **Domain & Server:** `https://fiw.kaichon-plus.com` (`149.118.158.7`)
- **Server Directory:** `/home/ubuntu/project/fiw-portfolio`
- **Web Server:** Apache2 (`deploy/apache.fiw.conf` + Certbot SSL)
  - `/` → `frontend/public-app/dist` (Public Portfolio)
  - `/admin/` → `frontend/admin-app/dist` (Admin Dashboard)
  - `/api/` → Reverse Proxy to `http://127.0.0.1:3001/api/` (NestJS API)
- **Process Manager:** PM2 (`fiw-portfolio-api` via `deploy/ecosystem.config.cjs`)
- **Database:** PostgreSQL (`portfolio_db`) + Prisma ORM

1. **Provision Server & PostgreSQL**
   - Install Node.js 22+, PostgreSQL, Apache2, and PM2 (`npm i -g pm2`).
   - Create database `portfolio_db` and configure `backend/.env` with strong `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, and `CORS_ORIGINS` (exact production origins, no wildcard).
   - Set `VITE_API_URL`, `VITE_ADMIN_URL`, and `VITE_PUBLIC_URL` before building frontends.

2. **Deploy & Start Backend**
   ```bash
   ./deploy/deploy.sh
   pm2 startup
   ```

3. **Configure Apache2 & SSL**
   - Enable Apache2 modules: `sudo a2enmod proxy proxy_http rewrite headers`
   - Copy `deploy/apache.fiw.conf` to `/etc/apache2/sites-available/fiw.kaichon-plus.com.conf`, enable it with `a2ensite`, and obtain SSL certificates:
     ```bash
     sudo certbot --apache -d fiw.kaichon-plus.com
     ```

4. **Daily Database Backup (Cron)**
   ```bash
   0 2 * * * /var/www/portfolio/deploy/backup-db.sh >> /var/log/portfolio-backup.log 2>&1
   ```

## Git Workflow

```bash
./deploy/git-push.sh "feat: initial release"
```

## Future Roadmap

- [ ] Object Storage (S3 / R2) integration for media uploads
- [ ] Automated email notification on new contact messages
- [ ] Automated backup restore drill & monitoring alerts

