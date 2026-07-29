import { useMemo, useState } from "react";
import { Rnd } from "react-rnd";

function createHandle(r: number, w: number): string {
    const s = r + w + 4; // fixed: was r + 4, ignoring stroke width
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

const CORNER_ROTATION: Record<string, number> = {
    bottomRight: 0,
    bottomLeft: 90,
    topLeft: 180,
    topRight: 270,
};

function HandleIcon({ corner, r, w, size }: { corner: string; r: number; w: number; size: number }) {
    const d = useMemo(() => createHandle(r, w), [r, w]);
    const rotation = CORNER_ROTATION[corner] ?? 0;
    const s = r + w + 4; // single source of truth, matches createHandle internally

    return (
        <div style={{ width: size, height: size,
            transform: `rotate(${rotation}deg)`,
            background: "rgba(255, 255, 255, 0.25)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)", // needed for Safari/WebKit
            borderRadius: `${r}px`,
        }}>
            <svg viewBox={`0 0 ${s} ${s}`} width={size} height={size}>
                <path d={d} stroke="black" strokeWidth={w} fill="none" strokeLinecap="round" />
            </svg>
        </div>
    );
}
export default function App() {
    // @ts-ignore
    const [box, setBox] = useState({ x: 300, y: 200, width: 300, height: 200 });

    const r = 6;
    const w = 12;
    const w2 = w/2;
    const handleSize = r + w + 4;

    const baseHandleStyle = {
        width: `${handleSize}px`,
        height: `${handleSize}px`,
    };

    const resizeHandleStyles = {
        topLeft: { ...baseHandleStyle, transform: `translate(${w2}px, ${w2}px)` },
        topRight: { ...baseHandleStyle, transform: `translate(-${w2}px, ${w2}px)` },
        bottomLeft: { ...baseHandleStyle, transform: `translate(${w2}px, -${w2}px)` },
        bottomRight: { ...baseHandleStyle, transform: `translate(-${w2}px, -${w2}px)` },
    };

    return (
        <Rnd
            default={{ x: 300, y: 200, width: 300, height: 200 }}
            minWidth={100}
            minHeight={100}
            maxWidth={800}
            maxHeight={600}
            resizeHandleStyles={resizeHandleStyles}
            resizeHandleComponent={{
                topLeft: <HandleIcon corner="topLeft" r={r} w={w} size={handleSize} />,
                topRight: <HandleIcon corner="topRight" r={r} w={w} size={handleSize} />,
                bottomLeft: <HandleIcon corner="bottomLeft" r={r} w={w} size={handleSize} />,
                bottomRight: <HandleIcon corner="bottomRight" r={r} w={w} size={handleSize} />,
            }}
        >
            <div className="w-full h-full rounded-[6px] border-2" />
        </Rnd>
    );
}