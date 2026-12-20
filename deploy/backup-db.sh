#!/usr/bin/env bash
set -euo pipefail

# Daily PostgreSQL backup script (retains 14 days)
# Example crontab (runs daily at 02:00 AM):
#   0 2 * * * /var/www/portfolio/deploy/backup-db.sh >> /var/log/portfolio-backup.log 2>&1

BACKUP_DIR="${BACKUP_DIR:-/home/ubuntu/backups/fiw-portfolio}"
DB_NAME="${DB_NAME:-portfolio_db}"
DB_USER="${DB_USER:-postgres}"
RETENTION_DAYS="${RETENTION_DAYS:-14}"

mkdir -p "$BACKUP_DIR"

TIMESTAMP="$(date +%Y-%m-%d_%H-%M-%S)"
BACKUP_FILE="$BACKUP_DIR/${DB_NAME}_${TIMESTAMP}.sql.gz"

echo "[$(date -Iseconds)] Starting backup of $DB_NAME..."
pg_dump -U "$DB_USER" "$DB_NAME" | gzip > "$BACKUP_FILE"

echo "[$(date -Iseconds)] Backup saved to $BACKUP_FILE"
find "$BACKUP_DIR" -name "${DB_NAME}_*.sql.gz" -type f -mtime +"$RETENTION_DAYS" -delete
echo "[$(date -Iseconds)] Cleanup complete (retention: ${RETENTION_DAYS} days)"

