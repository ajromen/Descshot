import {OverlayBackground} from "@/screenshot/components/OverlayBackground.tsx";
import {ResizableSelection} from "@/screenshot/components/ResizableSelection.tsx";
import {UI} from "@/App.tsx";
import {useRef} from "react";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {Corner, getHandleIconPath} from "@/screenshot/themes/shared/handle.tsx";
import {Copy, Save, Search, SquareDashedText} from "lucide-react";




interface ScreenshotAppProps {
    onComplete: () => void;
}

// @ts-ignore
export function ScreenshotApp({onComplete}: ScreenshotAppProps) {
    const {
        x, y, setPosition,
        hidden, setHidden,
        width, height, setSize,
        showMenu, setMenuVisibility,
    } = useResizableBounds();

    const isDrawing = useRef(false);
    const anchorRef = useRef({x: 0, y: 0});

    function handleMouseDown(e: React.MouseEvent<HTMLDivElement>) {
        if (!hidden) return;

        isDrawing.current = true;
        anchorRef.current = {
            x: e.clientX,
            y: e.clientY,
        };
        setPosition(e.clientX, e.clientY);
        setSize(0, 0);
        setHidden(false);

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);
    }

    function handleMouseMove(e: MouseEvent) {
        if (!isDrawing.current) return;
        const {x: ax, y: ay} = anchorRef.current;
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

    return <div
        className={`w-screen h-screen overflow-hidden relative ${hidden ? "cursor-crosshair" : "cursor-default"}`}
        onMouseDown={handleMouseDown}>

        <OverlayBackground borderRadius={UI.borderRadius}/>

        <ResizableSelection Handle={UI.Handle} borderRadius={UI.borderRadius} handleSettings={UI.handleSettings}>
            <div className="w-full h-full rounded-[20px] border-2 border-white/30"/>
        </ResizableSelection>

        <div className="absolute rounded-full bg-white/50  border border-white/30 shadow-xl text-black font-light"
             style={{
                 left: x + width / 2,
                 top: y + height + 20,
                 transform: "translateX(-50%)",
             }}>
            {showMenu && <UI.ButtonsContainer>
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
            </UI.ButtonsContainer>}

        </div>
    </div>
}