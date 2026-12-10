import { Pool } from "pg";

function getRequiredEnv(name: string): string {
    const value = process.env[name];

    if (!value || !value.trim()) {
        throw new Error(`Missing environment variable: ${name}`);
    }

    return value;
}

const port = Number(getRequiredEnv("DB_PORT"));

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("Invalid database port");
}

export const pool = new Pool({
    host: getRequiredEnv("DB_HOST"),
    port,
    database: getRequiredEnv("DB_NAME"),
    user: getRequiredEnv("DB_USER"),
    password: getRequiredEnv("DB_PASSWORD"),
    connectionTimeoutMillis: 5000
});

pool.on("error", (error: Error) => {
    console.error("Unexpected PostgreSQL connection error:", error.message);
});