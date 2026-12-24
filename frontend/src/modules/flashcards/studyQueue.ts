import { apiRequest } from "../../services/api.js";
export type StudyRating = 1 | 2 | 3;

export interface StudyQueueResult {
    card: {
        content_id: number;
        state: number;
        schedule_status: "new" | "learning" | "review";
        due_at: string | null;
    } | null;
    next_due_at: string | null;
    review_options: {
        rating: StudyRating;
        interval_seconds: number;
    }[];
}

export function loadNextFlashcard(deckId: number): Promise<StudyQueueResult> {
    return apiRequest<StudyQueueResult>(`/users/me/decks/${deckId}/study/next`, { cache: "no-store" });
}

export async function submitFlashcardReview(deckId: number, contentId: number, rating: StudyRating): Promise<void> {
    await apiRequest(`/users/me/decks/${deckId}/reviews`, {
        method: "POST",
        body: JSON.stringify({ content_id: contentId, rating })
    });
}