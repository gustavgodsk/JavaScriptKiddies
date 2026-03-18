import postgres from 'postgres';
import { DATABASE_URL } from '$env/static/private';
import { drizzle } from 'drizzle-orm/postgres-js';
import * as schema from './schema';

// The postgres.js driver handles pooling natively. 
const client = postgres(DATABASE_URL, {
    max: 20,
    idle_timeout: 30
});

export const db = drizzle(client, { schema });
