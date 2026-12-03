import { segmentDistanceSquared, type Point, type Stroke } from "./canvasGeometry.js";

export function findTouchedStrokes(strokes: readonly Stroke[], start: Point, end: Point, eraserRadius: number, strokeWidth: number): number[] {
    const touched: number[] = [];
    const collisionRadius = eraserRadius + strokeWidth / 2;
    const collisionDistanceSquared = collisionRadius ** 2;

    strokes.forEach((stroke, index) => {
        if (stroke.length === 0) return;

        for (let i = 0; i < stroke.length; i++) {
            const a = stroke[i];
            const b = stroke[i + 1] ?? a;

            if (segmentDistanceSquared(start, end, a, b) <= collisionDistanceSquared) {
                touched.push(index);
                break;
            }
        }
    });

    return touched;
}