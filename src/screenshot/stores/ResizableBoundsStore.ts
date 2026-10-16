import {create} from "zustand";

export type ResizeHandle =
    "top" | "right" | "bottom" | "left" | "topLeft" | "topRight" | "bottomLeft" | "bottomRight";

const HANDLE_ANCHORS: Record<ResizeHandle, { fx: number; fy: number }> = {
    topLeft: {fx: 0, fy: 0},
    top: {fx: 0.5, fy: 0},
    topRight: {fx: 1, fy: 0},
    right: {fx: 1, fy: 0.5},
    bottomRight: {fx: 1, fy: 1},
    bottom: {fx: 0.5, fy: 1},
    bottomLeft: {fx: 0, fy: 1},
    left: {fx: 0, fy: 0.5},
};

export function getHandlePoint(
    handle: ResizeHandle,
    b: { x: number; y: number; width: number; height: number },
) {
    const {fx, fy} = HANDLE_ANCHORS[handle];
    return {x: b.x + b.width * fx, y: b.y + b.height * fy};
}

interface ResizableBoundsStore {
    x: number;
    y: number;
    width: number;
    height: number;
    setPosition: (x: number, y: number) => void;
    setSize: (width: number, height: number) => void;
    hidden: boolean;
    setHidden: (hidden: boolean) => void;
    showMenu: boolean
    setMenuVisibility: (showMenu: boolean) => void;
    activeHandle: ResizeHandle | null;
    setActiveHandle: (handle: ResizeHandle | null) => void;
    moveBy: (dx: number, dy: number) => void;
    webSearchTitle: string;
    setWebSearchTitle: (title: string) => void;

}

export const useResizableBounds = create<ResizableBoundsStore>((set) => ({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    setPosition: (x, y) => set({x, y}),
    setSize: (width, height) => set({width, height}),
    hidden: true,
    setHidden: (hidden) => set({hidden}),
    showMenu: false,
    setMenuVisibility: (showMenu) => set({showMenu}),
    activeHandle: null,
    setActiveHandle: (activeHandle) => set({activeHandle}),
    moveBy: (dx, dy) => set(s => ({
        x: Math.min(Math.max(s.x + dx, 0), window.innerWidth - s.width),
        y: Math.min(Math.max(s.y + dy, 0), window.innerHeight - s.height),
    })),
    webSearchTitle: "",
    setWebSearchTitle: (webSearchTitle) => set({webSearchTitle}),
}));