import {useEffect} from "react";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";

const STEP = 1;

const NUDGE_KEYS: Record<string, { dx: number; dy: number }> = {
    ArrowUp: {dx: 0, dy: -1}, KeyW: {dx: 0, dy: -1},
    ArrowDown: {dx: 0, dy: 1}, KeyS: {dx: 0, dy: 1},
    ArrowLeft: {dx: -1, dy: 0}, KeyA: {dx: -1, dy: 0},
    ArrowRight: {dx: 1, dy: 0}, KeyD: {dx: 1, dy: 0},
};

export function useNudgeSelection() {
    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            const dir = NUDGE_KEYS[e.code];
            if (!dir || e.ctrlKey || e.metaKey) return;

            const {hidden, moveBy} = useResizableBounds.getState();
            if (hidden) return;

            e.preventDefault();
            moveBy(dir.dx * STEP, dir.dy * STEP);
        };

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);
}