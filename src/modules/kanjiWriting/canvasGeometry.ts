export type Point = {
    x: number;
    y: number;
};

export type Stroke = Point[];

function pointToSegmentDistanceSquared(point: Point, start: Point, end: Point): number {
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const lengthSquared = dx * dx + dy * dy;

    if (lengthSquared === 0) {
        return (point.x - start.x) ** 2 + (point.y - start.y) ** 2;
    }

    const projection = ((point.x - start.x) * dx + (point.y - start.y) * dy) / lengthSquared;
    const t = Math.max(0, Math.min(1, projection));
    const closestX = start.x + t * dx;
    const closestY = start.y + t * dy;

    return (point.x - closestX) ** 2 + (point.y - closestY) ** 2;
}

function segmentsIntersect(a: Point, b: Point, c: Point, d: Point): boolean {
    const rx = b.x - a.x;
    const ry = b.y - a.y;
    const sx = d.x - c.x;
    const sy = d.y - c.y;
    const denominator = rx * sy - ry * sx;

    if (Math.abs(denominator) < 1e-10) return false;

    const qx = c.x - a.x;
    const qy = c.y - a.y;
    const t = (qx * sy - qy * sx) / denominator;
    const u = (qx * ry - qy * rx) / denominator;

    return t >= 0 && t <= 1 && u >= 0 && u <= 1;
}

export function segmentDistanceSquared(a: Point, b: Point, c: Point, d: Point): number {
    if (segmentsIntersect(a, b, c, d)) return 0;

    return Math.min(
        pointToSegmentDistanceSquared(a, c, d),
        pointToSegmentDistanceSquared(b, c, d),
        pointToSegmentDistanceSquared(c, a, b),
        pointToSegmentDistanceSquared(d, a, b)
    );
}