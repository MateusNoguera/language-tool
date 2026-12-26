import { Rating } from "ts-fsrs";
import { pool } from "../database/connection.js";
import { studyCardColumns, StudyReviewError } from "./studyProgress.js";
import { createStudyCard, previewStudyCard, type StudyCard } from "./studyScheduler.js";

type QueueRow = {
    content_id: number | null;
    next_due_at: Date | null;
} & (StudyCard | { cardId: null });

export async function getNextFlashcard(userId: number, deckId: number) {
    const result = await pool.query<QueueRow>(`
        WITH authorized_deck AS (
            SELECT d.id, ud.new_cards_per_day
            FROM user_decks AS ud
            INNER JOIN users AS u ON u.id = ud.user_id AND u.is_active = TRUE
            INNER JOIN decks AS d ON d.id = ud.deck_id
            INNER JOIN languages AS l ON l.id = d.language_id
            WHERE ud.user_id = $1
                AND d.id = $2
                AND l.is_active = TRUE
                AND (d.owner_id IS NULL OR d.owner_id = $1)
        ),
        study_day AS (
            SELECT (CURRENT_TIMESTAMP AT TIME ZONE 'America/Sao_Paulo')::date AS today
        ),
        daily_usage AS (
            SELECT COUNT(DISTINCT sr.card_id) AS studied
            FROM user_study_reviews AS sr
            INNER JOIN user_study_cards AS sc ON sc.id = sr.card_id
            CROSS JOIN study_day AS sd
            WHERE sc.user_id = $1
                AND sr.deck_id = $2
                AND sc.study_mode = 'flashcards'
                AND sr.schedule_status = 'new'
                AND sr.review_time >= (sd.today::timestamp AT TIME ZONE 'America/Sao_Paulo')
                AND sr.review_time < ((sd.today + 1)::timestamp AT TIME ZONE 'America/Sao_Paulo')
        ),
        deck_cards AS (
            SELECT ci.id AS content_id, ${studyCardColumns}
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
            WHERE ("dueAt" IS NULL OR "dueAt" <= CURRENT_TIMESTAMP)
                AND (
                    "scheduleStatus" IN ('learning', 'review')
                    OR (
                        ("cardId" IS NULL OR "scheduleStatus" = 'new')
                        AND (SELECT studied FROM daily_usage) < (SELECT new_cards_per_day FROM authorized_deck)
                    )
                )
            ORDER BY
                CASE "scheduleStatus"
                    WHEN 'learning' THEN 0
                    WHEN 'review' THEN 1
                    ELSE 2
                END,
                "dueAt" ASC NULLS LAST,
                RANDOM()
            LIMIT 1
        )
        SELECT
            nc.*,
            (
                SELECT MIN("dueAt")
                FROM deck_cards
                WHERE "dueAt" > CURRENT_TIMESTAMP
                    AND "scheduleStatus" IN ('learning', 'review')
            ) AS next_due_at
        FROM authorized_deck AS ad
        LEFT JOIN next_card AS nc ON TRUE
    `, [userId, deckId]);

    if (result.rows.length === 0) {
        throw new StudyReviewError(404, "Study deck not found.");
    }

    const { content_id, next_due_at, ...progress } = result.rows[0];

    if (content_id === null) {
        return { card: null, next_due_at, review_options: [] };
    }

    const now = new Date();
    const card = progress.cardId === null ? await createStudyCard(now) : progress;
    const preview = await previewStudyCard(card, now);

    return {
        card: {
            content_id,
            state: card.state,
            schedule_status: card.scheduleStatus,
            due_at: progress.cardId === null ? null : card.dueAt
        },
        next_due_at,
        review_options: preview
            .filter(({ grade }) => grade !== Rating.Easy)
            .map(({ grade, card: outcome }) => ({
                rating: grade,
                interval_seconds: Math.round((outcome.dueAt.getTime() - now.getTime()) / 1000)
            }))
    };
}
