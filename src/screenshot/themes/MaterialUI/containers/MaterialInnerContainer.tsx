import {ReactNode} from "react";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {HandleSettings} from "@/screenshot/themes/UIKit.ts";
import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";
import {useViewport} from "@/screenshot/stores/ViewportStore.ts";

export function MaterialInnerContainer({children, borderRadius, handleType}: {
    children?: ReactNode; borderRadius: number; handleType: HandleSettings["handleType"];
}) {
    const {width, height} = useResizableBounds();

    const borderColor: string = handleType == "none" ?
        "var(--md-sys-color-secondary)"
        : "color-mix(in srgb, var(--md-sys-color-outline) 20%, transparent)"


    const ctrlPressed = useKeyPressedStore(state => state.ctrlPressed);
    const viewport = useViewport();

    let radius = width === viewport.width && height === viewport.height ? 0 : borderRadius
    if (ctrlPressed) {
        radius = 0;
    }

    return (
        <div
            className="relative w-full h-full rounded-[20px] border-2"
            style={{
                borderRadius: radius,
                borderColor,
            }}
        >
            {children}
        </div>
    );
}
