export interface Point {
    x: number;
    y: number;
}

export function resolveMagnifierOffset(point: Point, size: number, gap: number): Point {
    const flipX = point.x + gap + size > window.innerWidth;
    const flipY = point.y + gap + size > window.innerHeight;

    return {
        x: flipX ? -size - gap : gap,
        y: flipY ? -size - gap : gap,
    };
}

export function drawMagnifier(
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement | null,
    point: Point,
    size: number,
    zoom: number,
) {
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, size, size);

    if (img) {
        const clamp = (v: number, max: number) => Math.min(Math.max(v, 0), max - 1);
        const px = clamp(Math.floor(point.x * img.naturalWidth / window.innerWidth), img.naturalWidth);
        const py = clamp(Math.floor(point.y * img.naturalHeight / window.innerHeight), img.naturalHeight);

        const half = Math.ceil((size / zoom - 1) / 2);
        const cells = half * 2 + 1;
        const dest = cells * zoom;
        const offset = (size - dest) / 2;

        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, px - half, py - half, cells, cells, offset, offset, dest, dest);
    }

    const c = (size - zoom) / 2;
    ctx.globalCompositeOperation = "difference";
    ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
    ctx.beginPath();
    ctx.rect(0, c, size, zoom);
    ctx.rect(c, 0, zoom, size);
    ctx.fill();
}