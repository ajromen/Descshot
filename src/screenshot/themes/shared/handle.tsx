import {CSSProperties, useMemo} from "react";

export type Corner = "bottomRight" | "bottomLeft" | "topLeft" | "topRight" | "top" | "right" | "left" | "bottom";

type Point = [number, number];

function rotate([x, y]: Point, corner: Corner, s: number): Point {
    switch (corner) {
        case "bottomLeft":
            return [s - y, x];
        case "topLeft":
            return [s - x, s - y];
        case "topRight":
            return [y, s - x];
        case "bottomRight":
        default:
            return [x, y];
    }
}

export function anchorCorners(handleSize: number, offset: number) {
    const size = {width: `${handleSize}px`, height: `${handleSize}px`};

    return {
        topLeft: {...size, top: offset, left: offset},
        topRight: {...size, top: offset, right: offset},
        bottomLeft: {...size, bottom: offset, left: offset},
        bottomRight: {...size, bottom: offset, right: offset},
    };
}

export function createHandle(corner: Corner, r: number, w: number): string {
    const o = w / 2;
    const s = r + w + 4;
    const d = o + 4;
    const rOuter = r + o;
    const rInner = r - o;
    const sw = s - w;

    const p = (x: number, y: number) => rotate([x, y], corner, s);

    const [p1x, p1y] = p(s, o);
    const [p2x, p2y] = p(s, d);
    const [p3x, p3y] = p(d, s);
    const [p4x, p4y] = p(o, s);
    const [p5x, p5y] = p(o, sw);
    const [p6x, p6y] = p(d, sw);
    const [p7x, p7y] = p(sw, d);
    const [p8x, p8y] = p(sw, o);

    return [
        `M ${p1x} ${p1y}`,
        `L ${p2x} ${p2y}`,
        `A ${rOuter} ${rOuter} 0 0 1 ${p3x} ${p3y}`,
        `L ${p4x} ${p4y}`,
        `A ${o} ${o} 0 0 1 ${p5x} ${p5y}`,
        `L ${p6x} ${p6y}`,
        `A ${rInner} ${rInner} 0 0 0 ${p7x} ${p7y}`,
        `L ${p8x} ${p8y}`,
        `A ${o} ${o} 0 0 1 ${p1x} ${p1y}`,
        "Z",
    ].join(" ");
}

export function getHandleIconPath(corner: Corner, r: number, w: number): string {
    return useMemo(() => createHandle(corner, r, w), [corner, r, w]);
}

export interface HandleIconProperties {
    corner: Corner;
    r: number;
    w: number;
    size: number;
    show: boolean;
    fill?: string;
    stroke?: string;
    strokeLinecap?: "inherit" | "round" | "butt" | "square" | undefined
}

export function HandleIcon({corner, r, w, size, show, fill, stroke, strokeLinecap}: HandleIconProperties) {
    const d = getHandleIconPath(corner, r, w);

    if (!show) return null;

    const layout = size;

    return (
        <div style={{width: layout, height: layout}}>
            <svg
                viewBox={`0 0 ${size} ${size}`}
                width={size}
                height={size}
                style={{overflow: "visible"}}
            >

                <path
                    d={d}
                    fill={fill}
                    stroke={stroke}
                    strokeLinecap={strokeLinecap}
                />
            </svg>
        </div>
    );
}


export type resizeHandleStylesType = Record<Corner, CSSProperties>;
