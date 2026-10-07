import {Corner} from "@/screenshot/themes/shared/components/handles/handle.tsx";

const FLIP: Record<Corner, [number, number]> = {
    topLeft: [1, 1],
    topRight: [-1, 1],
    bottomLeft: [1, -1],
    bottomRight: [-1, -1],
    top: [1, 1],
    bottom: [1, -1],
    left: [1, 1],
    right: [-1, 1],
};

export function cornerFlip(corner: Corner) {
    const [x, y] = FLIP[corner];

    return `scale(${x}, ${y})`;
}

export function cornerSides(corner: Corner) {
    const [x, y] = FLIP[corner];

    return {top: y === 1, left: x === 1};
}