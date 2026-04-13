/*
 *      Seeds the docker database (inserts data from the provided sql file)
 *
 *      Example usage: `bun/node load_db.js seed.sql`
 */

import { execSync } from 'child_process';
import fs from 'fs';

// Grab the file path from the command line argument
const seedFile = process.argv[2];

if (!seedFile) {
    console.error('❌ Error: Please provide the path to your seed file.');
    console.error('Usage: node load_seed.js <path-to-file.sql>');
    process.exit(1);
}

// Ensure the file actually exists before trying to load it
if (!fs.existsSync(seedFile)) {
    console.error(`❌ Error: Could not find file at "${seedFile}"`);
    process.exit(1);
}

console.log(`⏳ Loading ${seedFile} into local Docker database...`);

try {
    // -T is required to pipe files into docker-compose
    // Ensure 'db', 'myuser', and 'mydatabase' match your docker-compose.yml
    const command = `docker compose exec -T db psql -U myuser -d mydatabase < "${seedFile}"`;

    // Execute the command
    execSync(command, { stdio: 'inherit' });

    console.log('✅ Seed data loaded successfully!');
} catch (error) {
    console.error('❌ Error: Failed to load seed data.');
    console.error('Make sure your Docker container is running (docker compose up -d).');
    process.exit(1);
}
