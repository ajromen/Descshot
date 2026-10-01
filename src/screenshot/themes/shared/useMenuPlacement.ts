import {CSSProperties, ReactNode, useLayoutEffect, useRef, useState} from "react";
import {useShallow} from "zustand/react/shallow";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {useViewport} from "@/screenshot/stores/ViewportStore.ts";

const VERTICAL_MENU_OFFSET = 20;
const HORIZONTAL_MENU_OFFSET = 10;
const FALLBACK_MENU_WIDTH = 120;

export function useMenuPlacement(menuVertical: boolean, children: ReactNode) {
    const {x, y, width, height} = useResizableBounds(
        useShallow(state => ({
            x: state.x,
            y: state.y,
            width: state.width,
            height: state.height,
        }))
    );
    const {width: viewportWidth, height: viewportHeight} = useViewport();
    const menuRef = useRef<HTMLDivElement>(null);
    const [menuSize, setMenuSize] = useState({width: 0, height: 0});
    const [verticalShift, setVerticalShift] = useState(0);
    const [animate, setAnimate] = useState(false);

    useLayoutEffect(() => {
        if (!menuRef.current) return;
        const rect = menuRef.current.getBoundingClientRect();
        setMenuSize({width: rect.width, height: rect.height});
    }, [children, menuVertical, x, y, width, height]);

    useLayoutEffect(() => {
        setAnimate(true);
    }, [menuSize]);

    useLayoutEffect(() => {
        if (!menuVertical || !menuRef.current) {
            setVerticalShift(0);
            return;
        }

        const rect = menuRef.current.getBoundingClientRect();
        let shift = 0;

        if (rect.top < 0) {
            shift = -rect.top;
        } else if (rect.bottom > viewportHeight) {
            shift = viewportHeight - rect.bottom;
        }
        setVerticalShift(shift);
    }, [menuVertical, menuSize, x, y, width, height]);

    let style: CSSProperties;

    if (menuVertical) {
        const menuWidth = menuSize.width || FALLBACK_MENU_WIDTH;
        const fitsRight = x + width + VERTICAL_MENU_OFFSET + menuWidth <= viewportWidth;
        const fitsLeft = x - VERTICAL_MENU_OFFSET - menuWidth >= 0;

        let transform = "translateY(-100%)";
        let top = y + height;
        let left = x + width + VERTICAL_MENU_OFFSET;

        if (!fitsRight) {
            transform += " translateX(-100%)";
            if (fitsLeft) {
                left = x - VERTICAL_MENU_OFFSET;
            } else {
                left = x + width - VERTICAL_MENU_OFFSET;
                top -= VERTICAL_MENU_OFFSET;
            }
        }

        style = {left, top, transform: `${transform} translateY(${verticalShift}px)`};
    } else {
        const fitsBottom = y + height + HORIZONTAL_MENU_OFFSET + menuSize.height <= viewportHeight;
        const fitsTop = y - HORIZONTAL_MENU_OFFSET - menuSize.height >= 0;

        let top: number;
        if (fitsBottom) {
            top = y + height + HORIZONTAL_MENU_OFFSET;
        } else if (fitsTop) {
            top = y - HORIZONTAL_MENU_OFFSET - menuSize.height;
        } else {
            top = y + height - menuSize.height - HORIZONTAL_MENU_OFFSET;
        }

        style = {left: x + width / 2, top, transform: "translateX(-50%)"};
    }

    return {menuRef, style, animate};
}
