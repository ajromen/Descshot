import {ReactNode} from "react";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {HandleSettings} from "@/screenshot/themes/UIKit.ts";
import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";

export function MaterialInnerContainer({children, borderRadius, handleType}: {
    children?: ReactNode; borderRadius: number; handleType: HandleSettings["handleType"];
}) {
    const {width, height} = useResizableBounds();
    const borderColor: string = handleType == "none" ?
        "var(--md-sys-color-secondary)"
        : "color-mix(in srgb, var(--md-ref-palette-primary-95) 20%, transparent)"


    const ctrlPressed = useKeyPressedStore(state => state.ctrlPressed);

    let radius = width === window.innerWidth && height === window.innerHeight ? 0 : borderRadius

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
