/*
 *      Dumps data from provided database and writes it to output
 *      You need to pipe the output into a file
 *
 *      Example usage: `bun/node dump_db.js <database_url> > mynewseed.sql`
 *
 *      Use the sql file to seed a database
 */

import { execSync } from 'child_process';

// Grab the URL from the command line arguments
const dbUrl = process.argv[2];

if (!dbUrl) {
    // Using console.error so this doesn't end up in a piped file
    console.error('❌ Error: Please provide your Database URL.');
    console.error('Usage: node dump_seed.js "postgresql://..." > seed.sql');
    process.exit(1);
}

// Log status to stderr so it prints to the terminal, not the file
console.error('⏳ Fetching data... (This might take a moment)');

try {
    const command = `pg_dump "${dbUrl}" --data-only --inserts --column-inserts --schema=public`;

    // stdio: 'inherit' tells Node to pipe the raw pg_dump output directly to Node's stdout
    execSync(command, { stdio: 'inherit' });

    console.error('✅ Dump complete!');
} catch (error) {
    console.error('❌ Error: Failed to dump data. Ensure pg_dump is installed.');
    process.exit(1);
}
