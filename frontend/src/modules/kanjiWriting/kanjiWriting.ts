import { loadKanjiSvg } from "../../kanji/kanjiSvgLoader.js";
import { convertKanjiSvgToPoints } from "../../kanji/kanjiGeometry.js";
import { normalizeDrawing } from "../../kanji/kanjiNormalization.js";
import { prepareKanjiForComparison } from "../../kanji/kanjiPreparation.js";
import { calculateShapeDistance } from "../../kanji/kanjiComparison.js";
import { initializeKanjiGrid } from "./kanjiGrid.js";
import type { Point, Stroke } from "./canvasGeometry.js";
import { CanvasController, type CanvasTool } from "./canvasController.js";
import { getActiveModule, registerModuleLifecycle } from "../moduleManager.js";

type StrokeMetrics = {
    start: Point;
    end: Point;
    length: number;
    width: number;
    height: number;
    center: Point;
};

export function getStrokeMetrics(stroke: Stroke): StrokeMetrics | null {
    if (stroke.length === 0) return null;

    const start = stroke[0];
    const end = stroke[stroke.length - 1];

    let minX = start.x;
    let maxX = start.x;
    let minY = start.y;
    let maxY = start.y;
    let length = 0;

    for (let i = 1; i < stroke.length; i++) {
        const previous = stroke[i - 1];
        const current = stroke[i];

        minX = Math.min(minX, current.x);
        maxX = Math.max(maxX, current.x);
        minY = Math.min(minY, current.y);
        maxY = Math.max(maxY, current.y);

        length += Math.hypot(current.x - previous.x, current.y - previous.y);
    }

    return {
        start: { ...start },
        end: { ...end },
        length,
        width: maxX - minX,
        height: maxY - minY,
        center: {
            x: (minX + maxX) / 2,
            y: (minY + maxY) / 2
        }
    };
}

export function initializeKanjiWriting(): void {
    const settingsPanel = document.querySelector<HTMLDialogElement>("#settingsPanel");
    const canvasContainer = document.querySelector<HTMLElement>(".CanvasContainer");

    const undoButton = document.querySelector<HTMLButtonElement>("#undoButton");
    const redoButton = document.querySelector<HTMLButtonElement>("#redoButton");
    const clearButton = document.querySelector<HTMLButtonElement>("#clearButton");
    const drawToolButton = document.querySelector<HTMLButtonElement>("#drawToolButton");
    const eraserToolButton = document.querySelector<HTMLButtonElement>("#eraserToolButton");
    const eraserCursor = document.querySelector<HTMLElement>("#eraserCursor");

    const evaluateKanjiButton = document.querySelector<HTMLButtonElement>("#evaluateKanjiButton");

    const canvas = document.querySelector<HTMLCanvasElement>("#kanjiCanvas");

    const CANVAS_SIZE = 400;
    const STROKE_WIDTH = 8;
    const ERASER_RADIUS = 10;

    const canvasController = new CanvasController(canvas, CANVAS_SIZE, STROKE_WIDTH, eraserCursor, ERASER_RADIUS, updateHistoryButtons);

    let isEvaluating = false;

    function undo(): void {
        if (canvasController.isInteracting) return;

        canvasController.undo();
        updateHistoryButtons();
    }

    function redo(): void {
        if (canvasController.isInteracting) return;

        canvasController.redo();
        updateHistoryButtons();
    }

    async function evaluateKanji(): Promise<void> {
        if (canvasController.isInteracting || isEvaluating || canvasController.strokeCount === 0) return;

        isEvaluating = true;
        updateHistoryButtons();

        const drawingSnapshot = canvasController.getStrokesSnapshot();

        try {
            const svgData = await loadKanjiSvg("./assets/kanji/065e5.svg");
            const referencePoints = convertKanjiSvgToPoints(svgData);

            const normalizedDrawing = normalizeDrawing(drawingSnapshot, CANVAS_SIZE);

            const preparedUser = prepareKanjiForComparison(normalizedDrawing);
            const preparedReference = prepareKanjiForComparison(referencePoints);

            const distance = calculateShapeDistance(preparedUser, preparedReference);

            console.log("Kanji evaluated: 日");
            console.log("User strokes:", drawingSnapshot.length);
            console.log("Reference strokes:", referencePoints.length);
            console.log("Shape distance:", distance);
        } catch (error) {
            console.error("Kanji evaluation failed:", error);
        } finally {
            isEvaluating = false;
            updateHistoryButtons();
        }
    }

    function clearCanvas(): void {
        if (canvasController.isInteracting || canvasController.strokeCount === 0) return;

        canvasController.clear();
        updateHistoryButtons();
    }

    function updateHistoryButtons(): void {
        if (undoButton) undoButton.disabled = canvasController.isInteracting || !canvasController.canUndo;
        if (redoButton) redoButton.disabled = canvasController.isInteracting || !canvasController.canRedo;
        if (clearButton) clearButton.disabled = canvasController.isInteracting || canvasController.strokeCount === 0;

        if (evaluateKanjiButton) {
            evaluateKanjiButton.disabled = canvasController.isInteracting || isEvaluating || canvasController.strokeCount === 0;
        }
    }

    function setCanvasTool(tool: CanvasTool): void {
        if (!canvasController.setTool(tool)) return;

        if (canvasContainer) canvasContainer.dataset.tool = tool;

        drawToolButton?.classList.toggle("is-selected", tool === "draw");
        eraserToolButton?.classList.toggle("is-selected", tool === "erase");
        drawToolButton?.setAttribute("aria-pressed", String(tool === "draw"));
        eraserToolButton?.setAttribute("aria-pressed", String(tool === "erase"));
    }

    initializeKanjiGrid();
    canvasController.initializeResizeObserver();
    canvasController.initializeEvents();

    document.addEventListener("language-tool:theme-change", () => canvasController.draw());

    document.addEventListener("keydown", (event: KeyboardEvent) => {
        const modifier = event.ctrlKey || event.metaKey;
        const key = event.key.toLowerCase();

        if (event.altKey) return;

        const isUndo = modifier && key === "z" && !event.shiftKey;
        const isRedo = modifier && ((key === "y" && !event.shiftKey) || (key === "z" && event.shiftKey));

        if (!isUndo && !isRedo) return;

        const target = event.target;

        if (target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA"].includes(target.tagName))) {
            return;
        }

        if (settingsPanel?.open || canvasController.isInteracting || getActiveModule() !== "kanji-writing") return;

        event.preventDefault();

        if (isUndo) {
            undo();
        } else {
            redo();
        }
    });

    undoButton?.addEventListener("click", undo);
    redoButton?.addEventListener("click", redo);
    clearButton?.addEventListener("click", clearCanvas);
    drawToolButton?.addEventListener("click", () => setCanvasTool("draw"));
    eraserToolButton?.addEventListener("click", () => setCanvasTool("erase"));

    evaluateKanjiButton?.addEventListener("click", () => {
        void evaluateKanji();
    });

    setCanvasTool(canvasController.currentTool);

    updateHistoryButtons();

    registerModuleLifecycle("kanji-writing", {
        onActivate: () => {
            canvasController.draw();
            updateHistoryButtons();
        }
    });
}
