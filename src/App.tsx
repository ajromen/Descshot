import {useMemo, useState} from "react";
import {Rnd} from "react-rnd";
import {resolveTheme} from "@/themes/themes.ts";


function createHandle(r: number, w: number): string {
    const o = w / 2;
    const s = r + w + 4;
    const d = o + 4;

    const rOuter = r + o;
    const rInner = r - o;
    const sw = s - w;

    return [
        `M ${s} ${o}`,
        `L ${s} ${d}`,
        `A ${rOuter} ${rOuter} 0 0 1 ${d} ${s}`,
        `L ${o} ${s}`,
        `A ${o} ${o} 0 0 1 ${o} ${sw}`,
        `L ${d} ${sw}`,
        `A ${rInner} ${rInner} 0 0 0 ${sw} ${d}`,
        `L ${sw} ${o}`,
        `A ${o} ${o} 0 0 1 ${s} ${o}`,
        "Z",
    ].join(" ");
}

const CORNER_ROTATION: Record<string, number> = {
    bottomRight: 0,
    bottomLeft: 90,
    topLeft: 180,
    topRight: 270,
};

function HandleIcon({corner, r, w, size,}: { corner: string; r: number; w: number; size: number; }) {
    const d = useMemo(() => createHandle(r, w), [r, w]);
    const rotation = CORNER_ROTATION[corner] ?? 0;
    const s = r + w + 4;

    return (<div style={{width: size, height: size, transform: `rotate(${rotation}deg)`,}}>
            <svg viewBox={`0 0 ${s} ${s}`} width={size} height={size}>
                <path d={d} fill="rgba(255,255,255,0.85)" strokeLinecap="round"/>
            </svg>
        </div>
    );
}

export default function App() {

    // @ts-ignore
    const [box, setBox] = useState({x: 300, y: 200, width: 300, height: 200});

    const r = 20;
    const w = 8;
    const w2 = w / 2;
    const handleSize = r + w + 4;

    const baseHandleStyle = {
        width: `${handleSize}px`,
        height: `${handleSize}px`,
    };

    const resizeHandleStyles = {
        topLeft: {...baseHandleStyle, transform: `translate(${w2}px, ${w2}px)`},
        topRight: {...baseHandleStyle, transform: `translate(-${w2}px, ${w2}px)`},
        bottomLeft: {...baseHandleStyle, transform: `translate(${w2}px, -${w2}px)`},
        bottomRight: {...baseHandleStyle, transform: `translate(-${w2}px, -${w2}px)`},
    };

    return (
        <Rnd
            default={{x: 300, y: 200, width: 300, height: 200}}
            minWidth={handleSize*2}
            minHeight={handleSize*2}
            maxWidth={screen.width}
            maxHeight={screen.height}
            resizeHandleStyles={resizeHandleStyles}
            resizeHandleComponent={{
                topLeft: <HandleIcon corner="topLeft" r={r} w={w} size={handleSize}/>,
                topRight: <HandleIcon corner="topRight" r={r} w={w} size={handleSize}/>,
                bottomLeft: <HandleIcon corner="bottomLeft" r={r} w={w} size={handleSize}/>,
                bottomRight: <HandleIcon corner="bottomRight" r={r} w={w} size={handleSize}/>,
            }}
        >
            <div className="w-full h-full rounded-[20px] border-2"/>
        </Rnd>
    );
}