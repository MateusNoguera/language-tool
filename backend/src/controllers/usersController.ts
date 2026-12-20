import type { Request, Response } from "express";
import { pool } from "../database/connection.js";
import { recordFlashcardReview, StudyReviewError } from "../services/studyProgress.js";
import { getNextFlashcard } from "../services/studyQueue.js";

function parseDeckId(rawId: unknown): number | null {
    if (typeof rawId !== "string" || !/^\d+$/.test(rawId)) return null;

    const deckId = Number(rawId);

    if (!Number.isInteger(deckId) || deckId <= 0 || deckId > 2147483647) return null;

    return deckId;
}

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

export async function addUserDeck(req: Request, res: Response): Promise<void> {
    if (!req.userId) {
        res.status(401).json({ message: "Authentication required." });
        return;
    }

    const deckId = parseDeckId(req.params.id);

    if (deckId === null) {
        res.status(400).json({ message: "Invalid deck ID." });
        return;
    }

    try {
        const deckResult = await pool.query(`
            SELECT d.id
            FROM decks AS d
            INNER JOIN languages AS l ON l.id = d.language_id
            WHERE d.id = $1
                AND l.is_active = TRUE
                AND (d.owner_id IS NULL OR d.owner_id = $2)
        `, [deckId, req.userId]);

        if (deckResult.rows.length === 0) {
            res.status(404).json({ message: "Deck not found." });
            return;
        }

        const result = await pool.query(`
            INSERT INTO user_decks (user_id, deck_id)
            VALUES ($1, $2)
            ON CONFLICT (user_id, deck_id) DO NOTHING
            RETURNING deck_id
        `, [req.userId, deckId]);

        res.status(result.rows.length > 0 ? 201 : 200).json({ deck_id: deckId });
    } catch (error) {
        console.error("Failed to add user deck:", error);
        res.status(500).json({ message: "Failed to add user deck." });
    }
}

export async function removeUserDeck(req: Request, res: Response): Promise<void> {
    if (!req.userId) {
        res.status(401).json({ message: "Authentication required." });
        return;
    }

    const deckId = parseDeckId(req.params.id);

    if (deckId === null) {
        res.status(400).json({ message: "Invalid deck ID." });
        return;
    }

    try {
        await pool.query(`
            DELETE FROM user_decks
            WHERE user_id = $1 AND deck_id = $2
        `, [req.userId, deckId]);

        res.status(204).send();
    } catch (error) {
        console.error("Failed to remove user deck:", error);
        res.status(500).json({ message: "Failed to remove user deck." });
    }
}

export async function reviewUserDeckContent(req: Request, res: Response): Promise<void> {
    if (!req.userId) {
        res.status(401).json({ message: "Authentication required." });
        return;
    }

    const deckId = parseDeckId(req.params.id);
    const contentId = typeof req.body?.content_id === "number"
        ? parseDeckId(String(req.body.content_id)) : null;

    const rating = req.body?.rating;

    if (deckId === null || contentId === null) {
        res.status(400).json({ message: "Invalid deck or content ID." });
        return;
    }

    if (rating !== 1 && rating !== 2 && rating !== 3 && rating !== 4) {
        res.status(400).json({ message: "Invalid rating." });
        return;
    }

    try {
        const result = await recordFlashcardReview(req.userId, deckId, contentId, rating);

        res.status(200).json(result);
    } catch (error) {
        if (error instanceof StudyReviewError) {
            res.status(error.status).json({ message: error.message });
            return;
        }

        console.error("Failed to review study content:", error);
        res.status(500).json({ message: "Failed to review study content." });
    }
}

export async function getNextUserDeckContent(req: Request, res: Response): Promise<void> {
    if (!req.userId) {
        res.status(401).json({ message: "Authentication required." });
        return;
    }

    const deckId = parseDeckId(req.params.id);

    if (deckId === null) {
        res.status(400).json({ message: "Invalid deck ID." });
        return;
    }

    try {
        const result = await getNextFlashcard(req.userId, deckId);

        res.status(200).json(result);
    } catch (error) {
        if (error instanceof StudyReviewError) {
            res.status(error.status).json({ message: error.message });
            return;
        }

        console.error("Failed to retrieve next study content:", error);
        res.status(500).json({ message: "Failed to retrieve next study content." });
    }
}