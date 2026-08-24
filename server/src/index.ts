import { createApp } from './app.js'
import { env } from './config/env.js'
import { connectToDatabase, disconnectFromDatabase } from './db/connect.js'

async function main() {
  await connectToDatabase()

  const app = createApp()
  const server = app.listen(env.PORT, () => {
    console.log(`[api] listening on http://127.0.0.1:${env.PORT} (${env.NODE_ENV})`)
  })

  /**
   * `pm2 restart` and `pm2 reload` send SIGINT/SIGTERM. Draining in-flight
   * requests before closing Mongo means a deploy can't cut off a contact-form
   * submission halfway through its write.
   */
  const shutdown = (signal: string) => async () => {
    console.log(`[api] ${signal} received — shutting down`)

    server.close(async () => {
      await disconnectFromDatabase()
      process.exit(0)
    })

    // Don't let a hung keep-alive connection block the restart indefinitely.
    setTimeout(() => {
      console.error('[api] forced exit after 10s shutdown timeout')
      process.exit(1)
    }, 10_000).unref()
  }

  process.on('SIGTERM', shutdown('SIGTERM'))
  process.on('SIGINT', shutdown('SIGINT'))
}

main().catch((error) => {
  console.error('[api] failed to start:', error)
  process.exit(1)
})
