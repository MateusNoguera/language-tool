import { translations, type Language, type TranslationKey } from "./translations.js";
import { loadKanjiSvg } from "./kanji/kanjiSvgLoader.js";
import { convertKanjiSvgToPoints } from "./kanji/kanjiGeometry.js";
import { normalizeDrawing } from "./kanji/kanjiNormalization.js";
import { prepareKanjiForComparison } from "./kanji/kanjiPreparation.js";
import { calculateShapeDistance } from "./kanji/kanjiComparison.js";
import { initializeSidebar } from "./layout/sidebar.js";
import { initializeModules } from "./modules/moduleManager.js";
import { initializeModuleNavigation } from "./layout/moduleNavigation.js";
import { initializeKanjiGrid } from "./modules/kanjiWriting/kanjiGrid.js";
import { segmentDistanceSquared, type Point, type Stroke } from "./modules/kanjiWriting/canvasGeometry.js";
import { CanvasHistory } from "./modules/kanjiWriting/canvasHistory.js";
import { CanvasRenderer } from "./modules/kanjiWriting/canvasRenderer.js";

type Theme = "light" | "dark";
type CanvasTool = "draw" | "erase";

const themeButtons = document.querySelectorAll<HTMLButtonElement>(".ThemeOption");
const languageButtons = document.querySelectorAll<HTMLButtonElement>(".LanguageOption");
const canvasContainer = document.querySelector<HTMLElement>(".CanvasContainer");

const settingsButton = document.querySelector<HTMLButtonElement>("#settingsButton");
const settingsCloseButton = document.querySelector<HTMLButtonElement>("#settingsCloseButton");
const settingsPanel = document.querySelector<HTMLDialogElement>("#settingsPanel");

const undoButton = document.querySelector<HTMLButtonElement>("#undoButton");
const redoButton = document.querySelector<HTMLButtonElement>("#redoButton");
const clearButton = document.querySelector<HTMLButtonElement>("#clearButton");
const drawToolButton = document.querySelector<HTMLButtonElement>("#drawToolButton");
const eraserToolButton = document.querySelector<HTMLButtonElement>("#eraserToolButton");
const eraserCursor = document.querySelector<HTMLElement>("#eraserCursor");

const evaluateKanjiButton = document.querySelector<HTMLButtonElement>("#evaluateKanjiButton");

function updateThemeButtons(theme: Theme): void {
    themeButtons.forEach((button) => {
        const isActive = button.dataset.themeValue === theme;

        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
}

function setTheme(theme: Theme): void {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("preferredTheme", theme);
    updateThemeButtons(theme);
    drawStrokes();
}

function updateLanguageButtons(language: Language): void {
    languageButtons.forEach((button) => {
        const isActive = button.dataset.langValue === language;

        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
}

function isTranslationKey(key: string): key is TranslationKey {
    return Object.prototype.hasOwnProperty.call(translations["pt-BR"], key);
}

function setLanguage(language: Language): void {
    document.documentElement.lang = language;
    localStorage.setItem("preferredLanguage", language);

    document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;

        if (!key || !isTranslationKey(key)) {
            console.warn(`Invalid translation key: ${key}`);
            return;
        }

        element.textContent = translations[language][key];
    });

    settingsButton?.setAttribute("aria-label", translations[language].openSettings);
    settingsCloseButton?.setAttribute("aria-label", translations[language].closeSettings);
    
    document.querySelector("#sidebarToggle")?.setAttribute("aria-label", translations[language].sidebarToggle);
    document.querySelector(".SidebarNavigation")?.setAttribute("aria-label", translations[language].sidebarNavigation);

    updateLanguageButtons(language);
}

const initialTheme: Theme = document.documentElement.dataset.theme === "light" ? "light" : "dark";

const initialLanguage: Language = document.documentElement.lang === "en" ? "en" : "pt-BR";
updateThemeButtons(initialTheme);
setLanguage(initialLanguage);

initializeKanjiGrid();
document.documentElement.classList.add("i18n-ready");

themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const themeValue = button.dataset.themeValue;

        if (themeValue === "light" || themeValue === "dark") {
            setTheme(themeValue);
        }
    });
});

languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const languageValue = button.dataset.langValue;

        if (languageValue === "pt-BR" || languageValue === "en") {
            setLanguage(languageValue);
        }
    });
});

type StrokeMetrics = {
    start: Point;
    end: Point;
    length: number;
    width: number;
    height: number;
    center: Point;
};

const strokes: Stroke[] = [];
let isDrawing: boolean = false;
let activeTool: CanvasTool = "draw";
let activePointerId: number | null = null;
let isErasing = false;
let lastEraserPoint: Point | null = null;
let hasErasedInGesture = false;
const canvasHistory = new CanvasHistory();
let isEvaluating = false;

function saveHistory(): void {
    canvasHistory.save(strokes);
    updateHistoryButtons();
}

function undo(): void {
    if (isDrawing || isErasing) return;

    const previousState = canvasHistory.undo(strokes);
    if (!previousState) return;

    strokes.length = 0;
    strokes.push(...previousState);

    drawStrokes();
    updateHistoryButtons();
}

function redo(): void {
    if (isDrawing || isErasing) return;

    const nextState = canvasHistory.redo(strokes);
    if (!nextState) return;

    strokes.length = 0;
    strokes.push(...nextState);

    drawStrokes();
    updateHistoryButtons();
}

async function evaluateKanji(): Promise<void> {
    if (isDrawing || isErasing || isEvaluating || strokes.length === 0) return;

    isEvaluating = true;
    updateHistoryButtons();

    const drawingSnapshot = strokes.map(stroke =>
        stroke.map(point => ({ ...point }))
    );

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
    if (isDrawing || isErasing || strokes.length === 0) return;

    saveHistory();
    strokes.length = 0;

    drawStrokes();
    updateHistoryButtons();
}

function updateHistoryButtons(): void {
    if (undoButton) undoButton.disabled = isDrawing || isErasing || !canvasHistory.canUndo;
    if (redoButton) redoButton.disabled = isDrawing || isErasing || !canvasHistory.canRedo;
    if (clearButton) clearButton.disabled = isDrawing || isErasing || strokes.length === 0;

    if (evaluateKanjiButton) {
        evaluateKanjiButton.disabled = isDrawing || isErasing || isEvaluating || strokes.length === 0;
    }

}

function setCanvasTool(tool: CanvasTool): void {
    if (isDrawing || isErasing) return;
    activeTool = tool;
    if (canvasContainer) canvasContainer.dataset.tool = tool;
    hideEraserCursor();
    drawToolButton?.classList.toggle("is-selected", tool === "draw");
    eraserToolButton?.classList.toggle("is-selected", tool === "erase");
    drawToolButton?.setAttribute("aria-pressed", String(tool === "draw"));
    eraserToolButton?.setAttribute("aria-pressed", String(tool === "erase"));
}

function checkEraserCollision(point: Point): void {
    const previousPoint = lastEraserPoint ?? point;
    const touched = findTouchedStrokes(previousPoint, point);
    if (touched.length > 0) {
        if (!hasErasedInGesture) {
            saveHistory();
            hasErasedInGesture = true;
        }
        touched.sort((a, b) => b - a);
        touched.forEach((index) => strokes.splice(index, 1));
        drawStrokes();
        updateHistoryButtons();
    }
    lastEraserPoint = point;
}

function startErasing(event: PointerEvent): void {
    if (!canvas || event.button !== 0 || activePointerId !== null) return;
    const point = getCanvasPoint(event);
    if (!point) return;
    isErasing = true;
    activePointerId = event.pointerId;
    hasErasedInGesture = false;
    lastEraserPoint = point;
    canvas.setPointerCapture(event.pointerId);
    updateHistoryButtons();
    checkEraserCollision(point);
}

function continueErasing(event: PointerEvent): void {
    if (event.pointerId !== activePointerId) return;

    if (!isErasing) return;
    const point = getCanvasPoint(event);
    if (!point) return;
    checkEraserCollision(point);
}

function stopErasing(): void {
    isErasing = false;
    hasErasedInGesture = false;
    lastEraserPoint = null;
    updateHistoryButtons();
}

function updateEraserCursor(event: PointerEvent): void {
    if (!eraserCursor || activeTool !== "erase") return;
    const point = getCanvasPoint(event);
    if (!point) return;
    eraserCursor.style.left = `${(point.x / CANVAS_SIZE) * 100}%`;
    eraserCursor.style.top = `${(point.y / CANVAS_SIZE) * 100}%`;
    eraserCursor.hidden = false;
}

function hideEraserCursor(): void {
    if (eraserCursor) eraserCursor.hidden = true;
}

function getStrokeMetrics(stroke: Stroke): StrokeMetrics | null {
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

const canvas = document.querySelector<HTMLCanvasElement>("#kanjiCanvas");

const CANVAS_SIZE = 400;
const STROKE_WIDTH = 8;
const ERASER_RADIUS = 10;

const canvasRenderer = canvas ? new CanvasRenderer(canvas, CANVAS_SIZE, STROKE_WIDTH) : null;

function resizeCanvas(): void {
    canvasRenderer?.resize(strokes);
}

function getCanvasPoint(event: PointerEvent): Point | null {
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();

    if (rect.width === 0 || rect.height === 0) return null;

    const x = (event.clientX - rect.left) * (CANVAS_SIZE / rect.width);
    const y = (event.clientY - rect.top) * (CANVAS_SIZE / rect.height);

    return {
        x: Math.max(0, Math.min(CANVAS_SIZE, x)),
        y: Math.max(0, Math.min(CANVAS_SIZE, y))
    };
}

function findTouchedStrokes(start: Point, end: Point): number[] {
    const touched: number[] = [];
    const collisionRadius = ERASER_RADIUS + STROKE_WIDTH / 2;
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

function drawStrokes(): void {
    canvasRenderer?.draw(strokes);
}

resizeCanvas();

if (canvas) {
    const resizeObserver = new ResizeObserver(() => {
        resizeCanvas();
    });

    resizeObserver.observe(canvas);
}

function startDrawing(event: PointerEvent): void {
    if (activePointerId !== null) return;

    if (activeTool === "erase") {
        startErasing(event);
        return;
    }
    if (!canvas || event.button !== 0) return;

    const point = getCanvasPoint(event);
    if (!point) return;

    saveHistory();
    isDrawing = true;
    activePointerId = event.pointerId;
    updateHistoryButtons();
    strokes.push([point]);

    canvas.setPointerCapture(event.pointerId);
    drawStrokes();
}

function continueDrawing(event: PointerEvent): void {
    if (event.pointerId !== activePointerId) return;

    if (activeTool === "erase") {
        continueErasing(event);
        return;
    }

    if (!isDrawing) return;

    const point = getCanvasPoint(event);
    if (!point) return;

    const currentStroke = strokes[strokes.length - 1];
    if (!currentStroke) return;

    currentStroke.push(point);
    drawStrokes();
}

function stopDrawing(event: PointerEvent): void {
    if (event.pointerId !== activePointerId) return;
    activePointerId = null;

    if (isErasing) {
        stopErasing();
        return;
    }

    if (!isDrawing) return;
    isDrawing = false;
    updateHistoryButtons();
}

function openSettings(): void {
    if (!settingsPanel || settingsPanel.open) return;

    settingsPanel.showModal();
    settingsButton?.setAttribute("aria-expanded", "true");
    settingsCloseButton?.focus();
}

function closeSettings(): void {
    if (!settingsPanel || !settingsPanel.open) return;

    settingsPanel.close();
}

if (canvas) {
    canvas.addEventListener("pointerdown", startDrawing);
    canvas.addEventListener("pointermove", continueDrawing);
    canvas.addEventListener("pointerup", stopDrawing);
    canvas.addEventListener("pointercancel", stopDrawing);
    canvas.addEventListener("lostpointercapture", stopDrawing);
    canvas.addEventListener("pointerenter", updateEraserCursor);
    canvas.addEventListener("pointermove", updateEraserCursor);
    canvas.addEventListener("pointerleave", hideEraserCursor);
}

settingsButton?.addEventListener("click", openSettings);
settingsCloseButton?.addEventListener("click", closeSettings);

settingsPanel?.addEventListener("close", () => {
    settingsButton?.setAttribute("aria-expanded", "false");
    settingsButton?.focus();
});

settingsPanel?.addEventListener("click", (event: MouseEvent) => {
    if (event.target !== settingsPanel) return;

    const rect = settingsPanel.getBoundingClientRect();

    const clickedOutside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

    if (clickedOutside) {
        closeSettings();
    }
});

settingsPanel?.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key !== "Tab" || !settingsPanel.open) return;

    const focusableElements = Array.from(
        settingsPanel.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
    ).filter((element) => element.getClientRects().length > 0 && !element.closest("[inert]"));

    if (focusableElements.length === 0) {
        event.preventDefault();
        return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
    }
});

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

    if (settingsPanel?.open || isDrawing) return;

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

setCanvasTool(activeTool);

updateHistoryButtons();
initializeSidebar();
initializeModules();
initializeModuleNavigation();