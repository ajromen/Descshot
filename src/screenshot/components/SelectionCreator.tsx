import React, {ReactNode, useEffect, useRef} from "react";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {useViewport} from "@/screenshot/stores/ViewportStore.ts";

export interface SelectionCreatorProps {
    children: ReactNode
}

export function SelectionCreator({children}: SelectionCreatorProps) {
    const {setPosition, hidden, setHidden, setSize, setMenuVisibility} = useResizableBounds();
    const isDrawing = useRef(false);
    const anchorRef = useRef({x: 0, y: 0});
    const DRAG_THRESHOLD = 5;

    function cleanupListeners() {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
        window.removeEventListener("blur", cleanupListeners);
    }

    function handleMouseDown(e: React.MouseEvent<HTMLDivElement>) {
        if (e.button !== 0) return;

        const target = e.target as HTMLElement;

        if (target.closest(
            "button, a, input, textarea, select, [role='button']"
        )) {
            return;
        }

        if (!hidden) {
            const {x, y, width, height} = useResizableBounds.getState();

            const insideSelection =
                e.clientX >= x &&
                e.clientX <= x + width &&
                e.clientY >= y &&
                e.clientY <= y + height;

            if (insideSelection) return;
        }

        anchorRef.current = {x: e.clientX, y: e.clientY};
        isDrawing.current = false;

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);
        window.addEventListener("blur", cleanupListeners);
    }
    function handleMouseMove(e: MouseEvent) {
        const {x: ax, y: ay} = anchorRef.current;
        const dx = e.clientX - ax;
        const dy = e.clientY - ay;
        if (!isDrawing.current) {
            if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
            isDrawing.current = true;
            setHidden(false);
        }
        setPosition(Math.min(ax, e.clientX), Math.min(ay, e.clientY));
        setSize(Math.abs(dx), Math.abs(dy));
    }

    async function handleMouseUp() {
        cleanupListeners();
        if (!isDrawing.current) {
            const {width, height} = useViewport.getState();
            setPosition(0, 0);
            setSize(width, height);
            setHidden(false);
        }
        setMenuVisibility(true);
        isDrawing.current = false;
    }

    useEffect(() => cleanupListeners, []);

    return <div
        className={`w-screen h-screen overflow-hidden relative ${hidden ? "cursor-crosshair" : "cursor-default"}`}
        onMouseDown={handleMouseDown}>
        {children}
    </div>;
}