import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";
import {useViewport} from "@/screenshot/stores/ViewportStore.ts";

export function useSelectionRadius(borderRadius: number): number {
    const {width, height} = useResizableBounds();
    const ctrlPressed = useKeyPressedStore(state => state.ctrlPressed);
    const viewport = useViewport();

    const coversViewport = width === viewport.width && height === viewport.height;
    return coversViewport || ctrlPressed ? 0 : borderRadius;
}
