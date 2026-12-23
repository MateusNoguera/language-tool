import { apiRequest } from "../../services/api.js";

export interface StudyQueueResult {
    card: {
        content_id: number;
        state: number;
        schedule_status: "new" | "learning" | "review";
        due_at: string | null;
    } | null;
    next_due_at: string | null;
    review_options: {
        rating: 1 | 2 | 3;
        interval_seconds: number;
    }[];
}

export function loadNextFlashcard(deckId: number): Promise<StudyQueueResult> {
    return apiRequest<StudyQueueResult>(`/users/me/decks/${deckId}/study/next`, { cache: "no-store" });
}
