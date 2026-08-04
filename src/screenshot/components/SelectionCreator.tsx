import {ReactNode, useRef} from "react";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";

export interface SelectionCreatorProps{
    children: ReactNode
}

export function SelectionCreator({children}:SelectionCreatorProps){
    const {
        setPosition,
        hidden, setHidden,
        setSize,
        setMenuVisibility,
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


    return< div
        className={`w-screen h-screen overflow-hidden relative ${hidden ? "cursor-crosshair" : "cursor-default"}`}
        onMouseDown={handleMouseDown}>
        {children}
    </div>
}