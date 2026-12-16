import type { Request, Response } from "express";
import { pool } from "../database/connection.js";

export async function getDecks(_req: Request, res: Response): Promise<void> {
    try {
        const result = await pool.query(`
            SELECT
                d.id,
                d.name,
                d.description,
                d.language_id,
                l.code AS language_code,
                COUNT(ci.id)::INTEGER AS total_contents
            FROM decks AS d
            INNER JOIN languages AS l ON l.id = d.language_id
            LEFT JOIN deck_contents AS dc ON dc.deck_id = d.id
            LEFT JOIN content_items AS ci ON ci.id = dc.content_id AND ci.is_active = TRUE
            WHERE d.owner_id IS NULL
                AND l.is_active = TRUE
            GROUP BY d.id, l.code
            ORDER BY d.id
        `);

        res.status(200).json(result.rows);
    } catch (error) {
        console.error("Failed to retrieve decks:", error);
        res.status(500).json({ message: "Failed to retrieve decks." });
    }
}

export async function getDeckContents(req: Request, res: Response): Promise<void> {
    const rawId = req.params.id;

    if (typeof rawId !== "string" || !/^\d+$/.test(rawId)) {
        res.status(400).json({ message: "Invalid deck ID." });
        return;
    }

    const deckId = Number(rawId);

    if (!Number.isInteger(deckId) || deckId <= 0 || deckId > 2147483647) {
        res.status(400).json({ message: "Invalid deck ID." });
        return;
    }

    try {
        const deckResult = await pool.query(`
            SELECT d.id
            FROM decks AS d
            INNER JOIN languages AS l ON l.id = d.language_id
            WHERE d.id = $1
                AND d.owner_id IS NULL
                AND l.is_active = TRUE
        `, [deckId]);

        if (deckResult.rows.length === 0) {
            res.status(404).json({ message: "Deck not found." });
            return;
        }

        const result = await pool.query(`
            SELECT
                ci.id,
                ci.text,
                ct.code AS content_type,
                l.code AS language_code,
                dc.sort_order,
                CASE ct.code
                    WHEN 'kana' THEN jsonb_build_object(
                        'script', k.script,
                        'category', k.category,
                        'romaji', k.romaji,
                        'stroke_count', k.stroke_count
                    )
                    WHEN 'radical' THEN jsonb_build_object(
                        'name', r.name,
                        'kangxi_number', r.kangxi_number,
                        'stroke_count', r.stroke_count,
                        'notes', jsonb_build_object(
                            'pt-BR', r.notes_pt,
                            'en', r.notes_en
                        )
                    )
                    ELSE '{}'::JSONB
                END AS details,
                COALESCE((
                    SELECT jsonb_object_agg(m.language_code, m.meanings)
                    FROM (
                        SELECT
                            ml.code AS language_code,
                            jsonb_agg(cm.meaning ORDER BY cm.sort_order) AS meanings
                        FROM content_meanings AS cm
                        INNER JOIN languages AS ml ON ml.id = cm.language_id
                        WHERE cm.content_id = ci.id
                        GROUP BY ml.code
                    ) AS m
                ), '{}'::JSONB) AS meanings
            FROM deck_contents AS dc
            INNER JOIN decks AS d ON d.id = dc.deck_id
            INNER JOIN content_items AS ci ON ci.id = dc.content_id
            INNER JOIN content_types AS ct ON ct.id = ci.content_type_id
            INNER JOIN languages AS l ON l.id = ci.language_id
            LEFT JOIN kana AS k ON k.content_id = ci.id
            LEFT JOIN radicals AS r ON r.content_id = ci.id
            WHERE dc.deck_id = $1
                AND d.owner_id IS NULL
                AND ci.is_active = TRUE
                AND l.is_active = TRUE
            ORDER BY dc.sort_order, ci.id
        `, [deckId]);

        res.status(200).json(result.rows);
    } catch (error) {
        console.error("Failed to retrieve deck contents:", error);
        res.status(500).json({ message: "Failed to retrieve deck contents." });
    }
}