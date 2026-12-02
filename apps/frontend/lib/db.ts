import { neon } from '@neondatabase/serverless'
import { drizzle } from 'drizzle-orm/neon-http'
import * as schema from './schema'

const connectionString = process.env.DATABASE_URL || ''

// Use Neon's stateless HTTP driver so queries work over fetch() in Cloudflare Workers
// without sharing TCP sockets across isolate request contexts.
const sql = neon(connectionString)

export const db = drizzle(sql, { schema })
