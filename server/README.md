# Calibre API

Express + MongoDB backend for the contact form and the admin panel.

For VPS setup see [../DEPLOYMENT.md](../DEPLOYMENT.md).

## Local development

Needs MongoDB running locally (`mongodb://127.0.0.1:27017/calibre`).

```bash
cd server
npm install
cp .env.example .env      # set JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm run seed:admin        # creates the one admin account
npm run dev               # http://127.0.0.1:4000
```

Then `npm run dev` in the repo root for the frontend. Vite proxies `/api` to
port 4000, so both halves share an origin at `http://localhost:5173` — which is
what lets the session cookie work in development exactly as it does in
production.

| Script                   | Does                                                  |
| ------------------------ | ----------------------------------------------------- |
| `npm run dev`            | Watch mode via tsx                                    |
| `npm run build`          | Compile TypeScript to `dist/`                         |
| `npm start`              | Run the compiled server                               |
| `npm run seed:admin`     | Create or reset the admin account (from source)       |
| `npm run seed:admin:prod`| Same, from `dist/` — used on the VPS                  |
| `npm run typecheck`      | Type-check without emitting                           |

## API

Public:

| Method | Path                | Purpose                                           |
| ------ | ------------------- | ------------------------------------------------- |
| `GET`  | `/api/health`       | Liveness + database status. 503 if Mongo is down.  |
| `POST` | `/api/contact`      | Contact form submission. 5 per 15 min per IP.      |
| `POST` | `/api/auth/login`   | Sign in. 10 failures per 15 min per IP.            |
| `POST` | `/api/auth/logout`  | Clear the session cookie.                          |
| `GET`  | `/api/auth/me`      | Current admin, or `{ admin: null }`.               |

Authenticated — everything under `/api/admin` requires the session cookie:

| Method   | Path                        | Purpose                                              |
| -------- | --------------------------- | ---------------------------------------------------- |
| `GET`    | `/api/admin/messages`       | List. `?status=new\|read\|archived\|all&search=&page=&limit=` |
| `GET`    | `/api/admin/messages/:id`   | One message.                                         |
| `PATCH`  | `/api/admin/messages/:id`   | Set `status`.                                        |
| `DELETE` | `/api/admin/messages/:id`   | Permanent delete.                                    |

Errors are uniform:

```json
{
  "error": {
    "code": "bad_request",
    "message": "Please correct the highlighted fields.",
    "fieldErrors": { "email": "Please enter a valid email address." }
  }
}
```

`fieldErrors` is keyed by field name, which is the shape the contact form and
login page render directly under each input.

## How it is put together

```
src/
├── index.ts              # boot: connect to Mongo, listen, graceful shutdown
├── app.ts                # express app — middleware order lives here
├── config/env.ts         # env parsed and validated once, exits on failure
├── db/connect.ts         # mongoose connection
├── models/               # Message, AdminUser (+ password hashing)
├── middleware/           # requireAuth, validate, rateLimits, errorHandler
├── lib/                  # ApiError, JWT/cookie helpers, zod schemas
├── routes/               # index.ts mounts everything
└── scripts/seedAdmin.ts  # creates / resets the admin account
```

**Adding an admin feature.** Write a router, mount it under `/admin` in
[src/routes/index.ts](src/routes/index.ts). Authentication is applied to the
whole `/admin` prefix in one place, so a new route is protected by where it is
registered rather than by remembering a guard:

```ts
apiRouter.use('/admin', requireAuth)
apiRouter.use('/admin/messages', adminMessagesRouter)
apiRouter.use('/admin/projects', adminProjectsRouter)   // inherits the guard
```

**Error handling.** Handlers throw `ApiError` and never catch; Express 5
forwards rejected promises to the error handler on its own. Anything that isn't
an `ApiError` is logged in full and reported as a generic 500, so internal
details never reach the browser.

**Validation.** Request bodies go through `validateBody(schema)`, which replaces
`req.body` with the parsed result — a handler only ever sees fields the schema
declares. The contact rules in [src/lib/schemas.ts](src/lib/schemas.ts) mirror
`src/lib/validateContactForm.ts` on the frontend; the client copy is for instant
feedback, this one is the actual gate.

## Security notes

- The session is a JWT in an **httpOnly, sameSite=lax** cookie — unreadable from
  JavaScript, and it doesn't ride along on cross-site requests.
- `secure` is set on the cookie whenever `NODE_ENV=production`, so **the panel
  needs HTTPS in production** or the browser will drop the cookie.
- Passwords are bcrypt hashes at cost 12. `passwordHash` is `select: false`, so
  it is only ever loaded by the login handler.
- Login answers identically for an unknown email and a wrong password, so the
  endpoint can't be used to discover the admin address.
- Set `TRUST_PROXY=true` behind nginx — otherwise the rate limiters see the
  proxy's IP for every request and throttle all visitors together.
- Changing `JWT_SECRET` signs everyone out; that is the way to revoke sessions.
