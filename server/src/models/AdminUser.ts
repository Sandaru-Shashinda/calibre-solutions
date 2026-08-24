import { Schema, model, type InferSchemaType, type HydratedDocument } from 'mongoose'
import bcrypt from 'bcryptjs'

const BCRYPT_ROUNDS = 12

/**
 * An admin panel account. Today the seed script creates exactly one, but this
 * is a collection rather than a pair of env vars so that adding a second admin
 * (or letting the admin change their own password) later is a route, not a
 * redeploy.
 *
 * `passwordHash` is `select: false`, so it never leaves the database unless a
 * query asks for it explicitly — the login handler is the only caller that does.
 */
const adminUserSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    passwordHash: { type: String, required: true, select: false },
    lastLoginAt: { type: Date, default: null },
  },
  { timestamps: true },
)

export type AdminUserAttributes = InferSchemaType<typeof adminUserSchema>
export type AdminUserDocument = HydratedDocument<AdminUserAttributes>

export const AdminUser = model('AdminUser', adminUserSchema)

export function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, BCRYPT_ROUNDS)
}

export function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash)
}

export function serializeAdmin(doc: AdminUserDocument) {
  return {
    id: doc._id.toString(),
    email: doc.email,
    name: doc.name,
    lastLoginAt: doc.lastLoginAt ? doc.lastLoginAt.toISOString() : null,
  }
}
