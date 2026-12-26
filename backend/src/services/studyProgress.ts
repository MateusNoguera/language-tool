import { pool } from "../database/connection.js";
import { createStudyCard, reviewStudyCard, type StudyCard, type StudyRating } from "./studyScheduler.js";

export const studyCardColumns = `
    sc.id AS "cardId",
    sc.stability,
    sc.stability_fast AS "stabilityFast",
    sc.difficulty,
    sc.due_at AS "dueAt",
    sc.last_review_at AS "lastReviewAt",
    sc.state,
    sc.schedule_status AS "scheduleStatus",
    sc.reps,
    sc.lapses,
    sc.scheduled_days AS "scheduledDays",
    sc.learning_step AS "learningStep"
`;

export const dailyUsageCtes = `
    study_day AS (
        SELECT ($3::timestamptz AT TIME ZONE 'America/Sao_Paulo')::date AS today
    ),
    daily_usage AS (
        SELECT COUNT(DISTINCT sr.card_id)::integer AS studied
        FROM user_study_reviews AS sr
        INNER JOIN user_study_cards AS sc ON sc.id = sr.card_id
        CROSS JOIN study_day AS sd
        WHERE sc.user_id = $1
            AND sr.deck_id = $2
            AND sc.study_mode = 'flashcards'
            AND sr.schedule_status = 'new'
            AND sr.review_time >= (sd.today::timestamp AT TIME ZONE 'America/Sao_Paulo')
            AND sr.review_time < ((sd.today + 1)::timestamp AT TIME ZONE 'America/Sao_Paulo')
    )
`;

export class StudyReviewError extends Error {
    constructor(public readonly status: number, message: string) {
        super(message);
        this.name = "StudyReviewError";
    }
}

export async function recordFlashcardReview(userId: number, deckId: number, contentId: number, rating: StudyRating) {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const accessResult = await client.query<{ new_cards_per_day: number }>(`
            SELECT ud.new_cards_per_day
            FROM users AS u
            INNER JOIN user_decks AS ud ON ud.user_id = u.id
            INNER JOIN decks AS d ON d.id = ud.deck_id
            INNER JOIN deck_contents AS dc ON dc.deck_id = d.id
            INNER JOIN content_items AS ci ON ci.id = dc.content_id
            INNER JOIN languages AS l ON l.id = d.language_id
            WHERE u.id = $1
                AND d.id = $2
                AND ci.id = $3
                AND u.is_active = TRUE
                AND ci.is_active = TRUE
                AND l.is_active = TRUE
                AND (d.owner_id IS NULL OR d.owner_id = $1)
            FOR UPDATE OF u
            FOR SHARE OF ud, dc
        `, [userId, deckId, contentId]);

        if (accessResult.rows.length === 0) {
            throw new StudyReviewError(404, "Study content not found.");
        }

        const progressResult = await client.query<StudyCard>(`
            SELECT ${studyCardColumns}
            FROM user_study_cards AS sc
            WHERE user_id = $1
                AND content_id = $2
                AND study_mode = 'flashcards'
        `, [userId, contentId]);

        const now = new Date();
        const previousCard = progressResult.rows[0] ?? await createStudyCard(now);

        if (previousCard.dueAt.getTime() > now.getTime()) {
            throw new StudyReviewError(409, "Card is not due for review.");
        }

        if (previousCard.scheduleStatus === "new") {
            const usage = await client.query<{ studied: number }>(`
                WITH ${dailyUsageCtes}
                SELECT studied FROM daily_usage
            `, [userId, deckId, now]);

            if (usage.rows[0].studied >= accessResult.rows[0].new_cards_per_day) {
                throw new StudyReviewError(409, "Daily new card limit reached.");
            }
        }
        
        const { card, revlog } = await reviewStudyCard(previousCard, rating, now);

        await client.query(`
            INSERT INTO user_study_cards (
                id, user_id, content_id, study_mode, fsrs_model,
                stability, stability_fast, difficulty, due_at,
                last_review_at, state, schedule_status, reps, lapses,
                scheduled_days, learning_step
            )
            VALUES (
                $1, $2, $3, 'flashcards', 7,
                $4, $5, $6, $7,
                $8, $9, $10, $11, $12,
                $13, $14
            )
            ON CONFLICT (user_id, content_id, study_mode)
            DO UPDATE SET
                stability = EXCLUDED.stability,
                stability_fast = EXCLUDED.stability_fast,
                difficulty = EXCLUDED.difficulty,
                due_at = EXCLUDED.due_at,
                last_review_at = EXCLUDED.last_review_at,
                state = EXCLUDED.state,
                schedule_status = EXCLUDED.schedule_status,
                reps = EXCLUDED.reps,
                lapses = EXCLUDED.lapses,
                scheduled_days = EXCLUDED.scheduled_days,
                learning_step = EXCLUDED.learning_step,
                updated_at = CURRENT_TIMESTAMP
        `, [
            card.cardId, userId, contentId,
            card.stability, card.stabilityFast, card.difficulty, card.dueAt,
            card.lastReviewAt, card.state, card.scheduleStatus, card.reps,
            card.lapses, card.scheduledDays, card.learningStep ?? 0
        ]);

        await client.query(`
            INSERT INTO user_study_reviews (
                card_id, deck_id, fsrs_model, rating, review_time,
                stability, stability_fast, difficulty, due_at,
                last_review_at, state, schedule_status, scheduled_days, learning_step
            )
            VALUES (
                $1, $2, 7, $3, $4,
                $5, $6, $7, $8,
                $9, $10, $11, $12, $13
            )
        `, [
            card.cardId, deckId, revlog.rating, revlog.reviewTime,
            revlog.stability, revlog.stabilityFast, revlog.difficulty,
            revlog.dueAt, revlog.lastReviewAt, revlog.state,
            revlog.scheduleStatus, revlog.scheduledDays, revlog.learningStep ?? 0
        ]);

        await client.query("COMMIT");

        return { card, revlog };
    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }
}
