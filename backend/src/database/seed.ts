import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pool } from "./connection.js";

const SEEDS_DIRECTORY = resolve("backend", "src", "database", "seeds");

const SEED_FILES: readonly string[] = [
    "japanese/hiragana.sql",
    "japanese/katakana.sql",
    "japanese/radicals.sql",
    "japanese/decks.sql"
];

async function executeSeed(filename: string): Promise<void> {
    const filePath = resolve(SEEDS_DIRECTORY, filename);
    const sql = await readFile(filePath, "utf8");

    if (!sql.trim()) {
        throw new Error(`Seed file is empty: ${filename}`);
    }

    const client = await pool.connect();

    try {
        await client.query("BEGIN");
        await client.query(sql);
        await client.query("COMMIT");

        console.log(`Seed executed: ${filename}`);
    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }
}

async function seed(): Promise<void> {
    try {
        if (SEED_FILES.length === 0) {
            console.log("No seed files configured.");
            return;
        }

        for (const filename of SEED_FILES) {
            await executeSeed(filename);
        }

        console.log("All seeds executed successfully.");
    } catch (error) {
        console.error("Seed execution failed:", error);
        process.exitCode = 1;
    } finally {
        await pool.end();
    }
}

void seed();