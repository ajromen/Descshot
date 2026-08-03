import {Corner, getHandleIconPath} from "@/screenshot/themes/shared/handle.ts";
import {Rnd} from "react-rnd";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {useRef} from "react";
import {Copy, Save, Search, SquareDashedText} from "lucide-react";
import {settings} from "./settings.ts";
import { convertFileSrc } from "@tauri-apps/api/core";

interface ScreenshotAppProps {
    onComplete: () => void;
}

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

function HandleIcon({corner, r, w, size, show}: { corner: Corner; r: number; w: number; size: number; show: boolean }) {
    if (!show) return null;
    const d = getHandleIconPath(corner, r, w);
    return (
        <div style={{width: size, height: size}}>
            <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
                <path d={d} fill="rgba(255,255,255,0.50)" strokeLinecap="round"/>
            </svg>
        </div>
    );
}

function getClipPath(x: number, y: number, width: number, height: number) {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const rad = Math.max(0, Math.min(r, width / 2, height / 2));

    return `path(evenodd, "M0,0 H${W} V${H} H0 Z M${x + rad},${y} H${x + width - rad} A${rad},${rad} 0 0 1 ${x + width},${y + rad} V${y + height - rad} A${rad},${rad} 0 0 1 ${x + width - rad},${y + height} H${x + rad} A${rad},${rad} 0 0 1 ${x},${y + height - rad} V${y + rad} A${rad},${rad} 0 0 1 ${x + rad},${y} Z")`;
}

// @ts-ignore
export function ScreenshotApp({onComplete}: ScreenshotAppProps) {
    const {
        x, y, setPosition,
        hidden, setHidden,
        width, height, setSize,
        showMenu, setMenuVisibility
    } = useResizableBounds();


    const handlesFit = width >= handleSize * 2 - 8 && height >= handleSize * 2 - 8;

    const isDrawing = useRef(false);
    const anchor = useRef({x: 0, y: 0});

    function handleMouseDown(e: React.MouseEvent<HTMLDivElement>) {
        if (!hidden) return;

        isDrawing.current = true;
        anchor.current = {x: e.clientX, y: e.clientY};
        setPosition(e.clientX, e.clientY);
        setSize(0, 0);
        setHidden(false);

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);
    }

    function handleMouseMove(e: MouseEvent) {
        if (!isDrawing.current) return;
        const {x: ax, y: ay} = anchor.current;
        const newX = Math.min(ax, e.clientX);
        const newY = Math.min(ay, e.clientY);
        const newWidth = Math.abs(e.clientX - ax);
        const newHeight = Math.abs(e.clientY - ay);
        setPosition(newX, newY);
        setSize(newWidth, newHeight);
    }

    function handleMouseUp() {
        isDrawing.current = false;
        setMenuVisibility(true)
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
    }

    return (
        <div className={`w-screen h-screen overflow-hidden relative ${hidden ? "cursor-crosshair" : "cursor-default"}`}
             onMouseDown={handleMouseDown}>

            <img
                src={settings ? convertFileSrc(settings.screenshot_tmp_location) : ""}
                className="absolute inset-0 w-full h-full object-cover"
            />

            {!hidden && (<>
                    {showMenu &&
                        <img
                            src={settings ? convertFileSrc(settings.screenshot_tmp_location) : ""}
                            className="absolute inset-0 w-full h-full object-cover"
                            style={{
                                filter: "blur(4px)",
                                clipPath: getClipPath(x, y, width, height),
                            }}
                        />
                    }

                    <div
                        className="absolute inset-0 bg-black/30"
                        style={{
                            clipPath: getClipPath(x, y, width, height),
                        }}
                    />
                    <Rnd
                        position={{x, y}}
                        size={{width, height}}
                        maxWidth={screen.width}
                        maxHeight={screen.height}
                        onDrag={(_, data) => setPosition(data.x, data.y)}
                        onResize={(_, __, ref, ___, position) => {
                            setSize(ref.offsetWidth, ref.offsetHeight);
                            setMenuVisibility(false);
                            setPosition(position.x, position.y);
                        }}
                        onResizeStop={() => setMenuVisibility(true)}
                        onDragStart={() => setMenuVisibility(false)}
                        onDragStop={() => setMenuVisibility(true)}
                        resizeHandleStyles={resizeHandleStyles}
                        resizeHandleComponent={{
                            topLeft: <HandleIcon corner="topLeft" r={r} w={w} size={handleSize} show={handlesFit}/>,
                            topRight: <HandleIcon corner="topRight" r={r} w={w} size={handleSize} show={handlesFit}/>,
                            bottomLeft: <HandleIcon corner="bottomLeft" r={r} w={w} size={handleSize}
                                                    show={handlesFit}/>,
                            bottomRight: <HandleIcon corner="bottomRight" r={r} w={w} size={handleSize}
                                                     show={handlesFit}/>,
                        }}
                    >
                        <div className="w-full h-full rounded-[20px] border-2 border-white/30"/>
                    </Rnd>
                    {showMenu &&
                        <div
                            className="absolute rounded-full bg-white/50  border border-white/30 shadow-xl text-black font-extralight"
                            style={{
                                left: x + width / 2,
                                top: y + height + 20,
                                transform: "translateX(-50%)",
                            }}>
                            <div className=" flex items-center gap-3 px-4 py-2">
                                <button className="flex items-center gap-2">
                                    <SquareDashedText/> Select Text
                                </button>
                                <div className="h-5 w-px bg-white/30"/>
                                <button className="flex items-center gap-2">
                                    <Search/> Web Search
                                </button>
                                <div className="h-5 w-px bg-white/30"/>
                                <button className="flex items-center gap-2">
                                    <Save/> Save
                                </button>
                                <div className="h-5 w-px bg-white/30"/>
                                <button className="flex items-center gap-2">
                                    <Copy/> Copy
                                </button>
                            </div>
                        </div>
                    }
                </>
            )}
        </div>
    );
}