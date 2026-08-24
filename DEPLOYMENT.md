# Deploying to a VPS

Target: a fresh **Ubuntu 24.04** VPS with a domain pointed at its IP. Everything
runs on that one box — no external services, no Docker.

```
                    ┌────────────────────────────────────────┐
   :443  ───────▶   │ nginx                                  │
                    │  /            → /var/www/calibre/dist  │  static site
                    │  /api/*       → 127.0.0.1:4000         │  reverse proxy
                    └────────────────┬───────────────────────┘
                                     │
                    ┌────────────────▼───────────────────────┐
                    │ PM2 → node dist/index.js  (calibre-api)│
                    └────────────────┬───────────────────────┘
                                     │
                    ┌────────────────▼───────────────────────┐
                    │ mongod  127.0.0.1:27017  (db: calibre) │
                    └────────────────────────────────────────┘
```

Only nginx is exposed to the internet. Node and MongoDB both listen on loopback
only, so neither can be reached from outside the machine.

---

## 1. System packages

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl git nginx ufw

# Node.js 22 LTS
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs

sudo npm install -g pm2

node -v && npm -v && pm2 -v
```

## 2. MongoDB

```bash
curl -fsSL https://www.mongodb.org/static/pgp/server-8.0.asc \
  | sudo gpg -o /usr/share/keyrings/mongodb-server-8.0.gpg --dearmor

echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-8.0.gpg ] https://repo.mongodb.org/apt/ubuntu noble/mongodb-org/8.0 multiverse" \
  | sudo tee /etc/apt/sources.list.d/mongodb-org-8.0.list

sudo apt update && sudo apt install -y mongodb-org

sudo systemctl enable --now mongod
sudo systemctl status mongod --no-pager
```

Confirm it is bound to loopback only — `/etc/mongod.conf` should contain:

```yaml
net:
  port: 27017
  bindIp: 127.0.0.1
```

`bindIp: 127.0.0.1` is the default and is what keeps the database off the public
internet. Do not change it to `0.0.0.0`.

### Enable database authentication

Optional while `bindIp` is loopback, but worth doing — it means a compromised
process on the box still can't read the collection without credentials.

```bash
mongosh
```

```js
use admin
db.createUser({
  user: 'mongoAdmin',
  pwd: 'A_STRONG_PASSWORD',
  roles: [{ role: 'userAdminAnyDatabase', db: 'admin' }],
})

use calibre
db.createUser({
  user: 'calibre_app',
  pwd: 'ANOTHER_STRONG_PASSWORD',
  roles: [{ role: 'readWrite', db: 'calibre' }],
})
exit
```

Add to `/etc/mongod.conf`, then restart:

```yaml
security:
  authorization: enabled
```

```bash
sudo systemctl restart mongod
```

The `MONGODB_URI` in step 4 then becomes:

```
mongodb://calibre_app:ANOTHER_STRONG_PASSWORD@127.0.0.1:27017/calibre?authSource=calibre
```

## 3. Get the code and build

```bash
sudo mkdir -p /var/www/calibre
sudo chown -R "$USER":"$USER" /var/www/calibre

git clone <your-repo-url> /var/www/calibre
cd /var/www/calibre

# Static site → dist/
npm ci
npm run build

# API → server/dist/
cd server
npm ci
npm run build
```

## 4. Configure the API

```bash
cd /var/www/calibre/server
cp .env.example .env
chmod 600 .env

# Generate the session secret
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"

nano .env
```

Set at minimum:

| Variable         | Value                                                  |
| ---------------- | ------------------------------------------------------ |
| `NODE_ENV`       | `production`                                           |
| `MONGODB_URI`    | from step 2                                            |
| `JWT_SECRET`     | the generated string                                   |
| `TRUST_PROXY`    | `true` — nginx is in front                             |
| `ADMIN_EMAIL`    | the login email for the panel                          |
| `ADMIN_PASSWORD` | a strong password, **temporarily**                     |

`TRUST_PROXY=true` matters: without it every request looks like it came from
nginx, and the rate limiters would throttle all visitors as one.

## 5. Create the admin account

```bash
cd /var/www/calibre/server
npm run seed:admin:prod
```

Then clear `ADMIN_PASSWORD` from `.env` — the hash is in the database and the
plaintext is no longer needed. Re-running this script later resets the password
rather than failing, which is how you change it.

## 6. Start the API under PM2

```bash
cd /var/www/calibre/server
pm2 start ecosystem.config.cjs --env production

pm2 save        # remember the process list
pm2 startup     # print the systemd command — run what it tells you

pm2 status
pm2 logs calibre-api --lines 50
```

Check it directly before putting nginx in front:

```bash
curl http://127.0.0.1:4000/api/health
# {"status":"ok","database":"connected","uptime":5}
```

If `database` says `disconnected`, the API is up but `MONGODB_URI` is wrong.

## 7. nginx

```bash
sudo nano /etc/nginx/sites-available/calibre
```

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name calibresolutions.tech www.calibresolutions.tech;

    root /var/www/calibre/dist;
    index index.html;

    # Keep upload bodies small — the API only ever receives small JSON payloads.
    client_max_body_size 256k;

    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml;
    gzip_min_length 1024;

    # Everything under /api goes to the PM2 process. The trailing-slash-free
    # proxy_pass preserves the original path, so /api/contact arrives intact.
    location /api/ {
        proxy_pass http://127.0.0.1:4000;
        proxy_http_version 1.1;
        proxy_set_header Host              $host;
        proxy_set_header X-Real-IP         $remote_addr;
        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Vite emits content-hashed filenames, so these can never go stale.
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # SPA fallback. Without this, refreshing on /admin/messages or /contact
    # returns a 404 — those paths only exist in the client-side router.
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/calibre /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

## 8. HTTPS

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d calibresolutions.tech -d www.calibresolutions.tech
```

Certbot rewrites the nginx config for TLS and installs a renewal timer.

**This step is required, not optional.** The admin session cookie is issued with
the `Secure` flag when `NODE_ENV=production`, so the browser will refuse to
store it over plain HTTP — login silently fails to persist until TLS is on.

## 9. Firewall

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
sudo ufw status
```

Ports 4000 and 27017 are deliberately absent — both services listen on loopback
and are reached through nginx or not at all.

---

## Redeploying after a change

```bash
cd /var/www/calibre
./deploy.sh
```

That script pulls, reinstalls, rebuilds both halves, and restarts PM2. See
[deploy.sh](deploy.sh) — it is short enough to read before trusting it.

Restarting is graceful: the API drains in-flight requests before exiting, so a
contact-form submission mid-deploy still completes.

## Backups

The messages collection is the only irreplaceable data on the box.

```bash
sudo mkdir -p /var/backups/calibre
sudo crontab -e
```

```cron
# 03:15 daily, keeping 14 days
15 3 * * * mongodump --uri="mongodb://calibre_app:PASSWORD@127.0.0.1:27017/calibre?authSource=calibre" --archive=/var/backups/calibre/calibre-$(date +\%F).archive --gzip && find /var/backups/calibre -name '*.archive' -mtime +14 -delete
```

Restore with:

```bash
mongorestore --uri="mongodb://..." --archive=/var/backups/calibre/calibre-2026-07-27.archive --gzip
```

A backup that has never been restored is a guess — do one restore into a scratch
database once, so you know the command works before you need it.

## Troubleshooting

| Symptom                                      | Where to look                                                                 |
| -------------------------------------------- | ----------------------------------------------------------------------------- |
| Contact form falls back to the email app      | The API is unreachable. `pm2 status`, then `curl 127.0.0.1:4000/api/health`.   |
| Login says "incorrect email or password"      | Re-run `npm run seed:admin:prod` with `ADMIN_PASSWORD` set.                    |
| Login succeeds, then bounces back to sign-in  | Cookie not stored — almost always missing HTTPS (step 8), or a changed `JWT_SECRET`. |
| 404 on refreshing `/admin/messages`           | The `try_files` SPA fallback is missing from the nginx config.                 |
| `/api/*` returns nginx's 404 page             | The `location /api/` block is missing or nginx wasn't reloaded.                |
| Everyone hits the rate limit at once          | `TRUST_PROXY=true` is not set in `server/.env`.                                |
| API restarts in a loop                        | `pm2 logs calibre-api` — usually a bad `MONGODB_URI` or `mongod` not running.  |

Useful commands:

```bash
pm2 logs calibre-api          # application logs
pm2 restart calibre-api       # after an .env change
sudo systemctl status mongod  # database
sudo tail -f /var/log/nginx/error.log
```
