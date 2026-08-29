import {ButtonsContainerProps} from "@/screenshot/themes/UIKit.ts";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {Material} from "@/screenshot/themes/MaterialUI/variables.ts";

export function MaterialButtonsContainer({children}: ButtonsContainerProps) {
    const {x, y, width, height} = useResizableBounds();
    const OFFSET = 20;

    if (Material.menuVertical) {
        const MENU_WIDTH = 120;// could be dynamically calculated
        const fitsRight = x + width + OFFSET + MENU_WIDTH <= window.innerWidth;
        const fitsLeft = x - OFFSET - MENU_WIDTH >= 0;
        let transform = "translateY(-100%)"
        let top = y + height

        let left: number;
        if (fitsRight) {
            left = x + width + OFFSET;
        } else if (fitsLeft) {
            left = x - OFFSET;
            transform+=" translateX(-100%)"
        } else {
            left = x + width  - OFFSET;
            transform+=" translateX(-100%)"
            top-=OFFSET

        }

        return (
            <div
                className="absolute z-10 rounded-[16px]"
                style={{
                    left,
                    top: top,
                    transform: transform,
                    backgroundColor: "var(--md-sys-color-primary)",
                    color: "var(--md-sys-color-on-primary)"
                }}
            >
                <div className="">
                    {children}
                </div>
            </div>
        );
    }

    const MENU_HEIGHT = 56;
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
            style={{left: x + width / 2, top, transform}}
        >
            <div className="flex items-center gap-0.5 py-2">
                {children}
            </div>
        </div>
    );
}