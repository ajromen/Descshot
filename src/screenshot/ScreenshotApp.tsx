import {Corner, getHandleIconPath} from "@/screenshot/themes/shared/handle.ts";
import {Rnd} from "react-rnd";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";

interface ScreenshotAppProps {
    onComplete: () => void;
}

function HandleIcon({corner, r, w, size,}: { corner: Corner; r: number; w: number; size: number; }) {
    const d = getHandleIconPath(corner,r,w);

    return (<div style={{width: size, height: size}}>
            <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
                <path d={d} fill="rgba(255,255,255,0.50)" strokeLinecap="round"/>
            </svg>
        </div>
    );
}

// @ts-ignore
export function ScreenshotApp({onComplete}: ScreenshotAppProps) {
    const bounds = useResizableBounds();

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
            onDrag={(_, data) => {
                bounds.setPosition(data.x, data.y);
            }}

            onResize={(_, __, ref, ___, position) => {
                bounds.setSize(ref.offsetWidth, ref.offsetHeight);
                bounds.setPosition(position.x, position.y);
            }}
            resizeHandleStyles={resizeHandleStyles}
            resizeHandleComponent={{
                topLeft: <HandleIcon corner="topLeft" r={r} w={w} size={handleSize}/>,
                topRight: <HandleIcon corner="topRight" r={r} w={w} size={handleSize}/>,
                bottomLeft: <HandleIcon corner="bottomLeft" r={r} w={w} size={handleSize}/>,
                bottomRight: <HandleIcon corner="bottomRight" r={r} w={w} size={handleSize}/>,
            }}
        >
            <div className="w-full h-full rounded-[20px] border border-white/20"/>
        </Rnd>
    );
}