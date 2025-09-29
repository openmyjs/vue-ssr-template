import type { Express } from 'express'

import { development } from './lib/development'

import { production } from './lib/production'

export async function createServer(app: Express) {
  // Constants
  const isProduction = process.env.NODE_ENV === 'production'

  isProduction ? await production(app) : await development(app)
}
