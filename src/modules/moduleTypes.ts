export const MODULE_IDS = [
    "kanji-writing",
    "flashcards",
    "reading",
    "listening",
    "speaking"
] as const;

export type ModuleId = typeof MODULE_IDS[number];

export function isModuleId(value: string): value is ModuleId {
    return MODULE_IDS.some(moduleId => moduleId === value);
}

export type ModuleLifecycle = {
    onActivate?: () => void;
    onDeactivate?: () => void;
};