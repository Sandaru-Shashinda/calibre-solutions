#!/usr/bin/env bash
#
# Redeploy on the VPS. Run from the repo root:  ./deploy.sh
#
# Pulls the latest commit, rebuilds the static site and the API, and restarts
# the PM2 process. See DEPLOYMENT.md for the one-time server setup.

# -e: stop at the first failure, so a broken build never reaches PM2.
# -u: an unset variable is a bug, not an empty string.
# -o pipefail: a failure anywhere in a pipeline fails the whole command.
set -euo pipefail

cd "$(dirname "$0")"

echo "==> Pulling latest changes"
git pull --ff-only

echo "==> Building the static site"
# `npm ci` rather than `install`: it installs exactly what the lockfile pins,
# so a deploy can't silently pick up a different dependency version.
npm ci
npm run build

echo "==> Building the API"
cd server
npm ci
npm run build

echo "==> Restarting the API"
# `startOrRestart` so the very first deploy works too, without a separate
# `pm2 start` step for a process that doesn't exist yet.
pm2 startOrRestart ecosystem.config.cjs --env production
pm2 save

echo "==> Waiting for the API to report healthy"
for attempt in $(seq 1 10); do
  if curl -fsS http://127.0.0.1:4000/api/health > /dev/null 2>&1; then
    echo "==> Deploy complete."
    curl -s http://127.0.0.1:4000/api/health
    echo
    exit 0
  fi
  sleep 1
done

echo "!!! API did not come up healthy. Check: pm2 logs calibre-api" >&2
exit 1
