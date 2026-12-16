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

export async function getUserDecks(req: Request, res: Response): Promise<void> {
    if (!req.userId) {
        res.status(401).json({ message: "Authentication required." });
        return;
    }

    try {
        const result = await pool.query(`
            SELECT
                d.id,
                d.name,
                d.description,
                d.language_id,
                l.code AS language_code,
                ud.added_at,
                COUNT(ci.id)::INTEGER AS total_contents
            FROM user_decks AS ud
            INNER JOIN decks AS d ON d.id = ud.deck_id
            INNER JOIN languages AS l ON l.id = d.language_id
            LEFT JOIN deck_contents AS dc ON dc.deck_id = d.id
            LEFT JOIN content_items AS ci ON ci.id = dc.content_id AND ci.is_active = TRUE
            WHERE ud.user_id = $1
                AND l.is_active = TRUE
                AND (d.owner_id IS NULL OR d.owner_id = $1)
            GROUP BY d.id, l.code, ud.added_at
            ORDER BY ud.added_at, d.id
        `, [req.userId]);

        res.status(200).json(result.rows);
    } catch (error) {
        console.error("Failed to retrieve user decks:", error);
        res.status(500).json({ message: "Failed to retrieve user decks." });
    }
}