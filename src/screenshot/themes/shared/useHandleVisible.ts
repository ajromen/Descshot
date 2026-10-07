import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";
import {useViewport} from "@/screenshot/stores/ViewportStore.ts";
import type {Corner} from "@/screenshot/themes/shared/components/handles/handle.tsx";
import type {HandleSettings} from "@/screenshot/themes/UIKit.ts";

const edgeCorners: Corner[] = ["top", "right", "bottom", "left"];

export const isEdgeCorner = (corner: Corner) => edgeCorners.includes(corner);
export const isVerticalEdge = (corner: Corner) => corner === "left" || corner === "right";

export function useHandleVisible(corner: Corner, show: boolean, settings: HandleSettings): boolean {
    const {x, y, width, height} = useResizableBounds();
    const ctrlPressed = useKeyPressedStore(state => state.ctrlPressed);
    const viewport = useViewport();

    if (!show || settings.handleType === "none" || ctrlPressed) return false;

    const touching = {
        top: y === 0,
        bottom: y + height >= viewport.height,
        left: x === 0,
        right: x + width >= viewport.width,
    };

    const hiddenByEdge: Record<Corner, boolean> = {
        top: touching.top,
        right: touching.right,
        bottom: touching.bottom,
        left: touching.left,
        topLeft: touching.top && touching.left,
        topRight: touching.top && touching.right,
        bottomLeft: touching.bottom && touching.left,
        bottomRight: touching.bottom && touching.right,
    };

    if (hiddenByEdge[corner]) return false;
    if (!isEdgeCorner(corner)) return true;
    if (!settings.allAxesResize) return false;

    const size = isVerticalEdge(corner) ? height : width;
    return size >= 4 * settings.r + settings.w * 2;
}
