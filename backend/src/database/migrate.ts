import { pool } from "./connection.js";
import { readdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";

const MIGRATIONS_DIRECTORY = resolve("backend", "src", "database", "migrations");

async function initializeMigrations(): Promise<void> {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS schema_migrations (
            id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
            filename TEXT NOT NULL UNIQUE,
            applied_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
    `);
}

async function getMigrationFiles(): Promise<string[]> {
    const entries = await readdir(MIGRATIONS_DIRECTORY, { withFileTypes: true });

    return entries
        .filter(entry => entry.isFile() && entry.name.endsWith(".sql"))
        .map(entry => entry.name)
        .sort();
}

async function getAppliedMigrations(): Promise<Set<string>> {
    const result = await pool.query<{ filename: string }>(
        "SELECT filename FROM schema_migrations"
    );

    return new Set(result.rows.map(row => row.filename));
}

async function getPendingMigrations(): Promise<string[]> {
    const files = await getMigrationFiles();
    const appliedMigrations = await getAppliedMigrations();

    return files.filter(filename => !appliedMigrations.has(filename));
}

async function executeMigration(filename: string): Promise<void> {
    const filePath = resolve(MIGRATIONS_DIRECTORY, filename);
    const sql = await readFile(filePath, "utf8");

    if (!sql.trim()) {
        throw new Error(`Migration file is empty: ${filename}`);
    }

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        await client.query(sql);

        await client.query(
            "INSERT INTO schema_migrations (filename) VALUES ($1)",
            [filename]
        );

        await client.query("COMMIT");

        console.log(`Migration applied: ${filename}`);
    } catch (error) {
        await client.query("ROLLBACK");

        throw error;
    } finally {
        client.release();
    }
}

async function migrate(): Promise<void> {
    try {
        await initializeMigrations();

        const pendingMigrations = await getPendingMigrations();

        if (pendingMigrations.length === 0) {
            console.log("No pending migrations.");
            return;
        }

        console.log(`Pending migrations: ${pendingMigrations.length}`);

        for (const filename of pendingMigrations) {
            await executeMigration(filename);
        }

        console.log("All pending migrations applied successfully.");
    } catch (error) {
        console.error("Migration failed:", error);
        process.exitCode = 1;
    } finally {
        await pool.end();
    }
}

void migrate();