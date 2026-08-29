
export type Box = { left: number; top: number; width: number; height: number; };


// returns left top width height for given quadrilateral
export function quadBounds(points: [number, number][]) {
    const xs = points.map(p => p[0]);
    const ys = points.map(p => p[1]);

    const left = Math.min(...xs);
    const top = Math.min(...ys);

    return {left, top, width: Math.max(...xs) - left, height: Math.max(...ys) - top,};
}


export function quadAngle(points: [number, number][] | null): number {
    if (!points) return 0;

    const [topLeft, topRight] = points;

    const dx = topRight[0] - topLeft[0];
    const dy = topRight[1] - topLeft[1];

    return Math.atan2(dy, dx) * (180 / Math.PI);
}
