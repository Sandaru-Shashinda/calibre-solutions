import mongoose from 'mongoose'
import { env } from '../config/env.js'

/**
 * Opens the MongoDB connection and waits for it to be usable.
 *
 * Awaiting here (rather than letting mongoose buffer commands) means the HTTP
 * server only starts listening once the database is actually reachable — a
 * boot with a wrong URI or a stopped `mongod` exits instead of accepting
 * requests that would hang until the buffer timeout.
 */
export async function connectToDatabase(): Promise<void> {
  // Reject writes against fields not declared in a schema.
  mongoose.set('strictQuery', true)

  mongoose.connection.on('error', (error) => {
    console.error('[mongo] connection error:', error)
  })

  mongoose.connection.on('disconnected', () => {
    console.warn('[mongo] disconnected — mongoose will retry automatically')
  })

  await mongoose.connect(env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10_000,
  })

  console.log(`[mongo] connected to ${mongoose.connection.name}`)
}

export async function disconnectFromDatabase(): Promise<void> {
  await mongoose.connection.close()
}
