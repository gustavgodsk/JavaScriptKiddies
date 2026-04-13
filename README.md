# Useful commands

`drizzle-kit generate` (when you have made changes to the schema)

`drizzle-kit migrate` (run after `generate` to apply the schema changes to the database)

# Get started

Run `bun i` to install all dependencies.

Run `bun run dev --open` to start the local development server.

# Database

Run `docker compose up -d` to start the development database (will only work if docker is already running).

Run `docker compose down` to stop the database (this will not delete the data).

Run `docker compose down -v` to also clear the storage/cache (this will delete the data)

*When running the database the first time, do the following:*
1. Run `bunx drizzle-kit migrate` to add the schema to the database.
2. Inside `/scripts`, run `bun load_db.js seed.sql` to insert mock data into the database.

# Environment variables
Create a `.env` file and insert this to connect to the development database
```
DATABASE_URL="postgresql://myuser:mypassword@localhost:5433/mydatabase"
```

Add `ADMIN_PASSWORD=your_password` to use the admin dashboard
