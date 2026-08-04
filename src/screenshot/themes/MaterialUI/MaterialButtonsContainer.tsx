import {ButtonsContainerProps} from "@/screenshot/themes/UIKit.ts";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {Menu} from "actify";

export function MaterialButtonsContainer({children, vertical,}: ButtonsContainerProps) {
    const {x, y, width, height} = useResizableBounds();

    if (vertical) {
        return <Menu>{children}</Menu>;
    }

    const MENU_HEIGHT = 56;
    const OFFSET = 20;

    const fitsBottom = y + height + OFFSET + MENU_HEIGHT <= window.innerHeight;
    const fitsTop = y - OFFSET - MENU_HEIGHT >= 0;

    let top = y + height + OFFSET;
    let transform = "translateX(-50%)";

    if (fitsBottom) {
        top = y + height + OFFSET;
    } else if (fitsTop) {
        top = y - OFFSET - MENU_HEIGHT;
    } else {
        top = y + height - MENU_HEIGHT - OFFSET;
    }

    return (
        <div
            className="absolute z-10 rounded-full font-light"
            style={{
                left: x + width / 2,
                top,
                transform,
            }}
        >
            <div className="flex items-center gap-0.5 py-2">
                {children}
            </div>
        </div>
    );
}