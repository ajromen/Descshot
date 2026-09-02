import {ReactNode} from "react";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {HandleSettings} from "@/screenshot/themes/UIKit.ts";

export function MaterialInnerContainer({children, borderRadius, handleType}: {
    children?: ReactNode; borderRadius: number; showGuides: boolean; handleType: HandleSettings["handleType"];
}) {
    const {width, height} = useResizableBounds();
    const borderColor: string = handleType == "none" ?
        "var(--md-sys-color-secondary)"
        : "color-mix(in srgb, var(--md-ref-palette-primary-95) 20%, transparent)"



    return (
        <div
            className="relative w-full h-full rounded-[20px] border-2"
            style={{
                borderRadius:
                    width === window.innerWidth && height === window.innerHeight
                        ? 0
                        : borderRadius,
                borderColor,
            }}
        >
            {children}
        </div>
    );
}
