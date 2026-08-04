import {ButtonsContainerProps} from "@/screenshot/themes/UIKit.ts";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";

export function MaterialButtonsContainer({children}:ButtonsContainerProps){
    const {x, y, width, height} = useResizableBounds();

    return <div
        className="absolute rounded-full font-light"
        style={{
            left: x + width / 2,
            top: y + height + 20,
            transform: "translateX(-50%)",
        }}>
        <div className=" flex items-center gap-0.5 py-2">
            {children}
        </div>
    </div>
}