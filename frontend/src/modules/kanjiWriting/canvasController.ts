import type { Point, Stroke } from "./canvasGeometry.js";
import { CanvasHistory } from "./canvasHistory.js";
import { CanvasRenderer } from "./canvasRenderer.js";
import { findTouchedStrokes } from "./canvasEraser.js";

export type CanvasTool = "draw" | "erase";

export class CanvasController {
    private readonly strokes: Stroke[] = [];

    private isDrawing = false;
    private isErasing = false;
    private activeTool: CanvasTool = "draw";
    private activePointerId: number | null = null;
    private lastEraserPoint: Point | null = null;
    private hasErasedInGesture = false;

    private readonly history = new CanvasHistory();
    private readonly renderer: CanvasRenderer | null;
    private resizeObserver: ResizeObserver | null = null;

    constructor(
        private readonly canvas: HTMLCanvasElement | null,
        private readonly canvasSize: number,
        private readonly strokeWidth: number,
        private readonly eraserCursor: HTMLElement | null,
        private readonly eraserRadius: number,
        private readonly onStateChange: () => void
    ) {
        this.renderer = canvas ? new CanvasRenderer(canvas, canvasSize, strokeWidth) : null;
    }

    initializeEvents(): void {
        if (!this.canvas) return;

        this.canvas.addEventListener("pointerdown", event => this.startDrawing(event));
        this.canvas.addEventListener("pointermove", event => this.continueDrawing(event));
        this.canvas.addEventListener("pointerup", event => this.stopDrawing(event));
        this.canvas.addEventListener("pointercancel", event => this.stopDrawing(event));
        this.canvas.addEventListener("lostpointercapture", event => this.stopDrawing(event));
        this.canvas.addEventListener("pointerenter", event => this.updateEraserCursor(event));
        this.canvas.addEventListener("pointermove", event => this.updateEraserCursor(event));
        this.canvas.addEventListener("pointerleave", () => this.hideEraserCursor());
    }

    initializeResizeObserver(): void {
        if (!this.canvas || this.resizeObserver) return;

        this.resize();

        this.resizeObserver = new ResizeObserver(() => {
            this.resize();
        });

        this.resizeObserver.observe(this.canvas);
    }

    get canUndo(): boolean {
        return this.history.canUndo;
    }

    get isInteracting(): boolean {
        return this.isDrawing || this.isErasing;
    }

    get currentTool(): CanvasTool {
        return this.activeTool;
    }

    setTool(tool: CanvasTool): boolean {
        if (this.isInteracting) return false;

        this.activeTool = tool;
        this.hideEraserCursor();

        return true;
    }

    get canRedo(): boolean {
        return this.history.canRedo;
    }

    private saveHistory(): void {
        this.history.save(this.strokes);
    }

    private restoreStrokes(strokes: Stroke[]): void {
        this.strokes.length = 0;
        this.strokes.push(...strokes);
        this.draw();
    }

    undo(): void {
        const previousState = this.history.undo(this.strokes);
        if (!previousState) return;

        this.restoreStrokes(previousState);
    }

    redo(): void {
        const nextState = this.history.redo(this.strokes);
        if (!nextState) return;

        this.restoreStrokes(nextState);
    }

    clear(): void {
        if (this.strokes.length === 0) return;

        this.saveHistory();
        this.strokes.length = 0;
        this.draw();
    }

    get strokeCount(): number {
        return this.strokes.length;
    }

    private getCanvasPoint(event: PointerEvent): Point | null {
        if (!this.canvas) return null;

        const rect = this.canvas.getBoundingClientRect();

        if (rect.width === 0 || rect.height === 0) return null;

        const x = (event.clientX - rect.left) * (this.canvasSize / rect.width);
        const y = (event.clientY - rect.top) * (this.canvasSize / rect.height);

        return {
            x: Math.max(0, Math.min(this.canvasSize, x)),
            y: Math.max(0, Math.min(this.canvasSize, y))
        };
    }

    private updateEraserCursor(event: PointerEvent): void {
        if (!this.eraserCursor || this.activeTool !== "erase") return;

        const point = this.getCanvasPoint(event);
        if (!point) return;

        this.eraserCursor.style.left = `${(point.x / this.canvasSize) * 100}%`;
        this.eraserCursor.style.top = `${(point.y / this.canvasSize) * 100}%`;
        this.eraserCursor.hidden = false;
    }

    private hideEraserCursor(): void {
        if (this.eraserCursor) this.eraserCursor.hidden = true;
    }

    private startStroke(point: Point): void {
        this.strokes.push([{ ...point }]);
        this.draw();
    }

    private appendPoint(point: Point): void {
        const currentStroke = this.strokes[this.strokes.length - 1];
        if (!currentStroke) return;

        currentStroke.push({ ...point });
        this.draw();
    }

    private getTouchedStrokes(start: Point, end: Point, eraserRadius: number, strokeWidth: number): number[] {
        return findTouchedStrokes(this.strokes, start, end, eraserRadius, strokeWidth);
    }

    private removeStrokes(indices: readonly number[]): void {
        const sortedIndices = [...new Set(indices)].sort((a, b) => b - a);

        sortedIndices.forEach(index => {
            if (index >= 0 && index < this.strokes.length && Number.isInteger(index)) {
                this.strokes.splice(index, 1);
            }
        });

        this.draw();
    }

    getStrokesSnapshot(): Stroke[] {
        return this.strokes.map(stroke => stroke.map(point => ({ ...point })));
    }

    private checkEraserCollision(point: Point): void {
        const previousPoint = this.lastEraserPoint ?? point;
        const touched = this.getTouchedStrokes(previousPoint, point, this.eraserRadius, this.strokeWidth);

        if (touched.length > 0) {
            if (!this.hasErasedInGesture) {
                this.saveHistory();
                this.hasErasedInGesture = true;
            }

            this.removeStrokes(touched);
            this.onStateChange();
        }

        this.lastEraserPoint = point;
    }

    private startErasing(event: PointerEvent): void {
        if (!this.canvas || event.button !== 0 || this.activePointerId !== null) return;

        const point = this.getCanvasPoint(event);
        if (!point) return;

        this.isErasing = true;
        this.activePointerId = event.pointerId;
        this.hasErasedInGesture = false;
        this.lastEraserPoint = point;

        this.canvas.setPointerCapture(event.pointerId);
        this.onStateChange();
        this.checkEraserCollision(point);
    }

    private continueErasing(event: PointerEvent): void {
        if (event.pointerId !== this.activePointerId || !this.isErasing) return;

        const point = this.getCanvasPoint(event);
        if (!point) return;

        this.checkEraserCollision(point);
    }

    private stopErasing(): void {
        this.isErasing = false;
        this.hasErasedInGesture = false;
        this.lastEraserPoint = null;
        this.onStateChange();
    }

    private startDrawing(event: PointerEvent): void {
        if (this.activePointerId !== null) return;

        if (this.activeTool === "erase") {
            this.startErasing(event);
            return;
        }

        if (!this.canvas || event.button !== 0) return;

        const point = this.getCanvasPoint(event);
        if (!point) return;

        this.saveHistory();
        this.isDrawing = true;
        this.activePointerId = event.pointerId;

        this.startStroke(point);
        this.canvas.setPointerCapture(event.pointerId);
        this.onStateChange();
    }

    private continueDrawing(event: PointerEvent): void {
        if (event.pointerId !== this.activePointerId) return;

        if (this.activeTool === "erase") {
            this.continueErasing(event);
            return;
        }

        if (!this.isDrawing) return;

        const point = this.getCanvasPoint(event);
        if (!point) return;

        this.appendPoint(point);
    }

    private stopDrawing(event: PointerEvent): void {
        if (event.pointerId !== this.activePointerId) return;

        this.activePointerId = null;

        if (this.isErasing) {
            this.stopErasing();
            return;
        }

        if (!this.isDrawing) return;

        this.isDrawing = false;
        this.onStateChange();
    }

    draw(): void {
        this.renderer?.draw(this.strokes);
    }

    private resize(): void {
        this.renderer?.resize(this.strokes);
    }
}