import type { Stroke } from "./canvasGeometry.js";

export class CanvasHistory {
    private readonly history: Stroke[][] = [];
    private readonly redoHistory: Stroke[][] = [];

    private cloneStrokes(strokes: readonly Stroke[]): Stroke[] {
        return strokes.map(stroke => stroke.map(point => ({ ...point })));
    }

    get canUndo(): boolean {
        return this.history.length > 0;
    }

    get canRedo(): boolean {
        return this.redoHistory.length > 0;
    }

    save(strokes: readonly Stroke[]): void {
        this.history.push(this.cloneStrokes(strokes));
        this.redoHistory.length = 0;
    }

    undo(strokes: readonly Stroke[]): Stroke[] | null {
        const previousState = this.history.pop();

        if (!previousState) return null;

        this.redoHistory.push(this.cloneStrokes(strokes));

        return previousState;
    }

    redo(strokes: readonly Stroke[]): Stroke[] | null {
        const nextState = this.redoHistory.pop();

        if (!nextState) return null;

        this.history.push(this.cloneStrokes(strokes));

        return nextState;
    }
}