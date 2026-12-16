import type { Request, Response } from "express";
import { pool } from "../database/connection.js";

export async function getCurrentUser(req: Request, res: Response): Promise<void> {
    if (!req.userId) {
        res.status(401).json({ message: "Authentication required." });
        return;
    }

    try {
        const result = await pool.query(`
            SELECT id, name, email, is_active, created_at
            FROM users
            WHERE id = $1 AND is_active = TRUE
        `, [req.userId]);

        if (result.rows.length === 0) {
            res.status(401).json({ message: "User unavailable." });
            return;
        }

        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error("Failed to retrieve current user:", error);
        res.status(500).json({ message: "Failed to retrieve current user." });
    }
}