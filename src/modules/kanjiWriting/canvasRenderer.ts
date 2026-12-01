import type { Stroke } from "./canvasGeometry.js";

export class CanvasRenderer {
    private readonly ctx: CanvasRenderingContext2D | null;

    constructor(
        private readonly canvas: HTMLCanvasElement,
        private readonly canvasSize: number,
        private readonly strokeWidth: number
    ) {
        this.ctx = canvas.getContext("2d");
    }

    resize(strokes: readonly Stroke[]): void {
        if (!this.ctx) return;

        const rect = this.canvas.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const dpr = window.devicePixelRatio || 1;

        this.canvas.width = Math.round(rect.width * dpr);
        this.canvas.height = Math.round(rect.height * dpr);

        this.ctx.setTransform(
            this.canvas.width / this.canvasSize,
            0,
            0,
            this.canvas.height / this.canvasSize,
            0,
            0
        );

        this.draw(strokes);
    }

    draw(strokes: readonly Stroke[]): void {
        const ctx = this.ctx;
        if (!ctx) return;

        ctx.save();
        ctx.resetTransform();
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        ctx.restore();

        const textColor = getComputedStyle(document.documentElement).getPropertyValue("--text-primary").trim();

        ctx.strokeStyle = textColor;
        ctx.lineWidth = this.strokeWidth;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        strokes.forEach(stroke => {
            if (stroke.length === 0) return;

            ctx.beginPath();

            if (stroke.length === 1) {
                ctx.arc(stroke[0].x, stroke[0].y, ctx.lineWidth / 2, 0, Math.PI * 2);
                ctx.fillStyle = textColor;
                ctx.fill();
                return;
            }

            ctx.moveTo(stroke[0].x, stroke[0].y);

            for (let i = 1; i < stroke.length; i++) {
                ctx.lineTo(stroke[i].x, stroke[i].y);
            }

            ctx.stroke();
        });
    }
}