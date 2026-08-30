import {ReactNode} from "react";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {HandleSettings} from "@/screenshot/themes/UIKit.ts";

export function MaterialInnerContainer({children, borderRadius, showGuides, handleType}: {
    children?: ReactNode; borderRadius: number; showGuides: boolean; handleType: HandleSettings["handleType"];
}) {
    const {width, height, x, y} = useResizableBounds();
    const borderColor: string = handleType == "none" ?
        "var(--md-sys-color-secondary)"
        : "color-mix(in srgb, var(--md-ref-palette-primary-95) 20%, transparent)"

    const guidesColor: string = "color-mix(in srgb, var(--md-sys-color-secondary) 20%, transparent)"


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
            {/* Guides */}
            {showGuides && (<div
                className="absolute pointer-events-none "
                style={{
                    left: -x,
                    top: -y,
                    width: "100vw",
                    height: "100vh",
                }}
            >

                <div
                    className="absolute top-0 bottom-0 border-l border-dashed"
                    style={{left: x, borderColor: guidesColor}}
                />

                <div
                    className="absolute top-0 bottom-0 border-l border-dashed"
                    style={{left: x + width-5, borderColor: guidesColor}}
                />

                <div
                    className="absolute left-0 right-0 border-t border-dashed"
                    style={{top: y, borderColor: guidesColor}}
                />

                <div
                    className="absolute left-0 right-0 border-t border-dashed"
                    style={{top: y + height-5, borderColor: guidesColor}}
                />
            </div>)}


            {children}
        </div>
    );
}
