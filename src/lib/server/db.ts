import { Pool } from 'pg';
import { DB_URL } from '$env/static/private';

export const pool = new Pool({
    connectionString: DB_URL,
    max: 20, // maximum number of clients in the pool
    idleTimeoutMillis: 30000 // how long a client is allowed to remain idle before being closed
});
