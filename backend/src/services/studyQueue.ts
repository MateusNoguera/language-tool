import { pool } from "../database/connection.js";
import { StudyReviewError } from "./studyProgress.js";

export async function getNextFlashcard(userId: number, deckId: number) {
    const result = await pool.query(`
        WITH authorized_deck AS (
            SELECT d.id
            FROM user_decks AS ud
            INNER JOIN decks AS d ON d.id = ud.deck_id
            INNER JOIN languages AS l ON l.id = d.language_id
            WHERE ud.user_id = $1
                AND d.id = $2
                AND l.is_active = TRUE
                AND (d.owner_id IS NULL OR d.owner_id = $1)
        ),
        deck_cards AS (
            SELECT
                ci.id AS content_id,
                COALESCE(sc.state, 0) AS state,
                COALESCE(sc.schedule_status, 'new') AS schedule_status,
                sc.due_at
            FROM authorized_deck AS ad
            INNER JOIN deck_contents AS dc ON dc.deck_id = ad.id
            INNER JOIN content_items AS ci ON ci.id = dc.content_id
            LEFT JOIN user_study_cards AS sc
                ON sc.content_id = ci.id
                AND sc.user_id = $1
                AND sc.study_mode = 'flashcards'
            WHERE ci.is_active = TRUE
        ),
        next_card AS (
            SELECT *
            FROM deck_cards
            WHERE schedule_status IN ('new', 'learning', 'review')
                AND (due_at IS NULL OR due_at <= CURRENT_TIMESTAMP)
            ORDER BY
                CASE schedule_status
                    WHEN 'learning' THEN 0
                    WHEN 'review' THEN 1
                    ELSE 2
                END,
                due_at ASC NULLS LAST,
                RANDOM()
            LIMIT 1
        )
        SELECT
            nc.content_id,
            nc.state,
            nc.schedule_status,
            nc.due_at,
            (
                SELECT MIN(due_at)
                FROM deck_cards
                WHERE due_at > CURRENT_TIMESTAMP
                    AND schedule_status IN ('learning', 'review')
            ) AS next_due_at
        FROM authorized_deck AS ad
        LEFT JOIN next_card AS nc ON TRUE
    `, [userId, deckId]);

    if (result.rows.length === 0) {
        throw new StudyReviewError(404, "Study deck not found.");
    }

    const row = result.rows[0];

    return {
        card: row.content_id === null ? null : {
            content_id: row.content_id,
            state: row.state,
            schedule_status: row.schedule_status,
            due_at: row.due_at
        },
        next_due_at: row.next_due_at
    };
}