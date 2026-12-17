import { DefaultScheduler } from "ts-fsrs";

const scheduler = DefaultScheduler({
    version: "FSRS-7",
    desiredRetention: 0.9,
    enableShortTerm: true,
    learningSteps: ["1m", "10m"],
    relearningSteps: ["10m"],
    allowModelOverride: false,
    enableFuzz: false
});

type ReviewInput = Parameters<Awaited<typeof scheduler>["review"]>[0];

export type StudyCard = ReviewInput["card"];
export type StudyRating = ReviewInput["grade"];

export async function createStudyCard(now = new Date()) {
    return (await scheduler).newCard({ now });
}

export async function previewStudyCard(card: StudyCard, now = new Date()) {
    return Array.from((await scheduler).preview({ card, now }));
}

export async function reviewStudyCard(card: StudyCard, rating: StudyRating, now = new Date()) {
    return (await scheduler).review({ card, grade: rating, now });
}