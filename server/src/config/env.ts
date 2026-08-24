import 'dotenv/config'
import { z } from 'zod'

/**
 * Environment is validated once, at boot, and the process refuses to start if
 * anything is missing or malformed. A misconfigured VPS should fail loudly on
 * `pm2 start` rather than silently serving requests with, say, an empty JWT
 * secret that would accept forged tokens.
 */

/** `.env` values are always strings, so booleans need an explicit mapping. */
const boolish = z
  .enum(['true', 'false', '1', '0'])
  .default('false')
  .transform((value) => value === 'true' || value === '1')

const schema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),

  MONGODB_URI: z.string().min(1, 'MONGODB_URI is required'),

  // 32 chars is the floor for an HS256 secret worth having. Generate one with:
  //   node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters'),
  SESSION_TTL_HOURS: z.coerce.number().int().positive().max(720).default(12),

  // Only needed when the admin panel is served from a different origin than the
  // API. In the standard nginx setup both share an origin and this stays empty.
  CORS_ORIGINS: z
    .string()
    .default('')
    .transform((value) =>
      value
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean),
    ),

  // Turn on when nginx (or any proxy) sits in front, so express-rate-limit and
  // req.ip read the real client address from X-Forwarded-For instead of
  // rate-limiting the proxy itself as a single visitor.
  TRUST_PROXY: boolish,

  // Used only by `npm run seed:admin`.
  ADMIN_EMAIL: z.string().optional(),
  ADMIN_PASSWORD: z.string().optional(),
  ADMIN_NAME: z.string().default('Administrator'),
})

const parsed = schema.safeParse(process.env)

if (!parsed.success) {
  const details = parsed.error.issues
    .map((issue) => `  - ${issue.path.join('.') || '(root)'}: ${issue.message}`)
    .join('\n')

  console.error(`Invalid environment configuration:\n${details}\n\nSee server/.env.example.`)
  process.exit(1)
}

export const env = parsed.data

export const isProduction = env.NODE_ENV === 'production'
