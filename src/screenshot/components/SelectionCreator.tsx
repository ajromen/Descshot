import React, {ReactNode, useRef} from "react";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";

export interface SelectionCreatorProps {
    children: ReactNode
}

export function SelectionCreator({children}: SelectionCreatorProps) {
    const {
        setPosition,
        hidden, setHidden,
        setSize,
        setMenuVisibility,
    } = useResizableBounds();

    const isDrawing = useRef(false);
    const anchorRef = useRef({x: 0, y: 0});

    const DRAG_THRESHOLD = 5;

    function handleMouseDown(e: React.MouseEvent<HTMLDivElement>) {
        if (!hidden) return;

        anchorRef.current = {
            x: e.clientX,
            y: e.clientY,
        };

        isDrawing.current = false;

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);
    }

    function handleMouseMove(e: MouseEvent) {
        const {x: ax, y: ay} = anchorRef.current;

        const dx = e.clientX - ax;
        const dy = e.clientY - ay;

        if (!isDrawing.current) {
            if (Math.hypot(dx, dy) < DRAG_THRESHOLD) {
                return;
            }

            isDrawing.current = true;
            setHidden(false);
        }

        const newX = Math.min(ax, e.clientX);
        const newY = Math.min(ay, e.clientY);

        setPosition(newX, newY);
        setSize(Math.abs(dx), Math.abs(dy));
    }

    async function handleMouseUp() {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);

        if (!isDrawing.current) {
            setPosition(0, 0);
            setSize(window.innerWidth, window.innerHeight);
            setHidden(false);
        }

        setMenuVisibility(true);
        isDrawing.current = false;
    }

    return < div
        className={`w-screen h-screen overflow-hidden relative ${hidden ? "cursor-crosshair" : "cursor-default"}`}
        onMouseDown={handleMouseDown}>

        {children}
    </div>
}