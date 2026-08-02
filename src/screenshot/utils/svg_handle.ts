function createHandle(r: number, w: number): string {
    const s = r + 4;
    const o = w / 2;
    const K = 0.5523;
    const x1 = s - o;
    const y1 = o;
    const y2 = s - o - r;
    const cy1 = y2 + K * r;
    const cx2 = s - o - r + K * r;
    const x3 = s - o - r;
    const y3 = s - o;
    return `M${x1} ${y1} V${y2} C${x1} ${cy1} ${cx2} ${y3} ${x3} ${y3} H${o}`;
}