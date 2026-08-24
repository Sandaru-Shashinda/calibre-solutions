import { env } from '../config/env.js'
import { connectToDatabase, disconnectFromDatabase } from '../db/connect.js'
import { AdminUser, hashPassword } from '../models/AdminUser.js'

/**
 * Creates (or resets the password of) the single admin account, reading
 * ADMIN_EMAIL / ADMIN_PASSWORD from the environment.
 *
 * Run it once after deploying — and again any time the password needs
 * changing, since re-running against an existing email updates the hash rather
 * than failing. Only the hash is ever written; the plaintext stays in `.env`,
 * which should be chmod 600 and is gitignored.
 */
async function seedAdmin() {
  const email = env.ADMIN_EMAIL?.trim().toLowerCase()
  const password = env.ADMIN_PASSWORD

  if (!email || !password) {
    console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD in server/.env before running this script.')
    process.exit(1)
  }

  if (password.length < 12) {
    console.error('ADMIN_PASSWORD must be at least 12 characters.')
    process.exit(1)
  }

  await connectToDatabase()

  const passwordHash = await hashPassword(password)
  const existing = await AdminUser.findOne({ email })

  if (existing) {
    existing.passwordHash = passwordHash
    existing.name = env.ADMIN_NAME
    await existing.save()
    console.log(`Updated the password for ${email}.`)
  } else {
    await AdminUser.create({ email, name: env.ADMIN_NAME, passwordHash })
    console.log(`Created admin account ${email}.`)
  }

  const total = await AdminUser.countDocuments()
  console.log(`${total} admin account(s) exist. Remove ADMIN_PASSWORD from .env now that it is hashed.`)

  await disconnectFromDatabase()
}

seedAdmin().catch(async (error) => {
  console.error('Failed to seed the admin account:', error)
  await disconnectFromDatabase().catch(() => {})
  process.exit(1)
})
