import type { Request, Response } from "express";
import { pool } from "../database/connection.js";

export async function getLanguages(_req: Request, res: Response): Promise<void> {
    try {
        const result = await pool.query(`
            SELECT id, code, name, native_name
            FROM languages
            WHERE is_active = TRUE
            ORDER BY name
        `);

        res.status(200).json(result.rows);
    } catch (error) {
        console.error("Failed to retrieve languages:", error);
        res.status(500).json({ message: "Failed to retrieve languages." });
    }
}