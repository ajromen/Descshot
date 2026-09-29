import {ButtonsContainerProps} from "@/screenshot/themes/UIKit.ts";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {useLayoutEffect, useRef, useState} from "react";
import {useShallow} from "zustand/react/shallow";
import {useViewport} from "@/screenshot/stores/ViewportStore.ts";

const menuColors = {
    filled: {
        backgroundColor: "var(--md-sys-color-primary)",
        color: "var(--md-sys-color-on-primary)",
    },
    tonal: {
        backgroundColor: "var(--md-sys-color-secondary-container)",
        color: "var(--md-sys-color-on-secondary-container)",
    },
    outlined: {
        backgroundColor: "var(--md-sys-color-surface)",
        color: "var(--md-sys-color-on-surface)",
    },
    text: {
        backgroundColor: "transparent",
        color: "var(--md-sys-color-primary)",
    },
    elevated: {
        backgroundColor: "var(--md-sys-color-surface-container-low)",
        color: "var(--md-sys-color-primary)",
    },
} as const;


export function MaterialButtonsContainer({children, menuVertical, buttonsVariant}: ButtonsContainerProps) {
    const {x, y, width, height} = useResizableBounds(
        useShallow(state => ({
            x: state.x,
            y: state.y,
            width: state.width,
            height: state.height,
        }))
    );
    const {width: viewportWidth, height: viewportHeight} = useViewport();
    const OFFSET = 20;
    const [verticalOffset, setVerticalOffset] = useState(0);
    const colors = menuColors[buttonsVariant as keyof typeof menuColors];
    const menuRef = useRef<HTMLDivElement>(null);
    const [menuSize, setMenuSize] = useState({width: 0, height: 0});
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
        if (!menuRef.current) return;

        const rect = menuRef.current.getBoundingClientRect();

        setMenuSize({
            width: rect.width,
            height: rect.height,
        });
    }, [children, menuVertical, x, y, width, height]);


    useLayoutEffect(() => {
        if (!menuVertical || !menuRef.current) {
            setVerticalOffset(0);
            return;
        }

        const rect = menuRef.current.getBoundingClientRect();
        let offset = 0;

        if (rect.top < 0) {
            offset = -rect.top;
        } else if (rect.bottom > viewportHeight) {
            offset = viewportHeight - rect.bottom;
        }
        setVerticalOffset((previous) => (previous === offset ? previous : offset));
    }, [menuVertical, menuSize, x, y, width, height]);


    if (menuVertical) {
        const MENU_WIDTH = menuSize.width || 120;

        const fitsRight =
            x + width + OFFSET + MENU_WIDTH <= viewportWidth;

        const fitsLeft =
            x - OFFSET - MENU_WIDTH >= 0;

        let transform = "translateY(-100%)";
        let top = y + height;

        let left: number;

        if (fitsRight) {
            left = x + width + OFFSET;
        } else if (fitsLeft) {
            left = x - OFFSET;
            transform += " translateX(-100%)";
        } else {
            left = x + width - OFFSET;
            transform += " translateX(-100%)";
            top -= OFFSET;
        }

        return (
            <div
                ref={menuRef}
                className="absolute z-10"
                style={{left, top, transform: `${transform} translateY(${verticalOffset}px)`,}}
            >
                <div
                    className="rounded-[16px]"
                    style={{
                        transformOrigin: "bottom center",
                        animation: animate ? "material-menu-expand-up 150ms cubic-bezier(0.2, 0, 0, 1)" : "none",
                        backgroundColor: colors.backgroundColor,
                        color: colors.color,
                        ...(buttonsVariant === "outlined" && {
                            border: "1px solid var(--md-sys-color-outline)",
                        }),
                        ...(buttonsVariant === "elevated" && {
                            boxShadow: "var(--md-sys-elevation-level1)",
                        }),
                    }}
                >
                    {children}
                </div>
            </div>
        );
    }

    const MENU_HEIGHT = menuSize.height;

    const OFFSET_H = 10;

    const fitsBottom =
        y + height + OFFSET_H + MENU_HEIGHT <= viewportHeight;

    const fitsTop =
        y - OFFSET_H - MENU_HEIGHT >= 0;

    let top;

    if (fitsBottom) {
        top = y + height + OFFSET_H;
    } else if (fitsTop) {
        top = y - OFFSET_H - MENU_HEIGHT;
    } else {
        top = y + height - MENU_HEIGHT - OFFSET_H;
    }

    return (
        <div
            ref={menuRef}
            className="absolute z-10 rounded-full font-light"
            style={{
                left: x + width / 2,
                top,
                transform: "translateX(-50%)",
            }}
        >
            <div
                className="flex items-center gap-0.5 py-2"
                style={{
                    transformOrigin: "top center",
                    animation: animate ? "material-menu-expand-down 150ms cubic-bezier(0.2, 0, 0, 1)" : "none"
                }}
            >
                {children}
            </div>
        </div>
    );
}