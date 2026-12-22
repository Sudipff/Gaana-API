/**
 * @fileoverview Node.js server entry point for local development and production.
 * Starts the Hono application using @hono/node-server.
 * @module server
 */

import { serve } from '@hono/node-server'
import app from './index.js'
import { showBanner } from './utils/banner.js'

const port = parseInt(process.env.PORT || '3000', 10)

serve(
  {
    fetch: app.fetch,
    port,
    hostname: '0.0.0.0'
  },
  (info) => {
    showBanner(info.port)
  }
)
