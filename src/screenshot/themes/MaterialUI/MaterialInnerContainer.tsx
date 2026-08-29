import {ReactNode} from "react";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {Material} from "@/screenshot/themes/MaterialUI/variables.ts";


export function MaterialInnerContainer({children}: { children?: ReactNode }) {
    const {width, height, x, y} = useResizableBounds();

    return (
        <div
            className="relative w-full h-full rounded-[20px] border-2 border-white/30"
            style={{
                borderRadius:
                    width === window.innerWidth && height === window.innerHeight
                        ? 0
                        : Material.r,
            }}
        >
            {/* Guides */}
            {Material.showGuides && (<div
                className="absolute pointer-events-none "
                style={{
                    left: -x,
                    top: -y,
                    width: "100vw",
                    height: "100vh",
                }}
            >

                <div
                    className="absolute top-0 bottom-0 border-l border-dashed border-white/20"
                    style={{left: x}}
                />

                <div
                    className="absolute top-0 bottom-0 border-l border-dashed border-white/20"
                    style={{left: x + width}}
                />

                <div
                    className="absolute left-0 right-0 border-t border-dashed border-white/20"
                    style={{top: y}}
                />

                <div
                    className="absolute left-0 right-0 border-t border-dashed border-white/20"
                    style={{top: y + height}}
                />
            </div>)}


            {children}
        </div>
    );
}
