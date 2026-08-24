/**
 * PM2 process definition. Run from the `server/` directory:
 *
 *   pm2 start ecosystem.config.cjs --env production
 *   pm2 save && pm2 startup     # survive a VPS reboot
 *
 * `.cjs` rather than `.js` because server/package.json sets "type": "module"
 * and PM2 loads this file with require().
 */
module.exports = {
  apps: [
    {
      name: 'calibre-api',
      script: 'dist/index.js',
      cwd: __dirname,

      // A single instance keeps things predictable on a small VPS. To use more
      // cores later, switch to instances: 'max' + exec_mode: 'cluster' — the
      // API holds no in-process state, so it clusters without changes.
      instances: 1,
      exec_mode: 'fork',

      env_production: {
        NODE_ENV: 'production',
      },

      // Restart on crash, but stop flapping if the DB is down and every boot
      // fails: give up after 10 rapid restarts.
      autorestart: true,
      max_restarts: 10,
      min_uptime: '20s',
      restart_delay: 2000,

      // Recycle if a leak ever pushes the process past this on a small box.
      max_memory_restart: '400M',

      error_file: 'logs/error.log',
      out_file: 'logs/out.log',
      merge_logs: true,
      time: true,

      // Give in-flight requests time to drain — index.ts handles SIGINT.
      kill_timeout: 12000,
    },
  ],
}
