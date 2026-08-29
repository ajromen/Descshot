import {ReactNode} from "react";
import {Material} from "@/screenshot/themes/MaterialUI/variables.ts";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";

export function MaterialInnerContainer({children}: { children?: ReactNode }) {
    const {width, height} = useResizableBounds();

    return <div className="w-full h-full rounded-[20px] border-2  "
                style={{
                    borderRadius: width == window.innerWidth && height == window.innerHeight ? 0: Material.r,
                    borderColor:  "color-mix(in srgb, var(--md-ref-palette-primary-95) 20%, transparent)"
                }}>

        {children}
    </div>
}